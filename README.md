# ChronoPilot — Agentic AI Calendar Assistant

> Your time. Intelligently managed.

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Mastra](https://img.shields.io/badge/AI-Mastra-555555) ![Groq](https://img.shields.io/badge/Inference-Groq-F55036) ![AWS](https://img.shields.io/badge/Deployment-AWS_EC2-FF9900)

**[Live Application](https://chronopilot.duckdns.org)**

ChronoPilot is a full-stack, agentic AI-powered calendar assistant that simplifies scheduling and calendar management through natural language conversations.

It enables users to schedule meetings, check availability, identify scheduling conflicts, reschedule appointments, cancel events, and generate Google Meet links through seamless Google Calendar integration.

Unlike traditional chatbots, ChronoPilot can perform real calendar operations using AI-powered tool execution while maintaining conversation history and persistent scheduling preferences.

Developed by **Saimanikanta Madasu** as an independent, non-commercial developer portfolio project.

---

## Live Demo

ChronoPilot is deployed on AWS EC2 and accessible over HTTPS.

**[Launch ChronoPilot](https://chronopilot.duckdns.org/sign-in)**

Google OAuth branding is verified and published. Sensitive-scope verification was submitted on December 3, 2026 and is currently under review. Users may encounter an unverified-app warning and OAuth user limits until approval.

## Application Screenshots

### Sign-in Page

ChronoPilot's landing page introduces its AI-powered
calendar management features and authentication interface.

![ChronoPilot Sign-in](screenshots/1.sign-in-1.png)

### Authentication Options

Users can sign in using email-based authentication
or Google social sign-in through Descope.

![Authentication Options](screenshots/2.sign-in-2.png)

### Dashboard

The dashboard provides Google Calendar connection
management, conversation history, suggested prompts,
and a conversational AI interface.

![Dashboard](screenshots/3.HomePage.png)

### AI-Powered Meeting Scheduling

The assistant collects the required meeting details,
including date, time, duration, attendees, and
Google Meet preferences.

![Meeting Details](screenshots/4.meeting%20scheduling-1.png)

The assistant processes the scheduling request and
returns a meeting confirmation with the scheduled time,
agenda, and Google Meet option.

![Meeting Confirmation](screenshots/5.meeting%20scheduling-2.png)

### Upcoming Meetings

Users can retrieve upcoming Google Calendar events
through natural language requests in a new conversation.

![Upcoming Meetings](screenshots/6.NewChat.png)

### Conversation Management

Users can manage their conversation history and
delete individual conversations from the sidebar.

![Delete Conversation](screenshots/7.DeleteChat.png)

### Account Deletion

Users can request permanent account deletion, including
conversation history, saved preferences, and the
associated calendar connection.

![Account Deletion](screenshots/8.Account%20Deletion.png)

---

## Features

### Agentic AI Assistant

- Natural language scheduling and calendar management
- AI-powered reasoning and tool execution
- Real-time streamed AI responses
- Context-aware conversations
- Automatic conversation title generation
- Scheduling conflict detection
- Intelligent meeting recommendations

### Google Calendar Integration

- View upcoming meetings and calendar events
- Schedule new meetings
- Reschedule existing meetings
- Cancel calendar events
- Check calendar availability
- Generate Google Meet links
- Invite meeting attendees
- Google Calendar-managed email notifications

### Persistent AI Memory

- Persistent conversation history
- Context retention across conversations
- Personalized scheduling preferences
- Preferred meeting duration
- Preferred working hours
- Timezone preferences
- Frequently invited attendees

### Authentication and Authorization

- Descope-powered authentication
- Google social sign-in
- Session-based API authentication
- Google Calendar OAuth integration
- Secure server-side token management
- Account-specific data access controls

### Privacy and Account Management

- Individual conversation deletion
- Permanent account deletion
- Persistent memory cleanup
- Google Calendar token removal
- Google Calendar authorization revocation
- Dedicated Privacy Policy
- Dedicated Terms of Service
- Groq Zero Data Retention configuration

### User Experience

- Modern and responsive interface
- Light, dark, and system appearance modes
- Collapsible conversation sidebar
- Mobile-friendly dashboard
- Markdown-rendered AI responses
- Real-time operation progress indicators
- Conversation management
- Confirmation dialogs
- User-friendly error handling

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| AI Framework | Mastra |
| AI Provider | Groq |
| AI Model | OpenAI GPT-OSS 120B |
| Database | PostgreSQL |
| AI Memory | LibSQL, Mastra Memory |
| Authentication | Descope |
| Authorization | OAuth 2.0 |
| Calendar Integration | Google Calendar API |
| Video Conferencing | Google Meet |
| Validation | Zod |
| Communication | REST APIs, Server-Sent Events |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |
| Cloud Hosting | AWS EC2, Ubuntu |
| Reverse Proxy | Nginx |
| Process Management | PM2 |
| DNS | DuckDNS |
| HTTPS | Let's Encrypt, Certbot |

---

## System Architecture

ChronoPilot follows a modular, layered architecture that separates the frontend, backend, authentication, AI orchestration, database operations, and external service integrations.

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]

    F <-->|Authentication| D[Descope]
    F -->|Authenticated REST Requests| B[Express Backend]
    B -->|Session Validation| D

    B --> R[API Routes]
    R --> S[Service Layer]

    S --> A[Mastra AI Agent]
    S --> P[Repository Layer]
    P --> PG[(PostgreSQL)]

    A <-->|AI Inference| G[Groq]
    A <-->|Conversation and Working Memory| M[(LibSQL)]
    A --> T[Calendar Tools]

    T -->|Token Retrieval| D
    T --> C[Google Calendar API]
    C --> GM[Google Meet]

    A -->|Streamed Events| B
    B -->|Server-Sent Events| F
```

---

## Production Deployment Architecture

The frontend and backend run on a single AWS EC2 instance. Nginx terminates HTTPS and routes application and API traffic to the corresponding local services. PostgreSQL runs in Docker, while LibSQL stores AI memory on the server filesystem.

```mermaid
flowchart TD
    U[User Browser] -->|HTTPS| N[Nginx Reverse Proxy]
    DNS[DuckDNS] -. DNS resolution .-> N
    TLS[Let's Encrypt / Certbot] -. TLS certificate .-> N
    subgraph EC2[AWS EC2 - Ubuntu]
        N -->|Application requests| F[Next.js - PM2]
        N -->|API requests and SSE| B[Express - PM2]
        B --> PG[(PostgreSQL - Docker)]
        B --> M[(LibSQL Memory)]
    end
    F <-->|Authentication| D[Descope]
    B <-->|Session validation and OAuth tokens| D
    B <-->|AI inference| G[Groq]
    B <-->|Calendar operations| C[Google Calendar API]
```

Nginx proxies API requests and supports streamed AI responses with response buffering disabled for the API route. Application processes are managed using PM2.

---

## Agentic AI Workflow

ChronoPilot uses Mastra to orchestrate AI reasoning, persistent memory, and calendar tool execution.

```mermaid
flowchart TD
    A[User Scheduling Request] --> B[Authenticate Request]
    B --> C[Load Conversation Context]
    C --> D[Load Scheduling Preferences]
    D --> E[AI Agent Reasoning]
    E --> F{Calendar Operation Required?}

    F -->|No| G[Generate Response]
    F -->|Yes| H[Select Calendar Tool]

    H --> I[Retrieve OAuth Access Token]
    I --> J[Execute Google Calendar Operation]
    J --> K[Return Tool Result]
    K --> E

    G --> L[Persist Conversation]
    L --> M[Stream Response to User]
```

The agent interprets user requests, determines the required operation, invokes the appropriate calendar tools, and generates a contextual response.

Calendar mutations are performed through dedicated backend services rather than directly from the frontend.

---

## Calendar Tools

The AI assistant has access to dedicated tools for interacting with Google Calendar.

| Tool | Responsibility |
|---|---|
| List Upcoming Meetings | Retrieve calendar events |
| Create Meeting | Schedule events and generate meeting links |
| Reschedule Meeting | Modify existing meeting times |
| Cancel Meeting | Delete calendar events |
| Check Calendar Busy | Retrieve availability and identify conflicts |

The agent uses scheduling instructions to check availability, identify conflicts, clarify missing information, and request attendee confirmation where appropriate.

AI-generated actions should always be verified for important appointments.

---

## Example Conversations

Users can interact with ChronoPilot using natural language.

### View Calendar Events

> What's on my calendar today?

> Show my upcoming meetings.

### Schedule Meetings

> Schedule a project discussion tomorrow at 10 AM for 30 minutes.

> Create a meeting with my team next Monday.

### Check Availability

> Am I free tomorrow between 2 PM and 4 PM?

> Find an available 30-minute slot this afternoon.

### Reschedule Meetings

> Move my project discussion to 11 AM.

### Cancel Meetings

> Cancel my meeting scheduled for tomorrow morning.

### Personalize Scheduling Preferences

> Remember that my preferred meeting duration is 25 minutes.

> My preferred working hours are from 9 AM to 4 PM.

---

## Authentication and Google Calendar Authorization

ChronoPilot separates application authentication from Google Calendar authorization.

### Application Authentication

Descope manages:

- User authentication
- Google social sign-in
- Session management
- User identity
- Authentication token validation

The frontend sends authenticated requests to the backend using session tokens.

Protected backend routes validate the session before processing user-specific operations.

### Google Calendar Authorization

Google Calendar access is granted separately through OAuth 2.0.

Descope manages the outbound OAuth connection and associated authorization tokens.

The backend retrieves the required access token when performing calendar operations.

### Google Calendar OAuth Scopes

ChronoPilot requests the following scopes:

```text
https://www.googleapis.com/auth/calendar.events
https://www.googleapis.com/auth/calendar.freebusy
```

These permissions support calendar event management and availability checking.

Google OAuth branding is verified and published. Sensitive-scope verification remains pending following submission on December 3, 2026.

---

## Persistent AI Memory

ChronoPilot uses Mastra Memory with LibSQL to maintain conversational context and personalized scheduling preferences.

### Conversation Memory

Stores:

- User messages
- Assistant responses
- Conversation titles
- Conversation history

### Working Memory

Stores persistent scheduling preferences, including:

- Timezone
- Default meeting duration
- Preferred working hours
- Usual invitees
- Additional scheduling preferences

Working memory allows the assistant to recall preferences across separate conversations.

---

## Database Architecture

ChronoPilot uses two complementary storage systems.

### PostgreSQL

PostgreSQL stores application-level information.

| Table | Purpose |
|---|---|
| users | Application user identities and account information |
| connections | Google Calendar connection status |

The backend uses a repository layer to separate SQL operations from business logic.

### LibSQL

LibSQL provides persistent storage for Mastra's AI memory.

It stores conversation threads, messages, and resource-level working memory.

This separation allows application data and AI conversational memory to be managed independently.

---

## Security and Privacy

ChronoPilot incorporates several security and privacy measures:

- Authenticated backend API routes
- Server-side session validation
- Account-specific conversation access
- Environment-based credential management
- Parameterized PostgreSQL queries
- Server-side OAuth token retrieval
- Request validation using Zod
- Restricted frontend-to-backend CORS configuration
- Account deletion coordination
- Persistent conversation and memory deletion
- Dependency vulnerability auditing
- Groq Zero Data Retention configuration
- HTTPS for the deployed application
- Public [Privacy Policy](https://chronopilot.duckdns.org/privacy) and [Terms of Service](https://chronopilot.duckdns.org/terms)

Sensitive credentials, local databases, conversation history, and generated build files are excluded from version control.

These measures are intended to improve application security but do not constitute a formal security certification.

---

## Account Deletion

ChronoPilot provides a dedicated account deletion feature.

The deletion workflow includes:

1. Checking for active account operations.
2. Attempting to revoke Google Calendar authorization.
3. Removing stored calendar authorization tokens.
4. Deleting conversation threads and messages.
5. Deleting persistent scheduling preferences.
6. Removing PostgreSQL account and connection records.
7. Deleting the associated Descope user identity.
8. Ending the frontend authentication session.

Google Calendar authorization revocation is performed on a best-effort basis.

Existing Google Calendar events and the user's Google account are not deleted.

---

## Project Structure

```text
ChronoPilot/
│
├── backend/
│   ├── scripts/
│   │   └── migrate.ts
│   ├── sql/
│   │   ├── 001_users.sql
│   │   └── 002_connections.sql
│   ├── src/
│   │   ├── config/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── index.ts
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── dashboard/
│   │   │   ├── sign-in/
│   │   │   ├── privacy/
│   │   │   └── terms/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── ui/
│   │   └── lib/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── screenshots/
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Docker and Docker Compose
- Descope account
- Google Cloud project
- Groq API key

### 1. Start PostgreSQL

From the project root:

```bash
docker compose up -d
```

### 2. Configure the Backend

```bash
cd backend
npm ci
```

Create a `.env` file using `.env.example` as a reference.

Configure the following environment variables:

```dotenv
PORT=4000
APP_URL=http://localhost:3000

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5442/agentic_calendar_app_db

DESCOPE_PROJECT_ID=
DESCOPE_MANAGEMENT_KEY=
DESCOPE_CALENDAR_CONNECTION_ID=google-calendar

GROQ_API_KEY=
AI_MODEL=openai/gpt-oss-120b
```

The database credentials must match the PostgreSQL configuration.

### 3. Run Database Migrations

```bash
npm run migrate
```

### 4. Start the Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:4000
```

Health check:

```text
http://localhost:4000/health
```

### 5. Configure the Frontend

Open another terminal from the project root:

```bash
cd frontend
npm ci
```

Create a `.env` file using the frontend `.env.example` file.

Configure the Descope project identifier and backend API URL.

### 6. Start the Frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## External Service Configuration

### Descope

- Create a Descope project.
- Configure the sign-up-or-in authentication flow.
- Enable Google social sign-in.
- Configure a management key with the required permissions.
- Create a Google Calendar outbound OAuth application.
- Configure the required environment variables.

### Google Cloud

- Create a Google Cloud project.
- Enable the Google Calendar API.
- Configure Google Auth Platform.
- Create OAuth 2.0 client credentials.
- Configure the Descope outbound OAuth callback URL.
- Configure the required Google Calendar scopes.
- Add test users while the OAuth application is in Testing mode.
- Complete applicable publishing and verification requirements before public use.

### Groq

- Create a Groq account.
- Generate an API key.
- Configure the supported AI model.
- Enable Zero Data Retention for supported inference requests.
- Add the API key to the backend environment configuration.

---

## Production Build

### Backend

```bash
cd backend
npm ci
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm ci
npm run build
npm start
```

Production deployment requires appropriate environment variables, database configuration, HTTPS, OAuth redirect URLs, and authentication settings.

---

## Technical Contributions and Enhancements

The development of ChronoPilot includes the following enhancements:

- ChronoPilot branding and visual identity
- Redesigned authentication and dashboard interfaces
- Responsive and collapsible conversation sidebar
- Light, dark, and system theme support
- Groq AI inference integration
- Persistent scheduling preference improvements
- Improved scheduling and conflict-detection instructions
- Conversation context improvements
- Conversation deletion functionality
- Complete account deletion workflow
- Google Calendar authorization revocation
- OAuth token cleanup
- PostgreSQL account data cleanup
- Mastra conversation and working memory cleanup
- Account deletion concurrency coordination
- Enhanced session validation
- Improved AI error handling
- Dependency vulnerability remediation
- Privacy Policy and Terms of Service
- Environment configuration documentation
- AWS EC2 deployment with Nginx, PM2 and Docker
- Public HTTPS configuration with DuckDNS and Let's Encrypt
- Google OAuth branding verification and sensitive-scope verification submission

---

## Project Limitations

ChronoPilot is an independently maintained, non-commercial portfolio project.

- AI-generated responses and actions may occasionally be inaccurate.
- External API quotas and rate limits may affect availability.
- Google Calendar access depends on valid OAuth authorization.
- Email notification delivery is managed by Google Calendar.
- Continuous uptime and dedicated technical support are not guaranteed.
- Pending Google OAuth verification may result in an unverified-app warning and user limits.
- Hosting availability depends on available cloud resources and funding.
- Important calendar changes should be independently verified.

---

## Project Status

ChronoPilot is deployed and publicly accessible at [chronopilot.duckdns.org](https://chronopilot.duckdns.org/sign-in).

| Milestone | Status |
|---|---|
| Application deployment | Live |
| HTTPS configuration | Configured |
| Google OAuth branding | Verified and published |
| Google OAuth sensitive-scope verification | Submitted; under review |
| Ongoing maintenance | Active |

The application is intended to demonstrate practical full-stack engineering, agentic AI integration, authentication, database management, and real-world API integration.

---

## Developer

### Saimanikanta Madasu

Independent Developer

ChronoPilot was developed as a portfolio project to demonstrate technical skills in:

- Full-Stack Web Development
- JavaScript and TypeScript
- Backend API Development
- Agentic AI Applications
- Authentication and Authorization
- Database Management
- Third-Party API Integration
- Application Security
- Cloud Deployment

**LinkedIn:** [Saimanikanta Madasu](https://www.linkedin.com/in/saimanikanta-madasu/)

**Email:** [madasusaimanikanta01@gmail.com](mailto:madasusaimanikanta01@gmail.com)

---

## Acknowledgments

Special thanks to [Sangam Mukherjee](https://www.youtube.com/@sangammukherjee) for providing the foundational project and educational resources.

---

## Disclaimer

ChronoPilot is an independent, non-commercial developer portfolio project intended for educational purposes, technical demonstrations, professional development, job applications, resume presentation, and LinkedIn showcases.

ChronoPilot is not affiliated with, endorsed by, or sponsored by Google, Descope, Groq, or Mastra.

---

<p align="center">
  <strong>ChronoPilot</strong><br/>
  Your time. Intelligently managed.<br/><br/>
  Developed by Saimanikanta Madasu
</p>
