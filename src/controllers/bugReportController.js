import express from "express";
import { prisma } from "../config/db.js";

const addBugReport = async (req, res) => {
    try {
        const { bugId, status, severity, notes } = req.body;

        // Role check: Only DEVELOPER can add bug reports
        if (req.user.role !== "DEVELOPER") {
            return res.status(403).json({
                error: "Forbidden: Only DEVELOPER role can add bug reports",
            });
        }

        // Verify bug exists
        const bugFound = await prisma.bug.findUnique({ where: { id: bugId } });

        if (!bugFound) {
            return res.status(404).json({ error: "Bug not found." });
        }

        // Verify if already reported by user
        const existingReport = await prisma.bugReport.findUnique({
            where: {
                userId_bugId: {
                    userId: req.user.id,
                    bugId,
                },
            },
        });
        if (existingReport) {
            return res.status(400).json({ error: "Bug report already exists for this user." });
        }

        // Add bug report
        const bugReport = await prisma.bugReport.create({
            data: {
                userId: req.user.id,
                bugId,
                status: status || "REPORTED",
                severity: severity || "MEDIUM",
                notes,
            },
        });

        res.status(201).json({
            status: "success",
            data: { bugReport },
        });
    } catch (error) {
        console.error("Error adding bug report:", error);
        res.status(500).json({ error: "Failed to add bug report" });
    }
};

const removeBugReport = async (req, res) => {
    try {
        // Role check: Only DEVELOPER can remove bug reports
        if (req.user.role !== "DEVELOPER") {
            return res.status(403).json({
                error: "Forbidden: Only DEVELOPER role can remove bug reports",
            });
        }

        const bugReport = await prisma.bugReport.findUnique({
            where: { id: req.params.id },
        });

        if (!bugReport) {
            return res.status(404).json({ error: "Bug report not found." });
        }

        // User can only delete their own reports
        if (bugReport.userId !== req.user.id) {
            return res
                .status(403)
                .json({
                    error: "Forbidden: You can only delete your own bug reports.",
                });
        }

        await prisma.bugReport.delete({ where: { id: req.params.id } });
        res
            .status(200)
            .json({ status: "success", message: "Bug report deleted successfully." });
    } catch (error) {
        console.error("Error removing bug report:", error);
        res.status(500).json({ error: "Failed to remove bug report" });
    }
};

const updateBugReport = async (req, res) => {
    try {
        const { status, notes } = req.body;

        // Role check: Only DEVELOPER can update bug reports
        if (req.user.role !== "DEVELOPER") {
            return res.status(403).json({
                error: "Forbidden: Only DEVELOPER role can update bug reports",
            });
        }

        const bugReport = await prisma.bugReport.findUnique({
            where: { id: req.params.id },
        });

        if (!bugReport) {
            return res.status(404).json({ error: "Bug report not found." });
        }

        // User can only update their own reports
        if (bugReport.userId !== req.user.id) {
            return res
                .status(403)
                .json({
                    error: "Forbidden: You can only update your own bug reports.",
                });
        }

        const updateData = {};
        if (status !== undefined) updateData.status = status.toUpperCase();
        if (notes !== undefined) updateData.notes = notes;

        // Update bug report
        const updatedReport = await prisma.bugReport.update({
            where: { id: req.params.id },
            data: updateData,
        });

        // Also update the linked Bug's status to match BugReport status
        const updatedBug = await prisma.bug.update({
            where: { id: bugReport.bugId },
            data: { status: updateData.status || bugReport.status },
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

        res.status(200).json({
            status: "success",
            data: {
                bugReport: updatedReport,
                bug: updatedBug,
            },
            message: "Bug report and linked bug status updated successfully",
        });
    } catch (error) {
        console.error("Error updating bug report:", error);
        res.status(500).json({ error: "Failed to update bug report" });
    }
};

export { addBugReport, removeBugReport, updateBugReport };
