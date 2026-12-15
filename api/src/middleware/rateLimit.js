import rateLimit from "express-rate-limit";

const FIFTEEN_MINUTES = 15 * 60 * 1000;

// express rate limit 
export const loginLimiter = rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit: 5,
    message: {
        error: {message:"Too many tries. Wait 15 minutes and try again."}
    },
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

// Limit password reset attempts.
export const passwordResetLimiter = rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit: 5,
    message: {
        error: {
            message: "Too many password reset attempts. Try again in 15 minutes."
        }
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

// Limit recovery code generation attempts.
export const recoveryCodeLimiter = rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit: 5,
    message: {
        error: {
            message: "Too many attempts. Try again in 15 minutes."
        }
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});