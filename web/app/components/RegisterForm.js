"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function RegisterForm() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [recoveryCode, setRecoveryCode] = useState("");

    const handleRegister = async (event) => {
        event.preventDefault();

        const form = event.target;
        const username = form.registerUsername.value;
        const email = form.registerEmail.value;
        const password = form.registerPassword.value;

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ username, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data.error?.message ??
                    "Registration failed"
                );
                return;
            }

            // Display the recovery code before starting the investigation.
            setSuccess("Registration successful!");
            setRecoveryCode(data.recoveryCode);
            form.reset(); // Reset the form fields after successful registration

        } catch (error) {
            setError("An error occurred during registration");
        } finally {
            setLoading(false);
        }
        // router.push("/clues");
    };

    return (
        <section className="auth-page">
            <Link href="/" className="auth-back-link">
                ← Return Home
            </Link>
            <div className="auth-card">
                <h1 className="register-title">
                    Welcome, Create your Detective Account
                </h1>

                {!success && (
                    <form id="registerForm" className="register-form" onSubmit={handleRegister}>
                        <label htmlFor="registerUsername" className="register-username-label">Detective Username</label>

                        <input
                            id="registerUsername"
                            name="registerUsername"
                            className="register-username-input"
                            type="text"
                            placeholder="Choose username"
                            required
                        />

                        <label htmlFor="registerEmail">Email Address</label>

                        <input
                            id="registerEmail"
                            name="registerEmail"
                            type="email"
                            placeholder="Enter email address"
                            required
                        />

                        <label htmlFor="registerPassword" className="register-password-label"> Password</label>

                        <input
                            id="registerPassword"
                            name="registerPassword"
                            className="register-password-input"
                            type="password"
                            placeholder="Create password"
                            required
                        />

                        {/* Password requirement hint */}
                        <p className="auth-hint">
                            Password must be at least 8 characters.
                        </p>

                        <button id="registerButton" type="submit" className="register-button" disabled={loading || !!success}>
                            {loading ? "Creating Account..." : "Create Account & Start Investigation"}
                        </button>

                    </form>
                )}

                {error && (<p className="auth-error">{error}</p>)}

                {success && (
                    <div className="recovery-code-box">

                        <p className="auth-success">{success}</p>

                        <h3>Your Secret Recovery Code</h3>

                        <p className="recovery-code">
                            {recoveryCode}
                        </p>

                        <p>
                            Save this recovery code somewhere safe.
                            You will need it if you forget your password.
                        </p>

                        <p>
                            This code will only be displayed once.
                        </p>

                        <button
                            type="button"
                            className="register-button"
                            onClick={() => router.push("/clues")}
                        >
                            Start Investigation
                        </button>

                    </div>
                )}

                <div className="auth-project">
                    The Curator's Last Shift
                </div>
            </div>
        </section>
    );
}