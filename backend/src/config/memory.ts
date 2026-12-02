import { LibSQLStore } from "@mastra/libsql";
import { Memory } from "@mastra/memory";
import { resolve } from "node:path";
import { createClient } from "@libsql/client";

const dbPath = resolve(process.cwd(), "mastra.db");

export const memoryStore = new LibSQLStore({
  id: "meeting-assistant-memory",
  url: `file:${dbPath}`,
});

export function createAgentMemory() {
  return new Memory({
    storage: memoryStore,
    options: {
      generateTitle: false,
      lastMessages: 20,
      workingMemory: {
        enabled: true,
        scope: "resource",
        template: `# Meeting preferences
                - Timezone:
                - Default meeting length (minutes):
                - Preferred meeting hours:
                - Usual invitees:
                - Notes:
                `,
      },
    },
  });
}

export async function deleteUserMemory(
  authUserId: string
): Promise<void> {
  const client = createClient({
    url: `file:${dbPath}`,
  });

  try {
    await client.batch(
      [
        {
          sql: `
            DELETE FROM mastra_messages
            WHERE resourceId = ?
            OR thread_id IN (
              SELECT id FROM mastra_threads
              WHERE resourceId = ?
            )
          `,
          args: [authUserId, authUserId],
        },
        {
          sql: `
            DELETE FROM mastra_threads
            WHERE resourceId = ?
          `,
          args: [authUserId],
        },
        {
          sql: `
            DELETE FROM mastra_resources
            WHERE id = ?
          `,
          args: [authUserId],
        },
      ],
      "write"
    );
  } finally {
    client.close();
  }
}
