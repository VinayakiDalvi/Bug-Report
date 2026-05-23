import express from "express";
import {addBugReport, removeBugReport, updateBugReport} from '../controllers/bugReportController.js';
import {authMiddleware} from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import {validateRequest} from '../middleware/validateRequest.js';
import { addBugReportValidator, updateBugReportValidator } from "../validators/bugReportValidator.js";

const router = express.Router();

// Protect all bug report routes with authentication middleware
router.use(authMiddleware);

/**
 * POST /bug-reports
 * Create a new bug report
 * Required role: DEVELOPER
 */
router.post(
    "/",
    requireRole("DEVELOPER"),
    validateRequest(addBugReportValidator),
    addBugReport
);

/**
 * PUT /bug-reports/:id
 * Update a bug report (notes and status)
 * Required role: DEVELOPER
 * Only developer who created the report can update it
 */
router.put(
    "/:id",
    requireRole("DEVELOPER"),
    validateRequest(updateBugReportValidator),
    updateBugReport
);

/**
 * DELETE /bug-reports/:id
 * Remove a bug report
 * Required role: DEVELOPER
 * Only developer who created the report can delete it
 */
router.delete("/:id", requireRole("DEVELOPER"), removeBugReport);

export default router;
