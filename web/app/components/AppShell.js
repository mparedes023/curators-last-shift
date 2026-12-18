"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "./Header";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [authorizedPath, setAuthorizedPath] = useState(null);
  const [error, setError] = useState("");


  const isPublicPage =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/about" ||
    pathname === "/forgot-password";

  // Check authentication before displaying actual game pages
  useEffect(() => {
    let active = true;

    setError("");

    if (isPublicPage && pathname !== "/about") {
      setAuthorizedPath(null);
      return;
    }

    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store"
        });

        if (!active) return;

        if (response.status === 401) {
          setAuthorizedPath(null);

          if (!isPublicPage) {
            router.replace("/login");
          }
        } else if (response.ok) {
          setAuthorizedPath(pathname);
        } else {
          setError("Unable to verify authentication.");
        }

      } catch (error) {
        if (active) {
          setError("Unable to connect to the server.");
        }
      }
    };

    checkAuth();

    return () => {
      active = false;
    };
  }, [pathname, isPublicPage, router]);

  // Prevent protected content from displaying before authentication
  if (!isPublicPage && authorizedPath !== pathname) {
    return (
      <div className="auth-loading">
        {error || "Retrieving investigation records..."}
      </div>
    );
  }

  return (
    <>
      {(!isPublicPage ||
        (pathname === "/about" && authorizedPath === pathname)) && <Header />}

      <main
        className={
          isPublicPage && pathname !== "/about"
            ? "page-container home-container"
            : "page-container"
        }
      >
        {children}
      </main>
    </>
  );
}