import { descopeClient } from "../config/descope.js";
import { deleteUserMemory } from "../config/memory.js";
import { deleteUser } from "../repositories/user.repository.js";
import {
  hasCalendarTokens,
  revokeCalendarAccess,
  deleteCalendarTokens,
} from "./token.service.js";
import {
  beginAccountDeletion,
  endAccountDeletion,
} from "./account-lock.service.js";

async function deleteDescopeUser(
  authUserId: string,
): Promise<void> {
  const response =
    await descopeClient.management.user.deleteByUserId(authUserId);

  if (!response.ok) {
    throw new Error("Failed to delete Descope account");
  }
}

export async function deleteAccount(
  authUserId: string,
): Promise<{ googleAccessRevoked: boolean }> {
  if (!beginAccountDeletion(authUserId)) {
    throw new Error("ACCOUNT_BUSY");
  }

  let googleAccessRevoked = true;

  try {
    if (await hasCalendarTokens(authUserId)) {
      try {
        await revokeCalendarAccess(authUserId);
      } catch {
        googleAccessRevoked = false;
      }

      await deleteCalendarTokens(authUserId);
    }

    await deleteUserMemory(authUserId);
    await deleteUser(authUserId);
    await deleteDescopeUser(authUserId);

    return { googleAccessRevoked };
  } finally {
    endAccountDeletion(authUserId);
  }
}