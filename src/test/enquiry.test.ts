import { describe, expect, it } from "vitest";

import { budgetOptions } from "@/data/atelier-content";
import { enquirySchema } from "@/lib/enquiry";

const validEnquiry = {
  fullName: "Aarav Sharma",
  phone: "+91 98765 43210",
  email: "aarav@example.com",
  propertyType: "Apartment",
  projectLocation: "Chandigarh",
  budget: "₹5–10 lakh",
  services: ["Residential Interior Design"],
  message: "We are planning a calm, contemporary apartment interior.",
};

describe("enquiry validation", () => {
  it("requires all enquiry fields", () => {
    expect(enquirySchema.safeParse({}).success).toBe(false);
  });

  it("accepts each of the five listed budget ranges", () => {
    for (const budget of budgetOptions) {
      expect(enquirySchema.safeParse({ ...validEnquiry, budget }).success).toBe(true);
    }
  });

  it("rejects malformed email addresses and phone numbers outside 10–15 digits", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...validEnquiry, phone: "12345" }).success).toBe(false);
  });

  it("requires at least one selected service", () => {
    expect(enquirySchema.safeParse({ ...validEnquiry, services: [] }).success).toBe(false);
  });
});