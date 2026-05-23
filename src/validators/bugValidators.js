import { z } from "zod";

/**
 * Validation schema for creating a new bug report
 * Validates title, description, severity, and optional fields
 * Note: status is NOT accepted - defaults to REPORTED via Prisma schema
 */
const createBugSchema = z.object({
  title: z.string().trim().min(1, "Bug title is required"),
  description: z.string().trim().optional(),
  severity: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"], {
    error: () => ({
      message: "Severity must be one of: CRITICAL, HIGH, MEDIUM, LOW"
    })
  }).optional(),
  affectedComponent: z.string().trim().optional(),
});

/**
 * Validation schema for updating a bug
 * All fields are optional, but if provided, must meet validation rules
 * Note: status is NOT allowed here - use updateBugStatusSchema instead
 */
const updateBugSchema = z.object({
  title: z.string().trim().min(1, "Title cannot be empty").optional(),
  description: z.string().trim().optional(),
  severity: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"], {
    error: () => ({
      message: "Severity must be one of: CRITICAL, HIGH, MEDIUM, LOW"
    })
  }).optional(),
  affectedComponent: z.string().trim().optional(),
});

/**
 * Validation schema for updating bug status
 * Only allows closing bugs (CLOSED status only)
 * Used for PATCH /bugs/:id/status endpoint
 */
const updateBugStatusSchema = z.object({
  status: z.enum(["CLOSED"], {
    error: () => ({
      message: "Status must be: CLOSED"
    })
  }),
});

export { createBugSchema, updateBugSchema, updateBugStatusSchema };
