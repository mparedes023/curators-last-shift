import crypto from "node:crypto";

// Generate a secure random recovery code.
export function generateRecoveryCode() {
    return crypto.randomBytes(16).toString("hex");
}

// Hash the recovery code before storing it.
export function hashRecoveryCode(code) {
    return crypto
        .createHash("sha256")
        .update(code)
        .digest("hex");
}