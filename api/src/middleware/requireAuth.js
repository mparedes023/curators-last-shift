import User from "../models/User.js";

// Middleware to protect API routes 
export async function requireAuth(req, res, next) {
    try {
        // Check whether a user is signed in and returns 401 without one.
        if (!req.session.userId) {
            return res.status(401).json({error: { message: "Unauthorized" }});
        }

        // Retrieve the authenticated user.
        const user = await User.findById(req.session.userId);

        // Reject invalid or expired user sessions.
        if (!user || (req.session.sessionVersion ?? 0) !== user.sessionVersion) {
            return res.status(401).json({
                error: { message: "Unauthorized" }
            });
        }

        // Make the authenticated user available to subsequent route handlers.
        req.user = user;

        next();

    } catch (error) {
        next(error);
    }
}