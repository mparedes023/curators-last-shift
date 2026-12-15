"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
export default function LoginForm() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();

        const form = event.target;
        const email = form.loginEmail.value;
        const password = form.loginPassword.value;

        setError("");
        setSuccess("");
        setLoading(true);

        try {

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 429) {
                    setError(
                        "Too many login attempts. Wait 15 minutes or use Forgot Password to recover your account."
                    );
                } else {
                    setError(data.error?.message ?? "Login failed");
                }

                return;
            }
            setSuccess("Login successful! Redirecting...");

            setTimeout(() => {
                router.push("/clues");
            }, 1000); // Redirect after 1 second

        } catch (error) {
            setError("Unable to log in. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="auth-page">

            <Link href="/" className="auth-back-link">
                ← Return Home
            </Link>
            <div className="auth-card">

                <h1 className="login-title">
                    Welcome Back, Detective
                </h1>

                <form id="loginForm" className="login-form" onSubmit={handleLogin}>
                    {/*<label htmlFor="loginUsername" className="login-username-label"> Detective Username</label>

                    <input 
                        id="loginUsername"
                        name="loginUsername"
                        className="login-username-input"
                        type="text"
                        placeholder="Enter username"
                        required
                    /> */}

                    <label htmlFor="loginEmail">Email Address</label>

                    <input
                        id="loginEmail"
                        name="loginEmail"
                        type="email"
                        placeholder="Enter email address"
                        required
                    />

                    <label htmlFor="loginPassword" className="login-password-label"> Password</label>

                    <input
                        id="loginPassword"
                        name="loginPassword"
                        className="login-password-input"
                        type="password"
                        placeholder="Enter password"
                        required
                    />

                    <button id="loginButton"
                        type="submit"
                        className="login-button"
                        disabled={loading || !!success}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <Link href="/forgot-password" className="auth-reset-link">
                    Forgot Password?
                </Link>

                {error && (<p className="auth-error">{error}</p>)}

                {success && (<p className="auth-success">{success}</p>)}

                <div className="auth-project">
                    The Curator's Last Shift
                </div>
            </div>
        </section>
    );
}