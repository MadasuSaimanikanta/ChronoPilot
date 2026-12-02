import type { Request, Response, NextFunction } from "express";
import { descopeClient } from "../config/descope.js";
import { ensureUser } from "../repositories/user.repository.js";
import {
  beginUserRequest,
  endUserRequest,
} from "../services/account-lock.service.js";

export type AuthContext = {
  authUserId: string;
  email?: string;
  name?: string;
  userId: string;
  token: Record<string, unknown>;
};

declare global {
  namespace Express {
    interface Request {
      sessionAuth?: AuthContext;
    }
  }
}

export async function requireSession(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ")
    ? header.slice("Bearer ".length).trim()
    : null;

  if (!token) {
    res.status(401).json({ error: "Unauthorized", success: false });
    return;
  }

  let activeAuthUserId: string | undefined;

  try {
    const authInfo = await descopeClient.validateSession(token);

    if (!authInfo) {
      res.status(401).json({ error: "Unauthorized", success: false });
      return;
    }

    const claims = authInfo.token as Record<string, unknown>;
    const authUserId = String(claims.sub ?? "");

    if (!authUserId) {
      res.status(401).json({ error: "Unauthorized", success: false });
      return;
    }

    if (!beginUserRequest(authUserId)) {
      res.status(409).json({
        error: "Account deletion is in progress",
        success: false,
      });
      return;
    }

    activeAuthUserId = authUserId;

    const email =
      typeof claims.email === "string" ? claims.email : undefined;

    const descopeUser =
      await descopeClient.management.user.load(authUserId);

    if (!descopeUser.ok || !descopeUser.data) {
      res.status(401).json({
        error: "Account unavailable",
        success: false,
      });
      return;
    }

    const user = await ensureUser({ authUserId, email });

    req.sessionAuth = {
      authUserId,
      email,
      name: typeof claims.name === "string" ? claims.name : undefined,
      userId: user.id,
      token: claims,
    };
  } catch {
    res.status(401).json({ error: "session expired" });
    return;
  } finally {
    if (activeAuthUserId) {
      endUserRequest(activeAuthUserId);
    }
  }

  next();
}