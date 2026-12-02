import { CALENDAR_CONNECTION_ID, descopeClient } from "../config/descope.js";

export async function getCalendarAccessToken(authUserId: string) {
  if (!CALENDAR_CONNECTION_ID || !process.env.DESCOPE_MANAGEMENT_KEY) {
    throw new Error("connection is not configured");
  }

  const response =
    await descopeClient.management.outboundApplication.fetchToken(
      CALENDAR_CONNECTION_ID,
      authUserId,
    );

  const accessToken =
    response.ok && response.data
      ? (response.data as { accessToken?: string }).accessToken
      : undefined;

  if (!accessToken) {
    throw new Error(
      "Calender access token is not present, please check or reconnect",
    );
  }

  return accessToken;
}

export async function revokeCalendarAccess(
  authUserId: string,
): Promise<void> {
  if (!CALENDAR_CONNECTION_ID) {
    throw new Error("Calendar connection is not configured");
  }

  const response =
    await descopeClient.management.outboundApplication.fetchToken(
      CALENDAR_CONNECTION_ID,
      authUserId,
      undefined,
      {
        withRefreshToken: true,
        forceRefresh: false,
      },
    );

  if (!response.ok || !response.data) {
    throw new Error("Failed to retrieve calendar tokens for revocation");
  }

  const token =
    response.data.refreshToken || response.data.accessToken;

  if (!token) {
    throw new Error("No calendar token available for revocation");
  }

  const revokeResponse = await fetch(
    "https://oauth2.googleapis.com/revoke",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ token }),
    },
  );

  if (!revokeResponse.ok) {
    throw new Error("Failed to revoke Google Calendar access");
  }
}

export async function deleteCalendarTokens(
  authUserId: string,
): Promise<void> {
  if (!CALENDAR_CONNECTION_ID) {
    throw new Error("Calendar connection is not configured");
  }

  const response =
    await descopeClient.management.outboundApplication.deleteUserTokens(
      CALENDAR_CONNECTION_ID,
      authUserId,
    );

  if (!response.ok) {
    throw new Error("Failed to delete stored calendar tokens");
  }
}

export async function hasCalendarTokens(
  authUserId: string,
): Promise<boolean> {
  if (!CALENDAR_CONNECTION_ID) {
    throw new Error("Calendar connection is not configured");
  }

  const response =
    await descopeClient.management.outboundApplication
      .listAppsWithUserToken(authUserId);

  if (!response.ok || !response.data) {
    console.error("Calendar token lookup failed:", {
      status: response.code,
      ok: response.ok,
      errorCode: response.error?.errorCode,
      errorDescription: response.error?.errorDescription,
      hasData: response.data !== undefined,
    });

    throw new Error("Failed to check stored calendar tokens");
  }

  return response.data.includes(CALENDAR_CONNECTION_ID);
}