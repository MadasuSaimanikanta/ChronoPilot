import { apiFetch } from "./api";

export async function deleteAccount(token: string) {
  return apiFetch<{
    success: boolean;
    googleAccessRevoked: boolean;
  }>("/api/account", {
    method: "DELETE",
    token,
  });
}