import { NextRequest, NextResponse } from "next/server";
import { EnquiryFormSchema } from "@/lib/validation/enquiry";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { SITE_CONFIG } from "@/config/site";

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 10;

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < windowMs);

  if (validTimestamps.length >= maxRequests) {
    return false;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown-ip";

    // Rate Limiting
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many quotation requests from this network. Please try again after 15 minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot check
    if (body.website_url_check && body.website_url_check.length > 0) {
      return NextResponse.json({ success: true, enquiryNumber: "IND-SPAM-PREVENTED" });
    }

    // Zod validation
    const parsed = EnquiryFormSchema.safeParse(body);
    if (!parsed.success) {
      const errorMsg = parsed.error.issues.map((i) => i.message).join(", ");
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const data = parsed.data;

    // Generate B2B Enquiry Number e.g. IND-2026-7842
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const enquiryNumber = `IND-${new Date().getFullYear()}-${randomSuffix}`;

    // Construct formatted WhatsApp message for fallback & direct notification
    const productsListText = data.products
      .map((p) => `• ${p.productName}: ${p.quantity} ${p.unit}`)
      .join("\n");

    const whatsappMessage = `*NEW B2B RFQ - INDKARE ROAD & RAILWAY SAFETY ENG*
Enquiry No: ${enquiryNumber}
Name: ${data.fullName}
Company: ${data.companyName}
Phone: ${data.phone}
Email: ${data.email}
Delivery City: ${data.deliveryCity}, ${data.state} ${data.pinCode || ""}

*Products Required:*
${productsListText}

${data.message ? `*Notes:* ${data.message}` : ""}`;

    const whatsappDirectLink = `https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    // Try saving to Supabase if configured
    let savedToDb = false;
    if (isSupabaseConfigured && supabase) {
      try {
        const { data: enquiryRecord, error: enquiryError } = await supabase
          .from("enquiries")
          .insert({
            enquiry_number: enquiryNumber,
            full_name: data.fullName,
            phone: data.phone,
            email: data.email,
            company_name: data.companyName,
            delivery_city: data.deliveryCity,
            state: data.state,
            pin_code: data.pinCode || null,
            message: data.message || null,
            source_page: data.sourcePage || "web-enquiry",
            status: "new",
            ip_address: ip,
          })
          .select("id")
          .single();

        if (enquiryRecord && !enquiryError) {
          savedToDb = true;
          // Insert line items
          const lineItems = data.products.map((p) => ({
            enquiry_id: enquiryRecord.id,
            product_id: p.productId || null,
            product_name: p.productName,
            quantity: p.quantity,
            unit: p.unit,
          }));

          await supabase.from("enquiry_products").insert(lineItems);
        }
      } catch (dbErr) {
        console.error("Supabase enquiry insert error:", dbErr);
      }
    }

    // Optional WhatsApp Cloud API Dispatch (Server-side)
    const waToken = process.env.WHATSAPP_CLOUD_API_TOKEN;
    const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const waRecipient = process.env.WHATSAPP_ADMIN_RECIPIENT || SITE_CONFIG.contact.whatsappRaw;

    if (waToken && waPhoneId) {
      try {
        await fetch(`https://graph.facebook.com/v19.0/${waPhoneId}/messages`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: waRecipient,
            type: "text",
            text: { body: whatsappMessage },
          }),
        });
      } catch (waErr) {
        console.error("WhatsApp Cloud API notification error:", waErr);
      }
    }

    return NextResponse.json({
      success: true,
      enquiryNumber,
      savedToDb,
      whatsappDirectLink,
      message: "Quotation request successfully received. Our technical sales desk will revert within 24 hours.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    console.error("Enquiry API error:", message);
    return NextResponse.json(
      { error: "Failed to process quotation request. Please try contacting via WhatsApp directly." },
      { status: 500 }
    );
  }
}
