import express from "express";
import {
    getAllBugs,
    createBug,
    updateBug,
    updateBugStatus,
    getBugById,
    deleteBug,
} from "../controllers/bugController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createBugSchema, updateBugSchema, updateBugStatusSchema } from "../validators/bugValidators.js";

const router = express.Router();

// Protect all bug routes with authentication middleware
router.use(authMiddleware);

/**
 * GET /bugs
 * Get all reported bugs with optional filtering
 * Query params: page, limit, severity
 */
router.get("/", getAllBugs);

/**
 * GET /bugs/:id
 * Get a single bug by ID
 */
router.get("/:id", getBugById);

/**
 * POST /bugs
 * Create a new bug report
 * Required role: TESTER
 */
router.post("/", requireRole("TESTER"), validateRequest(createBugSchema), createBug);

/**
 * PUT /bugs/:id
 * Update bug details (title, description, severity, affectedComponent)
 * Required role: TESTER or ADMIN
 */
router.put("/:id", requireRole("TESTER", "ADMIN"), validateRequest(updateBugSchema), updateBug);

/**
 * PATCH /bugs/:id/status
 * Update bug status (only to CLOSED)
 * Required role: TESTER or ADMIN
 */
router.patch(
    "/:id/status",
    requireRole("TESTER", "ADMIN"),
    validateRequest(updateBugStatusSchema),
    updateBugStatus
);

/**
 * DELETE /bugs/:id
 * Delete a bug
 * Required role: TESTER or ADMIN
 */
router.delete("/:id", requireRole("TESTER", "ADMIN"), deleteBug);

export default router;
