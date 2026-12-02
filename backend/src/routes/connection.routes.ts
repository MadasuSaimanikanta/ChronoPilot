import { Router } from "express";
import { requireSession } from "../middleware/requireSession.js";
import {
  createCalendarConnectUrl,
  getCalendarConnection,
  refreshCalendarConnection,
} from "../services/connection.service.js";
import {
  beginUserRequest,
  endUserRequest,
} from "../services/account-lock.service.js";

export const connectionRouter = Router();

connectionRouter.use(requireSession);

connectionRouter.get("/", async (req, res) => {
  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    const connection = await getCalendarConnection(
      req.sessionAuth!.userId,
    );

    res.json({ connection });
  } catch {
    res.status(500).json({ error: "could not load connections" });
  } finally {
    endUserRequest(authUserId);
  }
});

connectionRouter.post("/connect", async (req, res) => {
  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    const refreshToken =
      typeof req.body?.refreshToken === "string"
        ? req.body.refreshToken
        : "";

    if (!refreshToken) {
      res.status(400).json({ error: "Refresh token required" });
      return;
    }

    const redirectUrl =
      typeof req.body?.redirectUrl === "string"
        ? req.body.redirectUrl
        : `${process.env.APP_URL ?? "http://localhost:3000"}/dashboard`;

    const result = await createCalendarConnectUrl({
      userId: req.sessionAuth!.userId,
      refreshToken,
      redirectUrl,
    });

    res.json(result);
  } catch {
    res.status(500).json({ error: "could not start connection" });
  } finally {
    endUserRequest(authUserId);
  }
});

connectionRouter.post("/refresh-status", async (req, res) => {
  const authUserId = req.sessionAuth!.authUserId;

  if (!beginUserRequest(authUserId)) {
    res.status(409).json({
      error: "Account deletion is in progress",
    });
    return;
  }

  try {
    const connection = await refreshCalendarConnection({
      userId: req.sessionAuth!.userId,
      authUserId,
    });

    res.json({ connection });
  } catch {
    res.status(500).json({ error: "failed to refresh the status" });
  } finally {
    endUserRequest(authUserId);
  }
});