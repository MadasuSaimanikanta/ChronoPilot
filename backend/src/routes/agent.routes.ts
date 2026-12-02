import { Router } from "express";
import { z } from "zod";
import { requireSession } from "../middleware/requireSession.js";
import {
  getThreadMessages,
  listUserThreads,
  streamAgentReply,
  deleteUserThread,
} from "../services/agent.service.js";
import { getAgentErrorMessage } from "../utils/agent-error.js";
import {
  beginUserRequest,
  endUserRequest,
} from "../services/account-lock.service.js";

export const agentRoutes = Router();

const chatSchema = z.object({
  message: z.string().trim().min(1).max(5000),
  threadId: z.uuid(),
});

const threadIdSchema = z.uuid();

agentRoutes.use(requireSession);

agentRoutes.get("/threads", async (req, res) => {
  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    const threads = await listUserThreads(authUserId);
    res.json({ threads });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "failed to list threads";
    res.status(500).json({ error: message });
  } finally {
    endUserRequest(authUserId);
  }
});

agentRoutes.get("/threads/:threadId", async (req, res) => {
  const parsed = threadIdSchema.safeParse(req.params.threadId);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid threadId" });
    return;
  }

  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    const messages = await getThreadMessages(authUserId, parsed.data);
    res.json({ threadId: parsed.data, messages });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "failed to list threads";
    res.status(500).json({ error: message });
  } finally {
    endUserRequest(authUserId);
  }
});

agentRoutes.delete("/threads/:threadId", async (req, res) => {
  const parsed = threadIdSchema.safeParse(req.params.threadId);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid threadId" });
    return;
  }

  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    await deleteUserThread(authUserId, parsed.data);
    res.status(200).json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === "Thread not found") {
      res.status(404).json({ error: "Thread not found" });
      return;
    }

    console.error("Failed to delete thread:", error);
    res.status(500).json({ error: "Failed to delete thread" });
  } finally {
    endUserRequest(authUserId);
  }
});

agentRoutes.post("/chat", async (req, res) => {
  const parsed = chatSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid chat body" });
    return;
  }

  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  const write = (event: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(event)}\n\n`);
  };

  try {
    res.status(200);
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    await streamAgentReply({
      userId: req.sessionAuth!.userId,
      authUserId,
      threadId: parsed.data.threadId,
      message: parsed.data.message,
      onEvent: write,
    });
  } catch (error) {
    const message = getAgentErrorMessage(error);

    console.error("Agent execution failed:", message);

    if (res.headersSent) {
      write({
        type: "error",
        message,
      });
    } else {
      res.status(500).json({ error: message });
    }
  } finally {
    endUserRequest(authUserId);
    res.end();
  }
});