"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WebMcpTools } from "./WebMcpTools";

export function LayoutChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isOnePage =
    pathname === "/" || pathname.startsWith("/v2");

  return (
    <>
      <WebMcpTools />
      {!isOnePage && <Navbar />}
      <main>{children}</main>
      {!isOnePage && <Footer />}
    </>
  );
}
