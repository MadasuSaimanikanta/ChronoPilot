import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import {
  cancelMeeting,
  checkCalendarBusy,
  createMeeting,
  listUpcomingMeetings,
  rescheduleMeeting,
} from "./calendar.service.js";
import { createAgentMemory } from "../config/memory.js";

export function createCalendarTools(authUserId: string) {
  return {
    listUpcomingMeetings: createTool({
      id: "listUpcomingMeetings",
      description:
        "List Google Calendar events. Set todayOnly=true for today's agenda only.",
      inputSchema: z.object({
        maxResults: z.number().int().min(1).max(20).optional(),
        todayOnly: z
          .boolean()
          .optional()
          .describe("If true, only return events for today"),
      }),
      execute: async ({ maxResults, todayOnly }) => {
        return await listUpcomingMeetings({
          authUserId,
          maxResults,
          todayOnly,
        });
      },
    }),

    checkCalendarBusy: createTool({
      id: "checkCalendarBusy",
      description:
        "Check if the user is busy between two ISO datetimes using Google freebusy.",
      inputSchema: z.object({
        startIso: z.string().describe("Start time as ISO-8601 datetime"),
        endIso: z.string().describe("End time as ISO-8601 datetime"),
      }),
      execute: async ({ startIso, endIso }) => {
        return await checkCalendarBusy({
          authUserId,
          startIso,
          endIso,
        });
      },
    }),
    createMeeting: createTool({
      id: "createMeeting",
      description:
        "Create a Google Calendar event. Adds a Google Meet link by default. Emails invitees when attendeeEmails are set.",
      inputSchema: z.object({
        title: z.string().min(1),
        startIso: z.string().describe("Start time as ISO-8601 datetime"),
        endIso: z.string().describe("End time as ISO-8601 datetime"),
        attendeeEmails: z
          .array(z.string())
          .optional()
          .describe("Invite these emails; Google sends calendar invites"),
        description: z.string().optional(),
        addGoogleMeet: z
          .boolean()
          .optional()
          .describe("Default true. Set false to skip Google Meet link"),
      }),
      execute: async (input) => {
        return await createMeeting({
          authUserId,
          ...input,
        });
      },
    }),

    rescheduleMeeting: createTool({
      id: "rescheduleMeeting",
      description:
        "Move an existing event to a new start/end time and email invitees.",
      inputSchema: z.object({
        eventId: z.string().min(1),
        startIso: z.string().describe("Start time as ISO-8601 datetime"),
        endIso: z.string().describe("End time as ISO-8601 datetime"),
      }),

      execute: async (input) => {
        return await rescheduleMeeting({ authUserId, ...input });
      },
    }),

    cancelMeeting: createTool({
      id: "cancelMeeting",
      description:
        "Cancel a Google Calendar event by id and email attendees about the cancellation.",
      inputSchema: z.object({
        eventId: z.string().min(1),
      }),
      execute: async (input) => {
        return await cancelMeeting({
          authUserId,
          ...input,
        });
      },
    }),
  };
}

type TitleToolInput = {
  authUserId: string;
  threadId: string;
  memory: ReturnType<typeof createAgentMemory>;
  onTitleUpdated: (title: string) => void;
};

export function createTitleTool(input: TitleToolInput) {
  return createTool({
    id: "setConversationTitle",

    description:
      "Generate and save a concise 3-5 word title describing the user's conversation. Call this only once when starting an untitled conversation.",

    inputSchema: z.object({
      title: z
        .string()
        .trim()
        .min(1)
        .max(80)
        .describe("A short and descriptive conversation title"),
    }),

    execute: async ({ title }) => {
      const thread = await input.memory.getThreadById({
        threadId: input.threadId,
        resourceId: input.authUserId,
      });

      if (!thread || thread.resourceId !== input.authUserId) {
        return {
          success: false,
          message: "Thread not found",
        };
      }

      if (thread.title?.trim()) {
        return {
          success: true,
          title: thread.title,
        };
      }

      await input.memory.updateThread({
        id: thread.id,
        title,
        metadata: thread.metadata ?? {},
      });

      //checking wheather the title creation tool is working
      // console.log("[Title generated]", {
      //   threadId: input.threadId,
      //   title,
      // });

      input.onTitleUpdated(title);

      return {
        success: true,
        title,
      };
    },
  });
}