import { z } from "zod";

// Indian Phone Regex: accepts 10 digits starting with 6-9, with optional +91 or 0 prefix
const INDIAN_PHONE_REGEX = /^(?:(?:\+|0{0,2})91(\s*[-]\s*)?|[0]?)?[6789]\d{9}$/;
const INDIAN_PIN_REGEX = /^[1-9][0-9]{5}$/;

export const EnquiryProductItemSchema = z.object({
  productId: z.string().optional(),
  productName: z.string().min(1, "Product name is required"),
  quantity: z.number().int().positive("Quantity must be at least 1"),
  unit: z.string().default("Nos"),
});

export const EnquiryFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Please enter your full name (minimum 3 characters)")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(INDIAN_PHONE_REGEX, "Please enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address"),
  companyName: z
    .string()
    .trim()
    .min(2, "Company / Organization name is required for B2B tenders"),
  deliveryCity: z
    .string()
    .trim()
    .min(2, "Please provide the delivery destination city"),
  state: z
    .string()
    .trim()
    .min(2, "Please specify the state / UT"),
  pinCode: z
    .string()
    .trim()
    .regex(INDIAN_PIN_REGEX, "Please enter a valid 6-digit Indian PIN code")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(2000, "Message must not exceed 2000 characters")
    .optional()
    .or(z.literal("")),
  products: z
    .array(EnquiryProductItemSchema)
    .min(1, "Please select at least one product for the quotation"),
  sourcePage: z.string().optional(),
  // Honeypot field (bots fill this, humans won't see it)
  website_url_check: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type EnquiryFormData = z.infer<typeof EnquiryFormSchema>;
export type EnquiryProductItem = z.infer<typeof EnquiryProductItemSchema>;
