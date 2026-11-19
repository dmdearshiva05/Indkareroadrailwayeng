import { NextRequest, NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

// In-memory demo store for when live Supabase credentials have not yet been plugged in
let MOCK_ENQUIRIES = [
  {
    id: "enq-1",
    enquiry_number: "IND-2026-9841",
    full_name: "Rajesh Varma",
    phone: "9849012345",
    email: "rajesh.varma@meil-infra.com",
    company_name: "MEIL Highway Infrastructure Ltd",
    delivery_city: "Hyderabad",
    state: "Telangana",
    pin_code: "500051",
    message: "Requirement for NH-44 package 4 widening. Need MTC for W-beam crash barriers and 550 g/m² zinc verification.",
    status: "new",
    source_page: "/road-safety-products-in-hyderabad",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    products: [
      { product_name: "Hot-Dip Galvanized W-Beam Metal Crash Barrier (MoRTH 811)", quantity: 4500, unit: "Metres" },
      { product_name: "360° Solar LED Aluminium Road Stud (Heavy Duty)", quantity: 800, unit: "Nos" },
    ],
  },
  {
    id: "enq-2",
    enquiry_number: "IND-2026-9412",
    full_name: "Karthik Subramanian",
    phone: "9444123456",
    email: "karthik.s@lntconstruction.com",
    company_name: "Larsen & Toubro Ltd - Transportation Infra",
    delivery_city: "Chennai",
    state: "Tamil Nadu",
    pin_code: "600028",
    message: "Tender BOQ for Chennai Outer Ring Road section. Please dispatch formal quotation with freight.",
    status: "contacted",
    source_page: "/products/metal-beam-crash-barriers",
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
    products: [
      { product_name: "High-Containment Thrie-Beam Crash Barrier System", quantity: 1800, unit: "Metres" },
      { product_name: "Tough Polycarbonate Trapezoidal Median Marker", quantity: 650, unit: "Nos" },
    ],
  },
  {
    id: "enq-3",
    enquiry_number: "IND-2026-8823",
    full_name: "Sandeep Patil",
    phone: "9822098765",
    email: "patil.s@puneinfra.gov.in",
    company_name: "Maharashtra Road Development Contractor",
    delivery_city: "Pune",
    state: "Maharashtra",
    pin_code: "411001",
    message: "Urgent dispatch for ghat curve accident blackspot reduction.",
    status: "quoted",
    source_page: "/products/solar-blinkers",
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    products: [
      { product_name: "300mm Solar Powered Amber Warning Blinker (IP65)", quantity: 30, unit: "Nos" },
      { product_name: "360° Solar LED Aluminium Road Stud (Heavy Duty)", quantity: 400, unit: "Nos" },
    ],
  },
];

export async function GET(req: NextRequest) {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data: dbEnquiries, error } = await supabase
        .from("enquiries")
        .select(`
          *,
          products:enquiry_products(product_name, quantity, unit)
        `)
        .order("created_at", { ascending: false });

      if (!error && dbEnquiries && dbEnquiries.length > 0) {
        return NextResponse.json({ enquiries: dbEnquiries, isLiveDb: true });
      }
    }

    return NextResponse.json({ enquiries: MOCK_ENQUIRIES, isLiveDb: false });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status, adminNotes } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from("enquiries")
        .update({
          status,
          admin_notes: adminNotes || undefined,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) {
        throw error;
      }
    } else {
      MOCK_ENQUIRIES = MOCK_ENQUIRIES.map((e) =>
        e.id === id ? { ...e, status, admin_notes: adminNotes } : e
      );
    }

    return NextResponse.json({ success: true, id, status });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
