import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  treatment: z.string().min(1, "Please select a treatment"),
  preferredDate: z.string().min(1, "Please choose a preferred date"),
  message: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
