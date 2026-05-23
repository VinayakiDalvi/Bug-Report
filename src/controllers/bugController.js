import { prisma } from "../config/db.js";

/**
 * Get all bugs reported in the system
 * Returns bugs with pagination support
 */
const getAllBugs = async (req, res) => {
    try {
        const { page = 1, limit = 10, severity, status } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Build filter object for optional filters
        const where = {};
        if (severity) where.severity = severity.toUpperCase();

        const bugs = await prisma.bug.findMany({
            where,
            skip,
            take: parseInt(limit),
            include: {
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                reports: {
                    select: {
                        id: true,
                        userId: true,
                        status: true,
                        severity: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        const total = await prisma.bug.count({ where });

        res.status(200).json({
            status: "success",
            data: {
                bugs,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    pages: Math.ceil(total / parseInt(limit)),
                },
            },
        });
    } catch (error) {
        console.error("Error fetching bugs:", error);
        res.status(500).json({ error: "Failed to fetch bugs" });
    }
};

/**
 * Create a new bug report
 * Only authenticated users (testers/QA engineers) can create bugs
 */
const createBug = async (req, res) => {
    try {
        const { title, description, severity, affectedComponent } = req.body;

        // Verify user exists (already done by authMiddleware, but checking for clarity)
        if (!req.user || !req.user.id) {
            return res.status(401).json({ error: "Unauthorized: User not found" });
        }

        // Create the bug
        const bug = await prisma.bug.create({
            data: {
                title,
                description,
                severity: severity || "MEDIUM",
                affectedComponent,
                reportedBy: req.user.id,
            },
            include: {
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });

        res.status(201).json({
            status: "success",
            data: { bug },
            message: "Bug reported successfully",
        });
    } catch (error) {
        console.error("Error creating bug:", error);
        res.status(500).json({ error: "Failed to create bug" });
    }
};

/**
 * Update a bug
 * Only ADMIN or the bug reporter can update bug details
 */
const updateBug = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, severity, affectedComponent } = req.body;

        // Check if bug exists
        const bug = await prisma.bug.findUnique({
            where: { id },
        });

        if (!bug) {
            return res.status(404).json({ error: "Bug not found" });
        }

        // Authorization: ADMIN or bug reporter
        if (req.user.role !== "ADMIN" && bug.reportedBy !== req.user.id) {
            return res.status(403).json({
                error: "Forbidden: Only ADMIN or bug reporter can update bugs",
            });
        }

        // Prepare update data - only include provided fields
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (severity !== undefined) updateData.severity = severity.toUpperCase();
        if (affectedComponent !== undefined) updateData.affectedComponent = affectedComponent;

        // Update the bug
        const updatedBug = await prisma.bug.update({
            where: { id },
            data: updateData,
            include: {
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                reports: {
                    select: {
                        id: true,
                        userId: true,
                        status: true,
                        severity: true,
                    },
                },
            },
        });

        res.status(200).json({
            status: "success",
            data: { bug: updatedBug },
            message: "Bug updated successfully",
        });
    } catch (error) {
        console.error("Error updating bug:", error);
        res.status(500).json({ error: "Failed to update bug" });
    }
};

/**
 * Update a bug's status
 * Only ADMIN or the bug reporter can update status (to CLOSED only)
 */
const updateBugStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Check if bug exists
        const bug = await prisma.bug.findUnique({
            where: { id },
        });

        if (!bug) {
            return res.status(404).json({ error: "Bug not found" });
        }

        // Authorization: ADMIN or bug reporter
        if (req.user.role !== "ADMIN" && bug.reportedBy !== req.user.id) {
            return res.status(403).json({
                error: "Forbidden: Only ADMIN or bug reporter can update bug status",
            });
        }

        // Update the bug status
        const updatedBug = await prisma.bug.update({
            where: { id },
            data: { status },
            include: {
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                reports: {
                    select: {
                        id: true,
                        userId: true,
                        status: true,
                        severity: true,
                    },
                },
            },
        });

        res.status(200).json({
            status: "success",
            data: { bug: updatedBug },
            message: "Bug status updated successfully",
        });
    } catch (error) {
        console.error("Error updating bug status:", error);
        res.status(500).json({ error: "Failed to update bug status" });
    }
};

/**
 * Get a single bug by ID
 * All authenticated users can view bug details
 */
const getBugById = async (req, res) => {
    try {
        const { id } = req.params;

        const bug = await prisma.bug.findUnique({
            where: { id },
            include: {
                reporter: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                reports: {
                    select: {
                        id: true,
                        userId: true,
                        status: true,
                        severity: true,
                    },
                },
            },
        });

        if (!bug) {
            return res.status(404).json({ error: "Bug not found" });
        }

        res.status(200).json({
            status: "success",
            data: { bug },
        });
    } catch (error) {
        console.error("Error fetching bug:", error);
        res.status(500).json({ error: "Failed to fetch bug" });
    }
};

const deleteBug = async (req, res) => {
    try {
        const { id } = req.params;
        const bug = await prisma.bug.findUnique({ where: { id } });

        if (!bug) {
            return res.status(404).json({ error: "Bug not found" });
        }

        if (req.user.role !== "ADMIN" && bug.reportedBy !== req.user.id) {
            return res.status(403).json({
                error: "Forbidden: Only ADMIN or bug reporter can delete bugs",
            });
        }

        await prisma.bug.delete({ where: { id } });
        res.status(200).json({ status: "success", message: "Bug deleted successfully" });
    } catch (error) {
        console.error("Error deleting bug:", error);
        res.status(500).json({ error: "Failed to delete bug" });
    }
};
export { getAllBugs, createBug, updateBug, updateBugStatus, getBugById, deleteBug };
