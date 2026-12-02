"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SlimeMoldAvatar } from "@/components/SlimeMoldAvatar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomeCanvas = pathname === "/";

  if (isHomeCanvas) {
    return <main className="w-full min-h-screen">{children}</main>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper font-sans text-ink antialiased">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-6 pt-12 pb-16 sm:px-8 sm:pt-16">
        {children}
      </main>
      <Footer />
      <SlimeMoldAvatar />
    </div>
  );
}
