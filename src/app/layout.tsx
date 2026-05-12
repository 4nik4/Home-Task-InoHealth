import type { Metadata } from "next";
import { TRPCProvider } from "@/lib/trpc";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patient Monitoring",
  description: "Time series patient data viewer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <TRPCProvider>{children}</TRPCProvider>
      </body>
    </html>
  );
}
