import {Prisma, PrismaClient} from "@prisma/client";

const prisma = new PrismaClient();

const reporterId = "1d1d78a5-c673-44c8-9ad2-6f0a4ffa6a03";

const bugs = [
    {
        title: "Login button not responding on mobile devices",
        description: "The login button fails to respond when tapped on iOS and Android devices",
        severity: "HIGH",
        affectedComponent: "Authentication Module",
        reportedBy: reporterId,
    },
    {
        title: "API timeout on large dataset queries",
        description: "Queries exceeding 10,000 records timeout after 30 seconds",
        severity: "CRITICAL",
        affectedComponent: "Database Layer",
        reportedBy: reporterId,
    },
    {
        title: "Memory leak in background worker process",
        description: "Memory usage increases by 50MB every hour in the background service",
        severity: "CRITICAL",
        affectedComponent: "Background Services",
        reportedBy: reporterId,
    },
    {
        title: "Incorrect date formatting in timezone conversion",
        description: "Dates are shifted by UTC offset when converting between timezones",
        severity: "MEDIUM",
        affectedComponent: "Utilities",
        reportedBy: reporterId,
    },
    {
        title: "Dashboard performance degradation with 1000+ entries",
        description: "Page load time exceeds 5 seconds with large datasets",
        severity: "HIGH",
        affectedComponent: "Frontend Dashboard",
        reportedBy: reporterId,
    },
    {
        title: "Email notification not sent for critical alerts",
        description: "Critical system alerts fail to send email notifications to administrators",
        severity: "HIGH",
        affectedComponent: "Notification Service",
        reportedBy: reporterId,
    },
    {
        title: "Cache invalidation not working properly",
        description: "Stale data persists in cache even after updates",
        severity: "MEDIUM",
        affectedComponent: "Cache Layer",
        reportedBy: reporterId,
    },
    {
        title: "SQL injection vulnerability in search field",
        description: "Search input validation is insufficient, allowing SQL injection attacks",
        severity: "CRITICAL",
        affectedComponent: "API Security",
        reportedBy: reporterId,
    },
    {
        title: "Cross-browser compatibility issue with CSS grid",
        description: "Layout breaks on Safari when using CSS grid for responsive design",
        severity: "MEDIUM",
        affectedComponent: "Frontend Styling",
        reportedBy: reporterId,
    },
    {
        title: "Rate limiting not enforced on API endpoints",
        description: "API endpoints lack rate limiting, allowing brute force attacks",
        severity: "HIGH",
        affectedComponent: "API Security",
        reportedBy: reporterId,
    },
];

const main = async () => {
    console.log("Seeding bugs...");

    for (const bug of bugs) {
        await prisma.bug.create({
            data: bug,
        });
        console.log(`Created bug: ${bug.title}`);
    }

    console.log("Seeding completed!");
};

main().catch((err) => {
    console.error("Error seeding data:", err);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});