import { z } from "zod";

import { budgetOptions, enquiryServiceOptions, propertyTypes } from "@/data/atelier-content";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Your name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a phone number.")
    .max(24, "Please enter a valid phone number.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return /^\+?[\d\s()-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
    }, "Enter a valid phone number with 10–15 digits."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Your email address must be 255 characters or fewer.")
    .email("Enter a valid email address."),
  propertyType: z.enum(propertyTypes, { error: "Choose a property type." }),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please share your project location.")
    .max(120, "Your location must be 120 characters or fewer."),
  budget: z.enum(budgetOptions, { error: "Choose an approximate budget." }),
  services: z
    .array(z.enum(enquiryServiceOptions))
    .min(1, "Choose at least one service.")
    .max(enquiryServiceOptions.length, "Choose up to six services."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail about your project.")
    .max(1200, "Your message must be 1,200 characters or fewer."),
});

export type EnquiryData = z.infer<typeof enquirySchema>;