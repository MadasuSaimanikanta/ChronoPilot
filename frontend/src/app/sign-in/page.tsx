import { RedirectIfAuthenticated } from "@/components/auth/RedirectIfAuthenticated";
import SignInComponent from "@/components/auth/sign-in";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ChronoPilotLogo from "@/components/chronopilot-logo";
import Link from "next/link";
import {
  CalendarPlus,
  CalendarClock,
  CalendarX,
  Clock,
  Brain,
  ShieldCheck,
  Video,
} from "lucide-react";

const features = [
  {
    icon: CalendarPlus,
    title: "AI-Powered Scheduling",
    description: "Schedule meetings effortlessly using natural language.",
  },
  {
    icon: CalendarClock,
    title: "Easy Rescheduling",
    description: "Update your meetings with simple conversational requests.",
  },
  {
    icon: CalendarX,
    title: "Meeting Cancellation",
    description: "Cancel meetings and notify invited attendees.",
  },
  {
    icon: Clock,
    title: "Smart Availability Checking",
    description: "Find available time slots and identify scheduling conflicts.",
  },
  {
    icon: Brain,
    title: "Personalized AI Memory",
    description: "Remembers your meeting preferences across conversations.",
  },
  {
    icon: Video,
    title: "Google Meet Integration",
    description: "Automatically generate meeting links and invite participants.",
  },
];

function SignInPage() {
  return (
    <main className="app-shell-bg flex min-h-svh flex-col px-6 pt-6">
      <div className="mx-auto grid w-full max-w-6xl flex-1 content-start items-center gap-8 py-6 lg:grid-cols-2 lg:gap-16">

        {/* Product information */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <ChronoPilotLogo className="size-12" />
            <span className="text-2xl font-semibold tracking-tight">
              ChronoPilot
            </span>
          </div>

          <div className="space-y-4">
            <div className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Agentic AI Calendar Assistant
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Your time.
              <span className="mt-2 block text-primary">
                Intelligently managed.
              </span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Your personal AI assistant for smarter scheduling and time management. ChronoPilot understands your requests, remembers your preferences, and helps you schedule meetings, find available time slots, and organize your day through simple conversations.
            </p>
          </div>

          {/* Features */}
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3"
              >
                <div className="shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary">
                  <feature.icon className="size-5" />
                </div>

                <div>
                  <h2 className="text-sm font-semibold">
                    {feature.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Google Calendar data usage */}
          <div className="flex items-start gap-3 rounded-xl border border-border bg-card/60 p-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />

            <div className="space-y-1">
              <h2 className="text-sm font-semibold">
                Google Calendar Integration
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                With your permission, ChronoPilot accesses your
                Google Calendar to read, create, update, and
                cancel meetings, check availability, and manage
                attendee invitations based on your requests.
              </p>

              <Link
                href="/privacy"
                className="inline-block text-sm font-medium text-primary hover:underline"
              >
                Learn more in our Privacy Policy
              </Link>
            </div>
          </div>
        </section>

        {/* Authentication */}
        <section className="flex justify-center">
          <Card className="w-full max-w-md border-border/70 bg-card/90 shadow-none ring-1 ring-border/50">
            <CardHeader className="items-center text-center">
              <ChronoPilotLogo className="mx-auto mb-2 size-16" />

              <CardTitle className="font-heading text-3xl font-semibold tracking-tight">
                Welcome to ChronoPilot
              </CardTitle>

              <CardDescription className="text-base leading-relaxed">
                Sign in to get started with your AI calendar
                assistant.
              </CardDescription>
            </CardHeader>

            <RedirectIfAuthenticated>
              <SignInComponent />
            </RedirectIfAuthenticated>
          </Card>
        </section>
      </div>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} ChronoPilot.
          All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/privacy"
            className="transition-colors hover:text-foreground hover:underline"
          >
            Privacy Policy
          </Link>

          <span>·</span>

          <Link
            href="/terms"
            className="transition-colors hover:text-foreground hover:underline"
          >
            Terms of Service
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default SignInPage;