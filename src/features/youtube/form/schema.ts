import { z } from "zod";

export const schema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z
    .email("Email must be a valid email address")
    .min(3, "Email must be at least 3 characters"),
  channel: z.string().min(3, "Channel must be at least 3 characters"),
  social: z.object({
    twitter: z.string().optional(),
    facebook: z.string().optional(),
  }),
  phoneNumbers: z
    .array(z.string().min(10, "Phone number must be at least 10 characters"))
    .min(1, "At least one phone number is required"),
  phNumbers: z
    .array(z.string().min(10, "Phone number must be at least 10 characters"))
    .min(1, "At least one phone number is required"),
  age: z
    .number({ error: "Age is required" })
    .min(1, "Min age is 1")
    .max(120, "Max age is 120"),
  dob: z.date({ error: "Date of Birth is required" }),
});
