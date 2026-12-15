import bcrypt from "bcryptjs";
import User from "../models/User.js";
import {
    generateRecoveryCode,
    hashRecoveryCode
} from "../utils/recoveryCode.js";

export async function register(req, res) {
    try {
        const { username, email, password } = req.body ?? {};

        if (typeof username !== "string" || !username.trim() || typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
            return res.status(400).json({ error: { message: "Username, email and password are required" } });
        }

        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();
        // Checks if it resembles a valid email address
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({ error: { message: "Please provide a valid email address" } });
        }

        // Pass words are at least 8 characters
        if (password.length < 8) {
            return res.status(400).json({ error: { message: "Password must be at least 8 characters" } });
        }

        // Passwords are at most 72 bytes
        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                error: { message: "Password must be at most 72 bytes" }
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ error: { message: "Email already exists" } });
        }

        // Check if username already exists.
        const existingUsername = await User.findOne({ username: normalizedUsername });

        if (existingUsername) {
            return res.status(400).json({
                error: { message: "Username already exists" }
            });
        }

        // Hash the password before storing it.
        const passwordHash = await bcrypt.hash(password, 10);

        // Generate a recovery code and hash it before storing it.
        const recoveryCode = generateRecoveryCode();
        const recoveryCodeHash = hashRecoveryCode(recoveryCode);

        // Create the user before regenerating the session.
        const user = await User.create({ username: normalizedUsername, email: normalizedEmail, passwordHash, recoveryCodeHash });

        // Regenerate the session after registration.
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;
        req.session.sessionVersion = user.sessionVersion;

        // Save the new session before responding.
        await new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        res.set("Cache-Control", "no-store");

        return res.status(201).json({
            message: "Registration successful",
            recoveryCode,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        // Handle duplicate email race conditions.
        if (error.code === 11000) {
            const message = error.keyPattern?.username
                ? "Username already exists"
                : "Email already exists";

            return res.status(400).json({
                error: { message }
            });
        }

        console.error("Registration error:", error);
        return res.status(500).json({
            error: { message: "Registration failed" }
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body ?? {};

        // A wrong email and a wrong password get the same 401 message.
        const invalidResponse = () => res.status(401).json({ error: { message: "Invalid email or password" } });

        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return invalidResponse();
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return invalidResponse();
        }

        const normalizedEmail = email.trim().toLowerCase();
        // Checks if it resembles a valid email address
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({ error: { message: "Please provide a valid email address" } });
        }

        const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

        if (!user) {
            return invalidResponse();
        }

        const passwordMatches = await bcrypt.compare(password, user.passwordHash);

        if (!passwordMatches) {
            return invalidResponse();
        }

        // The session is regenerated on register and login.
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;
        req.session.sessionVersion = user.sessionVersion;

        // Save the session before responding.
        await new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        return res.status(200).json(user);

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({ error: { message: "Login failed" } });
    }
}

export async function logout(req, res) {
    if (!req.session) {
        return res.status(204).end();
    }

    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: { message: "Logout failed" } });
        }
        res.clearCookie("connect.sid");

        return res.status(204).end();
    });
}

export async function currentUser(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({ error: { message: "Unauthorized" } });
        }

        const user = await User.findById(req.session.userId);

        if (!user ||
            (req.session.sessionVersion ?? 0) !== user.sessionVersion) {
            return res.status(401).json({
                error: { message: "Unauthorized" }
            });
        }

        return res.status(200).json(user);
    } catch (error) {
        console.error("Current user error:", error);

        return res.status(500).json({
            error: { message: "Unable to retrieve current user" }
        });
    }
}

export async function resetPassword(req, res) {
    try {
        const { email, recoveryCode, newPassword } = req.body ?? {};

        // Validate required fields.
        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof recoveryCode !== "string" ||
            !recoveryCode.trim() ||
            typeof newPassword !== "string"
        ) {
            return res.status(400).json({
                error: {
                    message: "Email, recovery code and new password are required"
                }
            });
        }

        // Validate the new password.
        if (newPassword.length < 8 ||
            Buffer.byteLength(newPassword, "utf8") > 72) {
            return res.status(400).json({
                error: {
                    message: "Password must be at least 8 characters and at most 72 bytes"
                }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedCode = recoveryCode.trim().toLowerCase();

        if (!/^[a-f0-9]{32}$/.test(normalizedCode)) {
            return res.status(400).json({
                error: { message: "Invalid email or recovery code" }
            });
        }

        const recoveryCodeHash = hashRecoveryCode(normalizedCode);

        // Verify the email and recovery code.
        const user = await User.findOne({
            email: normalizedEmail,
            recoveryCodeHash
        });

        if (!user) {
            return res.status(400).json({
                error: { message: "Invalid email or recovery code" }
            });
        }

        // Hash the new password and generate a new recovery code.
        const passwordHash = await bcrypt.hash(newPassword, 10);
        const newRecoveryCode = generateRecoveryCode();

        // Update the password, replace the code and invalidate old sessions.
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: user._id,
                recoveryCodeHash
            },
            {
                $set: {
                    passwordHash,
                    recoveryCodeHash: hashRecoveryCode(newRecoveryCode)
                },
                $inc: {
                    sessionVersion: 1
                }
            }
        );

        if (!updatedUser) {
            return res.status(400).json({
                error: { message: "Invalid email or recovery code" }
            });
        }

        res.set("Cache-Control", "no-store");

        return res.status(200).json({
            message: "Password reset successful",
            recoveryCode: newRecoveryCode
        });

    } catch (error) {
        console.error("Password reset error:", error);

        return res.status(500).json({
            error: { message: "Unable to reset password" }
        });
    }
}

export async function createRecoveryCode(req, res) {
    try {
        const { password } = req.body ?? {};

        // Validate the current password.
        if (
            typeof password !== "string" ||
            !password ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                error: { message: "Current password is required" }
            });
        }

        // Retrieve the authenticated user.
        const user = await User.findById(req.user._id)
            .select("+passwordHash");

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({
                error: { message: "Incorrect password" }
            });
        }

        // Generate a new recovery code.
        const recoveryCode = generateRecoveryCode();

        const updatedUser = await User.findOneAndUpdate(
            {
                _id: user._id,
                passwordHash: user.passwordHash
            },
            {
                $set: {
                    recoveryCodeHash: hashRecoveryCode(recoveryCode)
                }
            }
        );

        if (!updatedUser) {
            return res.status(401).json({
                error: { message: "Please sign in again" }
            });
        }

        res.set("Cache-Control", "no-store");

        return res.status(200).json({
            message: "Recovery code generated successfully",
            recoveryCode
        });

    } catch (error) {
        console.error("Recovery code generation error:", error);

        return res.status(500).json({
            error: { message: "Unable to generate recovery code" }
        });
    }
}