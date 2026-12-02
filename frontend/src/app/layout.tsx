import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@descope/nextjs-sdk";
import { cn } from "@/lib/utils";
import ThemeProvider from "@/components/theme-provider";
import ThemeSwitcher from "@/components/theme-switcher";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const heading = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "ChronoPilot — AI Calendar Assistant",
  description:
    "Your intelligent AI calendar assistant for scheduling meetings, managing availability, and organizing your day.",
  applicationName: "ChronoPilot",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const projectId = process.env.NEXT_PUBLIC_DESCOPE_PROJECT_ID ?? "";

  const cookieOptions = {
    sameSite: "Lax" as const,
    secure: process.env.NODE_ENV !== "development",
  };

  return (
    <AuthProvider
      projectId={projectId}
      sessionTokenViaCookie={cookieOptions}
      refreshTokenViaCookie={cookieOptions}
    >
      <html
        lang="en"
        className={cn(sans.variable, heading.variable)}
        suppressHydrationWarning
      >
        <body className="min-h-svh bg-background font-sans text-foreground antialiased">
          <ThemeProvider>
            <div className="fixed right-4 top-2 z-50">
              <ThemeSwitcher />
            </div>

            {children}
          </ThemeProvider>
        </body>
      </html>
    </AuthProvider>
  );
}
