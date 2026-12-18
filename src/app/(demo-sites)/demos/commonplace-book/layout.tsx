import type { Metadata } from "next";
import { DemoShell, demoMetadata } from "@/components/shared/DemoShell";

export const metadata: Metadata = demoMetadata("commonplace-book");

/** The Commonplace Book is its own website; this route shows it full-screen with the demo bar on top. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DemoShell slug="commonplace-book" fontClassName="" className="bg-[#FBF6EF] text-[#2A2A4A]">
      {children}
    </DemoShell>
  );
}
