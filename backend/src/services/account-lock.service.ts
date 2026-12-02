const activeRequests = new Map<string, number>();
const deletingAccounts = new Set<string>();

export function isAccountDeleting(authUserId: string): boolean {
  return deletingAccounts.has(authUserId);
}

export function beginUserRequest(authUserId: string): boolean {
  if (isAccountDeleting(authUserId)) {
    return false;
  }

  const count = activeRequests.get(authUserId) ?? 0;
  activeRequests.set(authUserId, count + 1);

  return true;
}

export function endUserRequest(authUserId: string): void {
  const count = activeRequests.get(authUserId) ?? 0;

  if (count <= 1) {
    activeRequests.delete(authUserId);
  } else {
    activeRequests.set(authUserId, count - 1);
  }
}

export function beginAccountDeletion(authUserId: string): boolean {
  if (
    isAccountDeleting(authUserId) ||
    (activeRequests.get(authUserId) ?? 0) > 0
  ) {
    return false;
  }

  deletingAccounts.add(authUserId);
  return true;
}

export function endAccountDeletion(authUserId: string): void {
  deletingAccounts.delete(authUserId);
}