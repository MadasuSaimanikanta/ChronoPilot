import type { Metadata } from "next";
import Link from "next/link";
import ChronoPilotLogo from "@/components/chronopilot-logo";

export const metadata: Metadata = {
  title: "Privacy Policy | ChronoPilot",
  description:
    "Learn how ChronoPilot collects, processes, stores, and deletes your information.",
};

const developer = {
  name: "Saimanikanta Madasu",
  email: "madasusaimanikanta01@gmail.com",
  linkedin: "https://www.linkedin.com/in/saimanikanta-madasu/",
};

const sections = [
  {
    title: "1. About ChronoPilot",
    content: `ChronoPilot is an independent, non-commercial developer portfolio project created by Saimanikanta Madasu for educational purposes, technical skill demonstration, professional development, job applications, resume presentation, and LinkedIn showcases.

    The application demonstrates the integration of agentic artificial intelligence, authentication, Google Calendar APIs, persistent memory, and modern full-stack web development.

    ChronoPilot is not affiliated with, endorsed by, or sponsored by Google, Descope, Groq, or Mastra. It is not intended to be an enterprise-grade scheduling service.`,
  },
  {
    title: "2. Scope of This Privacy Policy",
    content: `This Privacy Policy explains how ChronoPilot collects, accesses, processes, stores, shares, and deletes personal information when you visit the application, create an account, connect Google Calendar, or interact with its AI assistant.

    Connecting Google Calendar is voluntary. You can revoke access or delete your ChronoPilot account at any time.`,
  },
  {
    title: "3. Information We Collect",
    content: `Account information: Your name, email address, authentication identifiers, and information necessary to authenticate your account.

    Calendar information: Event titles, descriptions, start and end times, attendees, meeting links, event identifiers, and calendar availability information when necessary to fulfill your requests.

    Conversation information: Messages you send to the AI assistant, generated responses, conversation titles, and conversation history.

    Scheduling preferences: Information you ask the assistant to remember, including your timezone, preferred meeting duration, working hours, usual invitees, and other scheduling preferences.

    Connection information: Your Google Calendar connection status and authorization tokens managed through Descope.

    Technical information: Limited operational and error information may be processed for security, troubleshooting, and application maintenance.`,
  },
  {
    title: "4. How We Use Your Information",
    content: `ChronoPilot uses your information to authenticate your account, maintain your session, understand scheduling requests, retrieve calendar events, create meetings, reschedule or cancel events, check availability, generate meeting links, and remember your scheduling preferences.

    Information may also be used to diagnose application errors, prevent unauthorized access, and maintain the functionality and security of the application.

    Personal information and Google Calendar data are not sold, used for advertising, or intentionally published as part of the developer's portfolio, resume, or LinkedIn demonstrations.`,
  },
  {
    title: "5. Google Calendar Permissions",
    content: `ChronoPilot uses Google OAuth to request permission to access calendar events and availability information.

    The application requests the following Google Calendar scopes:

    https://www.googleapis.com/auth/calendar.events

    This permission allows ChronoPilot to retrieve, create, update, and delete calendar events within the authorized scope.

    https://www.googleapis.com/auth/calendar.freebusy

    This permission allows ChronoPilot to check calendar availability and identify scheduling conflicts.

    These permissions are used to provide the calendar functionality requested by users.

    Google Calendar authorization is separate from the Google sign-in authorization used for authentication.`,
  },
  {
    title: "6. Google API Services User Data Policy",
    content: `ChronoPilot's use and transfer to any other application of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.

    Google user data is accessed and processed to provide user-facing calendar and scheduling functionality.

    Google user data, including raw, aggregated, anonymized, and derived data, is not sold to third parties, used for advertising, transferred to data brokers, or used to create, train, fine-tune, or improve foundational or generalized artificial intelligence or machine learning models.

    Relevant Google Calendar information may be transferred to the AI inference provider only as necessary to fulfill user-requested scheduling functionality, subject to applicable Google user data requirements.`,
  },
  {
    title: "7. Artificial Intelligence and Data Processing",
    content: `ChronoPilot uses GroqCloud as its sole configured AI inference provider to interpret natural language requests, reason about scheduling operations, and generate responses.

    Relevant conversation history, calendar information, scheduling preferences, and tool results may be transmitted to Groq when necessary to process your requests.

    ChronoPilot uses Groq inference with organization-wide Zero Data Retention enabled. Batch processing and fine-tuning are disabled in its Groq configuration. Zero Data Retention applies to supported inference requests and does not prevent ChronoPilot itself from storing conversation history and scheduling preferences as described in Sections 9, 12, and 13.

    ChronoPilot processes Google user data for user-requested scheduling functionality only and does not authorize its AI inference provider to use that data for training, fine-tuning, or improving foundational or generalized AI models. ChronoPilot does not transfer Google user data to AI services for such purposes.

    AI-generated responses may occasionally be inaccurate or incomplete. Users should verify important meeting details before relying on them.`,
  },
  {
    title: "8. Third-Party Services and Data Sharing",
    content: `ChronoPilot relies on third-party services to provide its functionality.

    Descope: Provides authentication, user identity management, session management, and Google Calendar OAuth token management.

    Google: Provides Google sign-in, Google Calendar functionality, availability information, and Google Meet integration.

    Groq: Provides AI inference and natural language processing for user-requested scheduling functionality, with Zero Data Retention enabled.

    Hosting infrastructure: Provides the computing and storage resources necessary to operate the application.

    Information is shared with these services as necessary to provide the requested functionality, maintain security, or comply with applicable legal obligations.

    Third-party services operate under their own applicable privacy policies and service terms.`,
  },
  {
    title: "9. Data Storage",
    content: `ChronoPilot stores account identifiers, email addresses, and calendar connection records in PostgreSQL.

    Conversation history, conversation titles, and persistent scheduling preferences are stored using Mastra with LibSQL.

    Google Calendar authorization tokens are managed through Descope.

    Calendar information may also be retained within conversation history when it forms part of an assistant response or scheduling interaction.

    Your original Google Calendar events remain within your Google account.`,
  },
  {
    title: "10. Cookies and Local Storage",
    content: `ChronoPilot uses authentication cookies and session-related browser storage to maintain authenticated access.

    Browser local storage may also be used to remember interface preferences, including the selected appearance theme and sidebar configuration.

    These mechanisms support authentication and application functionality.

    ChronoPilot does not intentionally use advertising or behavioral tracking cookies.`,
  },
  {
    title: "11. Data Security",
    content: `ChronoPilot uses authenticated API requests, account-specific access controls, and server-side credential management to protect user information.

    Management credentials and AI provider API keys are intended to remain on the backend and are not exposed to the frontend.

    Reasonable technical measures are taken to protect stored information and prevent unauthorized access.

    However, no internet-based application, transmission method, or electronic storage system can guarantee absolute security.`,
  },
  {
    title: "12. Data Retention",
    content: `Account information, conversation history, calendar connection records, and saved scheduling preferences are generally retained while your ChronoPilot account remains active, unless deleted earlier.

    You can delete individual conversations through the dashboard.

    Deleting an individual conversation does not automatically delete shared scheduling preferences or existing Google Calendar events.

    Limited operational records or third-party service records may remain according to applicable retention requirements and service policies.`,
  },
  {
    title: "13. Account and Data Deletion",
    content: `You can permanently delete your ChronoPilot account using the Delete Account option in the dashboard.

    Upon successful account deletion, ChronoPilot removes your stored account information, PostgreSQL connection records, conversation history, conversation messages, persistent scheduling preferences, stored calendar authorization tokens, and Descope user identity.

    ChronoPilot also attempts to revoke its Google Calendar authorization.

    If Google Calendar authorization revocation cannot be confirmed, you will be notified and can manually remove the authorization through your Google Account settings.

    Deleting your ChronoPilot account does not delete your Google account or existing Google Calendar events.

    Google's separate sign-in authorization for Descope may remain until you manually remove it through your Google Account settings.

    Account deletion is permanent and cannot be undone through ChronoPilot. If deletion fails, you may retry or contact the developer for assistance.`,
  },
  {
    title: "14. Revoking Google Calendar Access",
    content: `You can revoke ChronoPilot's Google Calendar authorization at any time through the third-party connections section of your Google Account settings.

    Revoking Google Calendar access prevents future authorized calendar operations but does not automatically delete your ChronoPilot account, conversation history, or saved scheduling preferences.

    To remove stored ChronoPilot account data, use the Delete Account option in the dashboard.`,
  },
  {
    title: "15. Your Privacy Choices and Rights",
    content: `Depending on applicable laws, you may have rights to access, correct, delete, or obtain information about the processing of your personal data.

    You can exercise available application controls by deleting conversations, revoking Google Calendar authorization, or deleting your ChronoPilot account.

    You may also contact the developer regarding privacy concerns, data access requests, corrections, or deletion requests.`,
  },
  {
    title: "16. International Data Processing",
    content: `ChronoPilot relies on third-party infrastructure and service providers that may process information in countries other than your country of residence.

    Such processing is subject to applicable service agreements, privacy policies, and legal requirements.`,
  },
  {
    title: "17. Children's Privacy",
    content: `ChronoPilot is intended for individuals aged 18 years or older, as specified in our Terms of Service.

    The application is not directed toward children or individuals under the age of 18.

    ChronoPilot does not knowingly collect personal information from individuals under the age of 18.

    If we become aware that personal information has been collected from an individual under the age of 18, we will take appropriate steps to delete that information.

    If you believe that a minor has provided personal information through ChronoPilot, please contact the developer to request its removal.`,
  },
  {
    title: "18. Portfolio Project and Service Availability",
    content: `ChronoPilot is maintained as an independent developer portfolio project and is not operated as a paid commercial service.

    The application may rely on free-tier infrastructure, third-party API quotas, and limited computing resources.

    Features, availability, and supported integrations may change as the project evolves.

    Public demonstrations, resume references, and LinkedIn showcases are intended to demonstrate the application's technical capabilities, not disclose private user information.

    Users should avoid submitting highly confidential or sensitive information that is unnecessary for scheduling functionality.`,
  },
  {
    title: "19. Changes to This Privacy Policy",
    content: `This Privacy Policy may be updated when application features, infrastructure, third-party integrations, data handling practices, or applicable legal requirements change.

    The latest version will be available on this page with an updated revision date.`,
  },
];

const usefulLinks = [
  {
    label: "Manage Google Account connections",
    href: "https://myaccount.google.com/connections",
  },
  {
    label: "Google API Services User Data Policy",
    href: "https://developers.google.com/terms/api-services-user-data-policy",
  },
  {
    label: "Google Privacy Policy",
    href: "https://policies.google.com/privacy",
  },
  {
    label: "Descope Privacy Policy",
    href: "https://www.descope.com/privacy-policy",
  },
  {
    label: "Groq Privacy Policy",
    href: "https://groq.com/privacy-policy/",
  },
  {
    label: "Groq Data Handling",
    href: "https://console.groq.com/docs/your-data",
  },
  {
    label: "Groq Services Agreement",
    href: "https://console.groq.com/docs/legal/services-agreement",
  },
];

export default function PrivacyPage() {
  return (
    <main className="app-shell-bg min-h-svh px-4 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex items-center">
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-3"
          >
            <ChronoPilotLogo />

            <span className="text-xl font-semibold">
              ChronoPilot
            </span>
          </Link>
        </header>

        <article className="rounded-2xl border bg-card p-5 sm:p-8 lg:p-12">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: December 5, 2026
          </p>

          {/* Portfolio project introduction */}

          <div className="mt-6 rounded-xl border bg-muted/30 p-4 sm:p-5">
            <p className="font-semibold">
              Independent Developer Portfolio Project
            </p>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              ChronoPilot is an independent, non-commercial
              portfolio project developed by {developer.name} for
              learning, technical skill demonstration, career
              opportunities, job applications, resume presentation,
              and LinkedIn showcases. We respect your privacy and
              provide controls to delete your stored account data.
            </p>

            <a
              href={developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4"
            >
              Developer&apos;s LinkedIn Profile
            </a>
          </div>

          {/* Table of contents */}

          <nav
            aria-label="Table of contents"
            className="mt-8 rounded-xl border p-5 sm:p-6"
          >
            <h2 className="mb-4 text-lg font-semibold">
              Table of Contents
            </h2>

            <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#section-${index + 1}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
                >
                  {section.title}
                </a>
              ))}

              <a
                href="#useful-links"
                className="text-sm text-muted-foreground hover:text-foreground hover:underline"
              >
                20. Useful Links
              </a>

              <a
                href="#contact"
                className="text-sm text-muted-foreground hover:text-foreground hover:underline"
              >
                21. Contact
              </a>
            </div>
          </nav>

          {/* Privacy policy sections */}

          <div className="mt-10 space-y-8">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index + 1}`}
                className="scroll-mt-8 border-b pb-8"
              >
                <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                  {section.title}
                </h2>

                <div className="space-y-4">
                  {section.content
                    .split(/\n\s*\n/)
                    .map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraphIndex}
                        className="break-words leading-7 text-muted-foreground"
                      >
                        {paragraph.trim()}
                      </p>
                    ))}
                </div>
              </section>
            ))}

            {/* Useful links */}

            <section
              id="useful-links"
              className="scroll-mt-8 border-b pb-8"
            >
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                20. Useful Links
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {usefulLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </section>

            {/* Developer contact information */}

            <section id="contact" className="scroll-mt-8">
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                21. Contact
              </h2>

              <p className="leading-7 text-muted-foreground">
                For privacy questions, data deletion requests,
                security concerns, or other inquiries regarding
                ChronoPilot, contact the project developer.
              </p>

              <div className="mt-5 space-y-3">
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">
                    Developer:
                  </span>{" "}
                  {developer.name}
                </p>

                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">
                    Email:
                  </span>{" "}
                  <a
                    href={`mailto:${developer.email}`}
                    className="break-all text-primary underline underline-offset-4"
                  >
                    {developer.email}
                  </a>
                </p>

                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">
                    LinkedIn:
                  </span>{" "}
                  <a
                    href={developer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4"
                  >
                    View Developer Profile
                  </a>
                </p>
              </div>
            </section>
          </div>
        </article>

        {/* Footer */}

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 pb-4 text-sm text-muted-foreground">
          <div>
            <p>© 2026 ChronoPilot</p>

            <p className="mt-1 text-xs">
              Independent Developer Portfolio Project
            </p>

            <p className="mt-1 text-xs">
              Developed by {developer.name}
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/sign-in"
              className="hover:text-foreground"
            >
              Home
            </Link>

            <Link
              href="/terms"
              className="hover:text-foreground"
            >
              Terms of Service
            </Link>

            <a
              href={developer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              LinkedIn
            </a>

            <a href="#" className="hover:text-foreground">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}