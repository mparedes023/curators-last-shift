import express from "express";
import { register, login, logout, currentUser, resetPassword, createRecoveryCode } from "../controllers/authController.js";
import { loginLimiter, passwordResetLimiter, recoveryCodeLimiter } from "../middleware/rateLimit.js";

import { requireAuth } from "../middleware/requireAuth.js";

const router = express.Router();

// Auth API routes endpoints
router.post("/register", loginLimiter, register);   // apply rate limit on register route
router.post("/login", loginLimiter, login);         // apply rate limit on login route
router.post("/logout", logout);
router.get("/me", currentUser);

router.post("/reset-password", passwordResetLimiter, resetPassword); // apply rate limit on password reset route

router.post(
    "/recovery-code",
    requireAuth,
    recoveryCodeLimiter,
    createRecoveryCode
);

export default router;