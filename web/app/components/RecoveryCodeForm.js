"use client";

import { useState } from "react";
import Link from "next/link";

export default function RecoveryCodeForm() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [recoveryCode, setRecoveryCode] = useState("");

    const handleGenerate = async (event) => {
        event.preventDefault();

        const form = event.target;
        const password = form.password.value;

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/recovery-code", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data.error?.message ??
                    "Unable to generate recovery code"
                );
                return;
            }

            setRecoveryCode(data.recoveryCode);
            form.reset();

        } catch (error) {
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page">

            <Link href="/clues" className="auth-back-link">
                ← Return to Investigation
            </Link>

            <div className="auth-card">

                <h1 className="login-title">
                    Detective Account Recovery
                </h1>

                {!recoveryCode && (
                    <form className="login-form" onSubmit={handleGenerate}>

                        <p className="auth-hint">
                            Generate a recovery code to protect access
                            to your detective account.
                        </p>

                        <p className="auth-hint">
                            Generating a new code will invalidate
                            your previous recovery code.
                        </p>

                        <label htmlFor="password">
                            Current Password
                        </label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter current password"
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Generating..."
                                : "Generate Recovery Code"}
                        </button>

                    </form>
                )}

                {error && (
                    <p className="auth-error">{error}</p>
                )}

                {recoveryCode && (
                    <div className="recovery-code-box">

                        <p className="auth-success">
                            Recovery code generated successfully!
                        </p>

                        <h3>Your Secret Recovery Code</h3>

                        <p className="recovery-code">
                            {recoveryCode}
                        </p>

                        <p>
                            Save this code somewhere safe.
                            You will need it if you forget your password.
                        </p>

                        <p>
                            This code will only be displayed once.
                        </p>

                        <Link
                            href="/clues"
                            className="auth-reset-link"
                        >
                            Return to Investigation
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