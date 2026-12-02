"use client";

import ChatPanel from "@/components/dashboard/chat-panel";
import ConnectionsPanel from "@/components/dashboard/connection-panel";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { deleteAccount } from "@/lib/account";
import { useDescope, useSession, useUser } from "@descope/nextjs-sdk/client";
import { LogOut, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const styles = {
  loadingShell:
    "app-shell-bg flex h-svh items-center justify-center text-sm text-muted-foreground",
  shell: "app-shell-bg",
  userLabel: "mb-2 truncate px-1 text-sm text-muted-foreground",
  logoutBtn:
    "w-full justify-start gap-2 text-muted-foreground hover:text-foreground",
  logoutIcon: "size-4",
  deleteBtn:
    "w-full justify-start gap-2 text-destructive hover:text-destructive",
} as const;

function DashboardPage() {
  const sdk = useDescope();
  const router = useRouter();

  const { isAuthenticated, sessionToken, isSessionLoading } =
    useSession();

  const { user, isUserLoading } = useUser();

  const [loggingOut, setLoggingout] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!isSessionLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [isSessionLoading, isAuthenticated, router]);

  const label = user?.email || user?.name || "Signed in User";

  async function handleLogout() {
    if (loggingOut || deletingAccount) return;

    setLoggingout(true);

    try {
      await sdk.logout();
      router.replace("/sign-in");
      router.refresh();
    } catch {
      setLoggingout(false);
    }
  }

  async function handleDeleteAccount() {
    if (deletingAccount || loggingOut || !sessionToken) return;

    setDeletingAccount(true);
    setDeleteError("");

    try {
      const result = await deleteAccount(sessionToken);

      if (!result.success) {
        throw new Error("Failed to delete account");
      }

      if (!result.googleAccessRevoked) {
        window.alert(
          "Your ChronoPilot account was deleted, but Google access " +
            "revocation could not be confirmed. Remove ChronoPilot from " +
            "https://myaccount.google.com/connections."
        );
      }
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Failed to delete account"
      );

      setDeletingAccount(false);
      return;
    }

    try {
      await sdk.logout();
    } catch {
      // The backend account has already been deleted.
    }

    router.replace("/sign-in");
    router.refresh();
  }

  if (isSessionLoading || !isAuthenticated || !sessionToken) {
    return (
      <div className={styles.loadingShell}>
        Checking session...
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <ChatPanel
        sessionToken={sessionToken}
        connections={
          <ConnectionsPanel sessionToken={sessionToken} />
        }
        footer={
          <>
            <div className={styles.userLabel}>
              {isUserLoading ? "Loading..." : label}
            </div>

            <Button
              variant="ghost"
              className={styles.logoutBtn}
              disabled={loggingOut || deletingAccount}
              onClick={handleLogout}
            >
              <LogOut className={styles.logoutIcon} />
              {loggingOut ? "Logging out..." : "Log out"}
            </Button>

            <Button
              variant="ghost"
              className={styles.deleteBtn}
              disabled={loggingOut || deletingAccount}
              onClick={() => {
                setDeleteError("");
                setDeleteDialogOpen(true);
              }}
            >
              <Trash2 className="size-4" />
              Delete account
            </Button>
          </>
        }
      />

      <AlertDialog
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          if (!deletingAccount) {
            setDeleteDialogOpen(open);
          }
        }}
      >
        <AlertDialogContent className="z-[80]">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete your account?
            </AlertDialogTitle>

            <AlertDialogDescription>
              This permanently deletes your ChronoPilot account,
              conversations, saved preferences and calendar connection.
              Your Google account and existing calendar events will
              not be deleted. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {deleteError && (
            <p role="alert" className="text-sm text-destructive">
              {deleteError}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingAccount}>
              Cancel
            </AlertDialogCancel>

            <Button
              variant="destructive"
              disabled={deletingAccount}
              onClick={handleDeleteAccount}
            >
              {deletingAccount ? "Deleting..." : "Delete account"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default DashboardPage;