"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import CategoryMenu from "./CategoryMenu";
import Footer from "./Footer";
import { CategoryProvider } from "../context/CategoryContext";
import WhatsAppFloatingButton from "./WhatsAppFloatingButton";

export default function UserLayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdminRoute =
    pathname?.startsWith("/admin") || pathname?.startsWith("/admin-login");

  // Record real storefront page views & sessions to MongoDB Analytics
  useEffect(() => {
    if (isAdminRoute || !pathname) return;

    const sessionKey = "smz_tracked_session";
    const isNewSession = !sessionStorage.getItem(sessionKey);
    if (isNewSession) {
      sessionStorage.setItem(sessionKey, "1");
    }

    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pageViews: 1,
        uniqueVisitors: isNewSession ? 1 : 0,
        sessions: isNewSession ? 1 : 0,
      }),
    }).catch(() => {});
  }, [pathname, isAdminRoute]);

  return (
    <>
      {isAdminRoute ? (
        children
      ) : (
        <CategoryProvider>
          <Navbar />
          <CategoryMenu />
          {children}
          <Footer />
          <WhatsAppFloatingButton />
        </CategoryProvider>
      )}
    </>
  );
}
