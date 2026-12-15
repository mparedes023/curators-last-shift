"use client";

import { useState } from "react";
import Link from "next/link";

export default function ResetPasswordForm() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [recoveryCode, setRecoveryCode] = useState("");

    const handleReset = async (event) => {
        event.preventDefault();

        const form = event.target;
        const email = form.email.value;
        const code = form.recoveryCode.value;
        const newPassword = form.newPassword.value;
        const confirmPassword = form.confirmPassword.value;

        setError("");

        // Check that both passwords match.
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    recoveryCode: code,
                    newPassword
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error?.message ?? "Password reset failed");
                return;
            }

            setSuccess("Password reset successful!");
            setRecoveryCode(data.recoveryCode);
            form.reset();

        } catch (error) {
            setError("Unable to reset password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page">

            <Link href="/login" className="auth-back-link">
                ← Return to Login
            </Link>

            <div className="auth-card">

                <h1 className="login-title">
                    Recover Your Detective Account
                </h1>

                {!success && (
                    <form className="login-form" onSubmit={handleReset}>

                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter email address"
                            required
                        />

                        <label htmlFor="recoveryCode">Recovery Code</label>
                        <input
                            id="recoveryCode"
                            name="recoveryCode"
                            type="password"
                            placeholder="Enter recovery code"
                            autoComplete="off"
                            required
                        />

                        <label htmlFor="newPassword">New Password</label>
                        <input
                            id="newPassword"
                            name="newPassword"
                            type="password"
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />

                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm new password"
                            autoComplete="new-password"
                            required
                        />

                        <p className="auth-hint">
                            Password must be at least 8 characters.
                        </p>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Resetting..." : "Reset Password"}
                        </button>

                    </form>
                )}

                {error && (
                    <p className="auth-error">{error}</p>
                )}

                {success && (
                    <div className="recovery-code-box">

                        <p className="auth-success">{success}</p>

                        <h3>Your New Recovery Code</h3>

                        <p className="recovery-code">{recoveryCode}</p>

                        <p>
                            Save this code somewhere safe.
                            Your previous recovery code is no longer valid.
                        </p>

                        <p>
                            This code will only be displayed once.
                        </p>

                        <Link href="/login" className="auth-reset-link">
                            Continue to Login
                        </Link>

                    </div>
                )}

                <div className="auth-project">
                    The Curator's Last Shift
                </div>

            </div>
        </section>
    );
}