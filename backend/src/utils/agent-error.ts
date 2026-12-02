export function getAgentErrorMessage(error: unknown): string {
  const details = error as {
    statusCode?: number;
    message?: string;
    code?: string;
  } | null;

  const statusCode = details?.statusCode;

  const message = (
    details?.message ?? String(error)
  ).toLowerCase();

  if (
    statusCode === 503 ||
    message.includes("high demand") ||
    message.includes("service unavailable")
  ) {
    return "The AI service is currently busy. Please try again shortly.";
  }

  if (
    statusCode === 429 ||
    message.includes("rate limit") ||
    message.includes("quota exceeded")
  ) {
    return "The AI service usage limit has been reached. Please try again later.";
  }

  if (statusCode === 401 || statusCode === 403) {
    return "Service authorization failed. Please check your connection or try again later.";
  }

  if (
    message.includes("fetch failed") ||
    message.includes("network error") ||
    details?.code === "ECONNREFUSED" ||
    details?.code === "ETIMEDOUT"
  ) {
    return "Unable to connect to the service. Please try again shortly.";
  }

  return "Something went wrong while processing your request. Please try again.";
}