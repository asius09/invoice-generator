import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { cn } from "@/lib/utils";
const DMSans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Invoice Generator - Professional Invoice Management",
  description:
    "Create, manage, and export professional invoices with our easy-to-use invoice generator. Track payments and manage your business finances efficiently.",
  keywords:
    "invoice generator, invoice management, business invoices, payment tracking",
  authors: [{ name: "Invoice Generator Team" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={cn(DMSans.className, "relative")}>
        {/* <Header /> */}
        <main className="min-h-screen bg-gray-50">{children}</main>
      </body>
    </html>
  );
}
