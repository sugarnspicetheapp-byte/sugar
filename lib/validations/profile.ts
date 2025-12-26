import { z } from "zod";
import { Gender, UserRole, RelationType, BudgetRange } from "@prisma/client";
import { differenceInYears } from "date-fns";

export const profileFormSchema = z.object({
  // Basic info
  displayName: z
    .string()
    .min(2, "Display name must be at least 2 characters")
    .max(50, "Display name must be less than 50 characters"),
  dateOfBirth: z.date().refine(
    (date) => differenceInYears(new Date(), date) >= 18,
    "You must be at least 18 years old"
  ),
  gender: z.nativeEnum(Gender),
  role: z.nativeEnum(UserRole),

  // Profile content
  bio: z
    .string()
    .max(500, "Bio must be less than 500 characters")
    .optional()
    .or(z.literal("")),
  occupation: z.string().max(100).optional().or(z.literal("")),
  education: z.string().max(100).optional().or(z.literal("")),
  height: z.number().min(100).max(250).optional().nullable(),

  // Location
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  country: z.string().default("US"),

  // Photos
  photos: z.array(z.string().url()).min(1, "At least one photo is required").max(6, "Maximum 6 photos allowed"),
  primaryPhoto: z.string().url().optional().nullable(),

  // Preferences
  relationshipType: z.array(z.nativeEnum(RelationType)).min(1, "Select at least one relationship type"),
  lifestyle: z.array(z.string()).default([]),
  interests: z.array(z.string()).default([]),

  // Sugar-specific
  budgetRange: z.nativeEnum(BudgetRange).optional().nullable(),
  expectations: z.string().max(500).optional().or(z.literal("")),

  // Search preferences
  preferredGender: z.array(z.nativeEnum(Gender)).min(1, "Select at least one gender preference"),
  preferredAgeMin: z.number().min(18).max(100).optional().nullable(),
  preferredAgeMax: z.number().min(18).max(100).optional().nullable(),
  preferredDistance: z.number().min(1).max(500).optional().nullable(),
  preferredRelationType: z.array(z.nativeEnum(RelationType)).default([]),
});

export const profileUpdateSchema = profileFormSchema.partial();

export type ProfileFormData = z.infer<typeof profileFormSchema>;
