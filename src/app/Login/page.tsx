import type { Metadata } from "next";
import { RobloxLoginPage } from "@/components/sites/roblox/roblox-login-page";

export const metadata: Metadata = {
  title: "Log in to Roblox",
  description: "Log in to Roblox",
  icons: {
    icon: "/sites/roblox/favicon.ico",
    apple: "/sites/roblox/apple-touch-icon.png",
  },
};

export default function LoginPage() {
  return <RobloxLoginPage />;
}
