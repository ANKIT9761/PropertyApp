import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ExtensionCleanupScript } from "@/components/ExtensionCleanupScript";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rawat Properties",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${geist.variable} h-full`} suppressHydrationWarning>
      <head suppressHydrationWarning>
        <ExtensionCleanupScript />
      </head>
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
