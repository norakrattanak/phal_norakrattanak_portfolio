"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function LayoutChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isOnePage =
    pathname === "/" || pathname.startsWith("/v2");

  return (
    <>
      {!isOnePage && <Navbar />}
      <main>{children}</main>
      {!isOnePage && <Footer />}
    </>
  );
}
