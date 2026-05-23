/**
 * Role-based authorization middleware
 * Restricts access to specific user roles
 */

export const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                error: "Unauthorized: User not found in request",
            });
        }

        const userRole = req.user.role;

        if (!userRole || !allowedRoles.includes(userRole)) {
            return res.status(403).json({
                error: `Forbidden: This action requires one of the following roles: ${allowedRoles.join(", ")}. Your role: ${userRole || "none"}`,
            });
        }

        next();
    };
};
