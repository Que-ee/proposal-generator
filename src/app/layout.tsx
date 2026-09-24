import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { AppNav } from "@/components/nav/app-nav";
import "./globals.css";

// The frozen design system specifies Figtree as the product sans family
// (--font-body). Loaded via next/font/google rather than the DS's embedded
// base64 faces, per migration decision in Phase 1.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Proposal Generator",
  description: "AI-assisted proposal generation for freelancers",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AppNav />
        {children}
      </body>
    </html>
  );
}
