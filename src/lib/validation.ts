import { z } from "zod";

import { DEFAULT_SPORT, SPORT_OPTIONS } from "@/lib/constants";

export const eventSchema = z.object({
  name: z
    .string()
    .min(2, "Event name must be at least 2 characters.")
    .max(80, "Event name must be 80 characters or fewer."),
  sport: z.enum(SPORT_OPTIONS, {
    required_error: "Select a sport type.",
  }),
  startTime: z.string().min(1, "Pick a date and time."),
  description: z
    .string()
    .min(10, "Description should be at least 10 characters.")
    .max(500, "Description must be 500 characters or fewer."),
  venues: z
    .string()
    .min(2, "Add at least one venue.")
    .max(300, "Venue list must be 300 characters or fewer."),
});

export const authSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(100, "Password must be 100 characters or fewer."),
});

export const signUpSchema = authSchema.extend({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be 80 characters or fewer."),
});

export type EventFormValues = z.infer<typeof eventSchema>;
export type AuthFormValues = z.infer<typeof authSchema>;
export type SignUpFormValues = z.infer<typeof signUpSchema>;

export const defaultEventValues: EventFormValues = {
  name: "",
  sport: DEFAULT_SPORT,
  startTime: "",
  description: "",
  venues: "",
};
