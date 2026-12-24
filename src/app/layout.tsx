import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Log in to Roblox",
  description: "Local recreation of the Roblox login page",
  icons: {
    icon: "/sites/roblox/favicon.ico",
    apple: "/sites/roblox/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
