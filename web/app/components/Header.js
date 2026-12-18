"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navigation from "./Navigation";
import { useInvestigation } from "../../context/investigationContext";

export default function Header() {
  const { detectiveName, caseStatus } = useInvestigation();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutError, setLogoutError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);
  const router = useRouter();

  // Check whether a user is currently signed in.
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store"
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Log out the current user.
  const handleLogout = async () => {
    setLogoutError("");
    setLogoutLoading(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });

      if (!response.ok) {
        setLogoutError("Logout failed. Please try again.");
        return;
      }

      setUser(null);
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setLogoutError("An error occurred while logging out.");
    } finally {
      setLogoutLoading(false);
    }
  };

  return (
    <header className="header">
      {/*<h1> <span>Murder Mystery Investigation</span> </h1>*/}
      {/* Navigation sits above the case information */}
      <Navigation isLoggedIn={!!user} />

      <div className="header-info">
        {/* <div className="header-case">
          <p>Case: The Murder of Bastien Moreau</p>
        </div> */}

        <div className="header-status">
          <p>Case Status: {caseStatus}</p>
        </div>

        <div className="header-auth">
          {authLoading ? (<p>Checking login status...</p>) : user ? (
            <>
              <p>Detective {user.username}</p>

              <Link
                href="/recovery-code"
                className="header-recovery-link"
              >
                Recovery Code
              </Link>
              
              <button
                type="button"
                onClick={handleLogout}
                className="logout-button"
                disabled={logoutLoading}>
                {logoutLoading ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <p>Not signed in</p>

              <Link href="/login">Login</Link>

              <Link href="/register">Register</Link>
            </>
          )}

          {logoutError && (
            <p className="auth-error">{logoutError}</p>
          )}

        </div>
      </div>


    </header>
  );
}