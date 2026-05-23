import { z } from "zod";

export const addBugReportValidator = z.object({
    bugId: z.string().uuid(),
    status: z.enum(["REPORTED", "IN_PROGRESS", "RESOLVED", "CLOSED"], {
        error: () => ({
            message: "Status must be one of: REPORTED, IN_PROGRESS, RESOLVED, CLOSED"
        })
    }).optional(),
    severity: z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"], {
        error: () => ({
            message: "Severity must be one of: CRITICAL, HIGH, MEDIUM, LOW"
        })
    }).optional(),
    notes: z.string().optional(),
});

/**
 * Validation schema for updating a bug report
 * Developers can only update notes and status
 * Status restricted to IN_PROGRESS or RESOLVED
 */
export const updateBugReportValidator = z.object({
    notes: z.string().optional(),
    status: z.enum(["IN_PROGRESS", "RESOLVED"], {
        error: () => ({
            message: "Status must be one of: IN_PROGRESS, RESOLVED"
        })
    }).optional(),
});

