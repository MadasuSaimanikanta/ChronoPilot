import type { Metadata } from "next";
import Link from "next/link";
import ChronoPilotLogo from "@/components/chronopilot-logo";

export const metadata: Metadata = {
  title: "Terms of Service | ChronoPilot",
  description:
    "Learn about the terms, responsibilities, and limitations of using ChronoPilot.",
};

const developer = {
  name: "Saimanikanta Madasu",
  email: "madasusaimanikanta01@gmail.com",
  linkedin: "https://www.linkedin.com/in/saimanikanta-madasu/",
};

const sections = [
  {
    title: "1. About ChronoPilot",
    content: `ChronoPilot is an independent, non-commercial developer portfolio project created by Saimanikanta Madasu for educational purposes, technical skill demonstration, professional development, career opportunities, job applications, resume presentation, and LinkedIn showcases.

    The application demonstrates agentic artificial intelligence, Google Calendar integration, authentication, persistent memory, and modern full-stack web development.

    ChronoPilot is not operated as a commercial enterprise or enterprise-grade scheduling service.

    ChronoPilot is not affiliated with, endorsed by, or sponsored by Google, Descope, Groq, or Mastra.`,
  },
  {
    title: "2. Acceptance of Terms",
    content: `These Terms of Service govern your access to and use of ChronoPilot.

    By creating an account or using the application after being presented with these Terms, you agree to comply with them and acknowledge the Privacy Policy.

    If you do not agree with these Terms, you should discontinue using the application.

    Your use of integrated third-party services may also be subject to their respective terms and policies.`,
  },
  {
    title: "3. Eligibility",
    content: `You must be at least 18 years old and legally capable of agreeing to these Terms to use ChronoPilot.

    You must have the necessary authority to connect and manage any Google account or calendar used with the application.

    You must not connect another person's account without appropriate authorization.`,
  },
  {
    title: "4. Description of Service",
    content: `ChronoPilot is an AI-powered calendar assistant designed to help users manage their schedules through natural language conversations.

    Supported functionality includes:

    • Retrieving upcoming Google Calendar events.
    • Creating and scheduling meetings.
    • Rescheduling existing calendar events.
    • Cancelling calendar events.
    • Checking calendar availability and scheduling conflicts.
    • Generating Google Meet links for supported events.
    • Managing conversation history.
    • Remembering scheduling preferences across conversations.

    Available features may change as the project evolves.`,
  },
  {
    title: "5. User Accounts and Account Security",
    content: `ChronoPilot uses Descope to provide authentication and account management.

    You are responsible for maintaining the security of your Google account, authentication credentials, devices, and active sessions.

    You must not share authentication tokens, attempt to access another user's account, or impersonate another person.

    If you suspect unauthorized access to your account, you should revoke relevant permissions, secure your Google account, and contact the developer when appropriate.`,
  },
  {
    title: "6. Google Calendar Authorization",
    content: `Connecting Google Calendar is voluntary.

    By granting Google Calendar permissions, you authorize ChronoPilot to access and perform supported calendar operations in accordance with your requests and the permissions you have granted.

    These operations may include retrieving events, creating meetings, modifying existing events, cancelling meetings, and checking availability.

    Google Calendar authorization is separate from Google sign-in authorization.

    You may revoke Google Calendar access at any time through your Google Account settings.

    Revoking access does not automatically delete your ChronoPilot account or previously stored conversations and preferences.`,
  },
  {
    title: "7. Artificial Intelligence and Its Limitations",
    content: `ChronoPilot uses artificial intelligence through Groq to interpret natural language requests, determine appropriate scheduling actions, and generate responses.

    Artificial intelligence systems may misunderstand instructions, produce inaccurate information, interpret dates or timezones incorrectly, or perform unintended operations.

    Although ChronoPilot includes scheduling instructions, availability checks, and confirmation mechanisms, these safeguards do not guarantee that every AI-generated response or action will be correct.

    You should not treat AI-generated information as guaranteed, authoritative, or error-free.

    ChronoPilot should not be relied upon as the sole scheduling system for critical, emergency, medical, legal, financial, or other high-risk appointments.`,
  },
  {
    title: "8. User Responsibilities",
    content: `You are responsible for providing accurate and sufficiently clear scheduling instructions.

    You should review important meeting details, including event titles, dates, times, timezones, durations, attendees, descriptions, and meeting links.

    You should independently verify important calendar changes in Google Calendar.

    You are responsible for ensuring that you have appropriate authorization to share attendee information or invite other individuals to meetings.

    You should avoid submitting passwords, financial credentials, highly confidential information, or sensitive personal information that is unnecessary for scheduling functionality.

    You should maintain independent records of important appointments where appropriate.`,
  },
  {
    title: "9. Real Calendar Operations",
    content: `ChronoPilot is an agentic AI application, not merely a conversational chatbot.

    When Google Calendar is connected, supported AI tool operations can make actual changes to your Google Calendar.

    These changes may include creating events, updating meeting details, changing meeting times, adding attendees, generating meeting links, and cancelling existing events.

    Some operations may affect other individuals who are invited to or participate in your meetings.

    ChronoPilot may request clarification or confirmation when necessary. However, not every operation requires a separate confirmation, and AI-based safeguards may occasionally fail.

    Users should review their calendar after important operations.

    If an operation fails or an AI response is interrupted, a calendar change may already have occurred. You should check Google Calendar before repeating the same request to avoid unintended duplicate operations.`,
  },
  {
    title: "10. Meeting Invitations and Email Notifications",
    content: `When supported calendar operations involve attendees, ChronoPilot may request Google Calendar to send invitation, rescheduling, or cancellation notifications.

    These notifications are handled by Google Calendar and are subject to Google's functionality, delivery systems, and recipient settings.

    ChronoPilot does not operate a separate email delivery service for meeting notifications.

    The organizer may not receive a separate confirmation email from ChronoPilot.

    ChronoPilot cannot guarantee that email notifications will be delivered, received, opened, or acted upon by attendees.`,
  },
  {
    title: "11. Acceptable Use",
    content: `You agree to use ChronoPilot responsibly and in accordance with applicable laws.

    You must not use the application to:

    • Conduct illegal, fraudulent, or unauthorized activities.
    • Send spam, abusive invitations, or unsolicited mass communications.
    • Harass, threaten, or impersonate other individuals.
    • Access accounts, calendars, or information without authorization.
    • Attempt to bypass authentication or security controls.
    • Extract credentials, API keys, or authorization tokens.
    • Exploit vulnerabilities or intentionally disrupt the application.
    • Abuse AI services, API quotas, or hosting resources.
    • Introduce malicious software or harmful content.
    • Violate the privacy or intellectual property rights of others.
    • Violate applicable third-party service terms.

    The developer may restrict or suspend access where necessary to prevent abuse, protect users, or maintain application security.`,
  },
  {
    title: "12. Third-Party Services",
    content: `ChronoPilot relies on external services and infrastructure to provide its functionality.

    Descope provides authentication, identity management, session management, and OAuth token management.

    Google provides Google sign-in, Google Calendar operations, availability information, and Google Meet functionality.

    Groq provides artificial intelligence inference and response generation.

    Hosting infrastructure provides the computing and storage resources necessary to operate the application.

    These services are independently operated and may change their features, pricing, quotas, policies, or availability.

    ChronoPilot does not control the operation or availability of these third-party services.

    Your use of these integrations may be subject to their respective terms and privacy policies.`,
  },
  {
    title: "13. Free Service and Availability",
    content: `ChronoPilot is currently provided free of charge as a non-commercial developer portfolio project.

    There are no subscription fees, paid plans, or payment requirements imposed by ChronoPilot.

    The application does not intentionally display advertisements.

    ChronoPilot may rely on free-tier infrastructure, limited computing resources, third-party API quotas, and AI inference rate limits.

    Consequently, continuous availability, unlimited usage, response times, uninterrupted access, and permanent operation are not guaranteed.

    Users may experience temporary downtime, rate limits, service interruptions, maintenance periods, or unavailable features.

    Dedicated technical support and guaranteed response times are not provided.`,
  },
  {
    title: "14. Privacy and Data Protection",
    content: `The collection, processing, storage, sharing, retention, and deletion of personal information are described in the ChronoPilot Privacy Policy.

    ChronoPilot stores account information, conversation history, calendar connection records, and scheduling preferences to provide its functionality.

    Relevant information may be processed by third-party services when necessary to fulfill user requests.

    Users can delete individual conversations, revoke Google Calendar authorization, or delete their ChronoPilot account.

    Personal information and Google Calendar data are not sold or used for advertising or generalized AI model training.

    Please review the Privacy Policy for detailed information about data handling and available privacy controls.`,
  },
  {
    title: "15. Account and Data Deletion",
    content: `You may request permanent deletion of your ChronoPilot account using the Delete Account option in the dashboard.

    Upon successful deletion, ChronoPilot removes stored account information, calendar connection records, conversation history, persistent scheduling preferences, stored calendar authorization tokens, and the associated ChronoPilot authentication identity.

    ChronoPilot also attempts to revoke its Google Calendar authorization.

    If revocation cannot be confirmed, you may need to remove the authorization manually through your Google Account settings.

    Google's separate sign-in authorization for Descope may remain until manually removed.

    Deleting your ChronoPilot account does not delete your Google account or existing Google Calendar events.

    Account deletion is permanent. Deleted conversations and preferences cannot be restored through ChronoPilot.

    Limited third-party or operational records may remain as described in the Privacy Policy.

    If account deletion fails, you may retry or contact the developer for assistance.`,
  },
  {
    title: "16. Intellectual Property and User Content",
    content: `Users retain any ownership rights they hold in their personal information, calendar content, and messages submitted to ChronoPilot.

    By submitting information to the application, you authorize its processing only as necessary to provide the requested functionality and operate the service in accordance with the Privacy Policy.

    ChronoPilot's source code, original contributions, design, and other project materials are subject to their applicable intellectual property rights and software licenses.

    Third-party libraries, frameworks, services, and other incorporated components remain subject to their respective licenses and ownership rights.

    Nothing in these Terms overrides permissions granted by an applicable open-source license.

    The names and trademarks of Google, Descope, Groq, Mastra, and other third-party providers belong to their respective owners.`,
  },
  {
    title: "17. Portfolio, Resume, and Professional Demonstrations",
    content: `ChronoPilot was developed by Saimanikanta Madasu as an independent portfolio project to demonstrate software engineering, full-stack development, artificial intelligence integration, authentication, database management, and API integration skills.

    The project may be presented in job applications, resumes, technical interviews, GitHub repositories, LinkedIn posts, and professional portfolio demonstrations.

    These demonstrations are intended to showcase the application's architecture, features, technical implementation, and developer capabilities.

    Private user conversations, personal information, and calendar events will not be used in public portfolio demonstrations without appropriate permission.

    Demonstrations should use developer-owned test accounts, synthetic information, or appropriately authorized data.`,
  },
  {
    title: "18. Service Modification, Suspension, and Discontinuation",
    content: `ChronoPilot is independently maintained and may change as the developer's professional circumstances, technical requirements, available resources, or third-party service policies evolve.

    The developer may modify, add, remove, suspend, or discontinue features or the application itself.

    Access may be restricted when necessary to address security concerns, prevent abuse, comply with applicable requirements, or manage infrastructure limitations.

    Permanent availability of the application is not guaranteed.

    Where reasonably practicable, users will be informed of significant service discontinuation and provided an opportunity to delete their stored account data.

    Any remaining personal information will be handled in accordance with the Privacy Policy and applicable legal obligations.`,
  },
  {
    title: "19. Disclaimer of Warranties",
    content: `To the extent permitted by applicable law, ChronoPilot is provided on an "as is" and "as available" basis.

    The application is an independently maintained portfolio project and is not represented as an enterprise-grade or professionally supported commercial service.

    No guarantee is made regarding uninterrupted availability, AI accuracy, scheduling accuracy, compatibility, security, fitness for a particular purpose, or error-free operation.

    The developer does not guarantee that every scheduling request will be completed successfully or that every calendar operation will produce the intended result.

    Nothing in these Terms excludes warranties, protections, or rights that cannot lawfully be excluded.`,
  },
  {
    title: "20. Limitation of Liability",
    content: `To the extent permitted by applicable law, the developer will not be liable for indirect, incidental, special, or consequential losses arising from the use of or inability to use ChronoPilot.

    Such losses may include missed meetings, scheduling conflicts, unintended calendar changes, incorrect AI-generated information, failed notifications, service interruptions, third-party outages, or loss of access to stored information.

    Users are encouraged to independently verify important scheduling decisions and maintain appropriate records of critical appointments.

    These limitations apply only to the extent permitted by applicable law.

    Nothing in these Terms excludes or restricts liability for fraud, wilful misconduct, or any other liability that cannot lawfully be excluded or restricted.

    Nothing in these Terms removes mandatory consumer protections, privacy rights, or other statutory rights available to users.`,
  },
  {
    title: "21. Governing Law and Dispute Resolution",
    content: `These Terms are governed by the applicable laws of India, subject to mandatory legal protections that may apply in your country or jurisdiction.

    If a concern or dispute arises regarding ChronoPilot, users are encouraged to contact the developer first to seek a reasonable resolution.

    Where a dispute cannot be resolved informally, it may be addressed through a competent court or other legally available dispute resolution mechanism.

    Nothing in these Terms prevents users from exercising mandatory legal rights or contacting an appropriate regulatory authority.`,
  },
  {
    title: "22. Changes to These Terms",
    content: `These Terms of Service may be updated when application features, infrastructure, integrations, service limitations, or applicable legal requirements change.

    The latest version will be published on this page with an updated revision date.

    Where required by applicable law, users will be notified of material changes or asked to provide renewed acceptance.

    If you do not agree with updated Terms, you may discontinue using ChronoPilot and delete your account.`,
  },
];

const usefulLinks = [
  {
    label: "Manage Google Account connections",
    href: "https://myaccount.google.com/connections",
  },
  {
    label: "Google Terms of Service",
    href: "https://policies.google.com/terms",
  },
  {
    label: "Google Privacy Policy",
    href: "https://policies.google.com/privacy",
  },
  {
    label: "Google API Services User Data Policy",
    href: "https://developers.google.com/terms/api-services-user-data-policy",
  },
  {
    label: "Descope Privacy Policy",
    href: "https://www.descope.com/privacy-policy",
  },
  {
    label: "Groq Privacy Policy",
    href: "https://groq.com/privacy-policy/",
  },
];

export default function TermsPage() {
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
            Terms of Service
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: December 3, 2026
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
              and LinkedIn showcases. The application is provided
              free of charge and is not intended to be an
              enterprise-grade commercial scheduling service.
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

          {/* Important AI notice */}

          <div className="mt-5 rounded-xl border bg-muted/30 p-4 sm:p-5">
            <p className="font-semibold">
              Important Notice About AI and Calendar Operations
            </p>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              ChronoPilot uses artificial intelligence to perform
              real Google Calendar operations. AI-generated
              responses and actions may occasionally be inaccurate
              or unintended. Always verify important meeting
              details and calendar changes. Do not rely exclusively
              on ChronoPilot for critical appointments.
            </p>
          </div>

          {/* Privacy Policy reference */}

          <p className="mt-6 text-sm leading-6 text-muted-foreground">
            These Terms should be read together with our{" "}
            <Link
              href="/privacy"
              className="font-medium text-primary underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            , which explains how your personal information and
            Google Calendar data are handled.
          </p>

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
                23. Useful Links
              </a>

              <a
                href="#contact"
                className="text-sm text-muted-foreground hover:text-foreground hover:underline"
              >
                24. Contact
              </a>
            </div>
          </nav>

          {/* Terms of Service sections */}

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
                    .map((paragraph, paragraphIndex) => {
                      const text = paragraph.trim();

                      if (text.startsWith("•")) {
                        return (
                          <ul
                            key={paragraphIndex}
                            className="list-disc space-y-2 pl-6 text-muted-foreground"
                          >
                            {text
                              .split("\n")
                              .map((item) => item.trim())
                              .filter(Boolean)
                              .map((item, itemIndex) => (
                                <li
                                  key={itemIndex}
                                  className="leading-7"
                                >
                                  {item.replace(/^•\s*/, "")}
                                </li>
                              ))}
                          </ul>
                        );
                      }

                      return (
                        <p
                          key={paragraphIndex}
                          className="break-words leading-7 text-muted-foreground"
                        >
                          {text}
                        </p>
                      );
                    })}
                </div>
              </section>
            ))}

            {/* Useful links */}

            <section
              id="useful-links"
              className="scroll-mt-8 border-b pb-8"
            >
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                23. Useful Links
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <Link
                  href="/privacy"
                  className="text-sm text-primary underline underline-offset-4"
                >
                  ChronoPilot Privacy Policy
                </Link>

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
                24. Contact
              </h2>

              <p className="leading-7 text-muted-foreground">
                For questions regarding these Terms, application
                functionality, privacy concerns, account deletion,
                security issues, technical feedback, or professional
                inquiries, contact the project developer.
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
              href="/privacy"
              className="hover:text-foreground"
            >
              Privacy Policy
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