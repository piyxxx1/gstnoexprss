import { z } from "zod";

// Simplified schemas without database dependencies
export const insertContactSubmissionSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  serviceRequired: z.string().min(1, "Service required is mandatory"),
  message: z.string().optional(),
});

export const insertConsultationRequestSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  serviceRequired: z.string().min(1, "Service required is mandatory"),
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type InsertConsultationRequest = z.infer<typeof insertConsultationRequestSchema>;
