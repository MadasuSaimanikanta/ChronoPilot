"use client";

import {
  ArrowUp,
  LoaderCircle,
  MessageSquarePlus,
  PanelLeftClose,
  PanelLeftOpen,
  Ellipsis,
  Trash2,
} from "lucide-react";
import ChronoPilotLogo from "@/components/chronopilot-logo";
import {
  FormEvent,
  KeyboardEvent,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  listThreads,
  loadThread,
  streamAgentChat,
  deleteThread,
  ThreadSummary,
} from "@/lib/agent";
import { ScrollArea } from "../ui/scroll-area";
import { Textarea } from "../ui/textarea";
import { cn } from "@/lib/utils";
import { MarkdownMessage } from "./markdown-message";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "../ui/alert-dialog";

const styles = {
  root: "flex h-svh overflow-hidden",
  aside:
  "fixed inset-y-0 left-0 z-[60] flex w-[18.5rem] max-w-[85vw] shrink-0 flex-col overflow-hidden border-sidebar-border bg-sidebar transition-[transform,width] duration-300 ease-in-out md:relative md:inset-auto md:z-auto md:max-w-none",
  asideOpen:
    "translate-x-0 border-r md:w-[18.5rem]",
  asideClosed:
    "-translate-x-full md:translate-x-0 md:w-0 md:border-r-0",
  overlay:
    "fixed inset-0 z-[55] bg-black/50 backdrop-blur-[2px] md:hidden",
  brandRow: "flex items-center justify-between gap-2 px-4 pt-4 pb-3",
  brandLeft: "flex min-w-0 items-center gap-2.5",
  brandIcon:
    "flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground",
  brandIconSvg: "size-4",
  brandText: "min-w-0",
  brandTitle: "font-heading text-lg font-semibold tracking-tight",
  brandSubtitle: "truncate text-xs text-muted-foreground",
  mobileCloseBtn: "md:hidden",
  topActions: "space-y-3 px-3 pb-3",
  newChatBtn:
    "w-full justify-start gap-2 rounded-xl border-sidebar-border bg-card/70 text-sm",
  newChatIcon: "size-4",
  separator: "opacity-70",
  chatsSection: "flex min-h-0 flex-1 flex-col px-2 pt-3",
  chatsTitle: "mb-2 px-2 text-sm font-semibold text-sidebar-foreground",
  chatsScroll: "min-h-0 flex-1 px-1 pb-3",
  chatsEmpty: "px-2 py-3 text-sm leading-relaxed text-muted-foreground",
  threadList: "space-y-0.5",
  threadRow:
    "group flex min-w-0 items-center gap-1 rounded-lg pr-1 transition-colors",
  threadBtn:
    "min-w-0 flex-1 px-3 py-2 text-left disabled:opacity-50",
  threadBtnActive:
    "bg-sidebar-accent text-sidebar-accent-foreground",
  threadBtnIdle:
    "hover:bg-sidebar-accent",
  threadTitle:
    "block truncate text-sm font-normal leading-5",
  threadMenuBtn:
    "size-7 shrink-0 rounded-md text-muted-foreground transition-opacity hover:bg-foreground/10 hover:text-foreground opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 data-[popup-open]:opacity-100",
  footer: "mt-auto border-t border-sidebar-border p-3",
  main: "relative flex min-w-0 flex-1 flex-col",
  header:
    "flex h-14 shrink-0 items-center gap-2 border-b border-border/70 bg-background/50 pl-3 pr-36 backdrop-blur-md md:gap-3 md:pl-5",
  mobileMenuBtn: "md:hidden",
  menuIcon: "size-5",
  headerText: "min-w-0 flex-1",
  headerTitle: "truncate text-base font-semibold",
  headerSubtitle: "hidden truncate text-sm text-muted-foreground sm:block",
  chatColumn: "relative flex min-h-0 flex-1 flex-col",
  messagesScroll: "h-full min-h-0 flex-1",
  messagesInner: "mx-auto w-full max-w-3xl px-4 py-8 sm:px-6",
  emptyState:
    "flex min-h-[52vh] flex-col items-center justify-center text-center",
  emptyIcon:
    "mb-5 flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground",
  emptyIconSvg: "size-6",
  emptyTitle: "font-heading text-3xl font-semibold tracking-tight sm:text-4xl",
  emptyCopy: "mt-3 max-w-md text-base leading-relaxed text-muted-foreground",
  suggestions: "mt-8 flex flex-wrap justify-center gap-2",
  suggestionBtn: "rounded-full border-border/80 bg-card/80 px-3.5 text-[13px]",
  messageList: "space-y-6",
  statusRow: "flex items-center gap-2 text-sm text-muted-foreground",
  statusIcon: "size-4 animate-spin",
  statusIconSm: "size-3.5 animate-spin",
  messageRow: "message-enter flex w-full min-w-0",
  messageRowUser: "justify-end",
  messageRowAssistant: "justify-start",
  bubble:
    "min-w-0 max-w-[min(100%,42rem)] overflow-hidden break-words [overflow-wrap:anywhere]",
  bubbleUser:
    "rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground",
  bubbleAssistant:
    "rounded-2xl rounded-bl-md bg-card px-4 py-3 text-foreground ring-1 ring-primary/15",
  bubbleSystem: "rounded-2xl bg-muted px-4 py-2.5 text-muted-foreground",
  thinking: "inline-flex items-center gap-2 text-sm text-muted-foreground",
  userText: "whitespace-pre-wrap text-[15px] leading-7",
  composerWrap:
    "shrink-0 border-t border-border/60 bg-background/70 px-4 py-4 backdrop-blur-md sm:px-6",
  composerForm:
    "composer-glow mx-auto flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-border/80 bg-card p-2.5",
  composerInput:
    "max-h-40 min-h-[44px] flex-1 resize-none border-0 bg-transparent px-3 py-2.5 text-[15px] shadow-none focus-visible:ring-0",
  sendBtn: "mb-0.5 size-10 shrink-0 rounded-xl",
  sendIcon: "size-4",
  sendIconSpin: "size-4 animate-spin",
  composerHint:
    "mx-auto mt-2.5 max-w-3xl text-center text-[11px] text-muted-foreground",
} as const;

type Props = {
  sessionToken: string;
  connections?: ReactNode;
  footer?: ReactNode;
};

type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
};

const WELCOME =
  "Your AI-powered calendar assistant. Schedule meetings, find available time slots, and manage your day effortlessly.";

const SUGGESTIONS = [
  "What's on my calendar today?",
  "Show my upcoming meetings",
  "Find a free slot tomorrow",
  "Schedule a meeting",
];

function WelcomeMessage(): Message {
  return {
    id: "welcome",
    role: "assistant",
    content: WELCOME,
  };
}

function ChatPanel({ sessionToken, connections, footer }: Props) {
  const [threadId, setThreadId] = useState(() => crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([WelcomeMessage()]);
  const [threads, setThreads] = useState<ThreadSummary[]>([]);
  const [prompt, setPrompt] = useState("");
  const [running, setRunning] = useState(false);
  const [loadingThread, setLoadingThread] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [threadToDelete, setThreadToDelete] = useState<ThreadSummary | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    function updateSidebar() {
      const mobile = mediaQuery.matches;

      setIsMobile(mobile);

      if (mobile) {
        setSidebarOpen(false);
      } else {
        const saved = localStorage.getItem("chronopilot-sidebar");

        setSidebarOpen(saved === null ? true : saved === "true");
      }
    }

    updateSidebar();

    mediaQuery.addEventListener("change", updateSidebar);

    return () => {
      mediaQuery.removeEventListener("change", updateSidebar);
    };
  }, []);

  function toggleSidebar() {
    const next = !sidebarOpen;

    setSidebarOpen(next);

    if (!isMobile) {
      localStorage.setItem("chronopilot-sidebar", String(next));
    }
  }

  const showEmpty =
    messages.length === 1 && messages[0]?.id === "welcome" && !running;

  const activeThread = threads.find(
    (thread) => thread.id === threadId
  );

  const chatTitle = activeThread?.title || "New Chat";

  const bottomRef = useRef<HTMLDivElement>(null);

  const refreshThreads = useCallback(async () => {
    try {
      const data = await listThreads(sessionToken);
      setThreads(data.threads);
    } catch {}
  }, [sessionToken]);

  useEffect(() => {
    refreshThreads();
  }, [refreshThreads]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, progress]);

  function startNewChat() {
    if (running || loadingThread || deleting || threadToDelete) return;

    if (isMobile) {
      setSidebarOpen(false);
    }

    setThreadId(crypto.randomUUID());
    setMessages([WelcomeMessage()]);
    setPrompt("");
  }

  async function resumeThread(nextThreadId: string) {
    // Close sidebar on mobile
    if (isMobile) {
      setSidebarOpen(false);
    }

    if (
      running ||
      loadingThread ||
      deleting ||
      threadToDelete ||
      nextThreadId === threadId
    ) return;

    setLoadingThread(true);
    setProgress(null);

    try {
      const data = await loadThread(sessionToken, nextThreadId);
      setThreadId(data.threadId);
      setMessages(
        data.messages.length > 0 ? data.messages : [WelcomeMessage()],
      );
      setPrompt("");
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "system",
          content: "Could not load the chat",
        },
      ]);
    } finally {
      setLoadingThread(false);
    }
  }

  async function handleDeleteThread() {
    if (!threadToDelete || deleting || running || loadingThread) return;

    const deletedThreadId = threadToDelete.id;

    setDeleting(true);
    setDeleteError(null);

    try {
      await deleteThread(sessionToken, deletedThreadId);

      setThreads((current) =>
        current.filter((thread) => thread.id !== deletedThreadId),
      );

      if (deletedThreadId === threadId) {
        setThreadId(crypto.randomUUID());
        setMessages([WelcomeMessage()]);
        setPrompt("");
        setProgress(null);
      }

      setThreadToDelete(null);
    } catch {
      setDeleteError("Could not delete the chat. Please try again.");
    } finally {
      setDeleting(false);
    }
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();

    if (
      !trimmed ||
      running ||
      loadingThread ||
      deleting ||
      threadToDelete
    ) return;

    const assistantId = crypto.randomUUID();

    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
      },
      {
        id: assistantId,
        role: "assistant",
        content: "",
      },
    ]);

    setPrompt("");
    setRunning(true);
    setProgress(null);

    try {
      await streamAgentChat(
        sessionToken,
        {
          message: trimmed,
          threadId,
        },
        (event) => {
          if (event.type === "progress" && event.message) {
            setProgress(event.message);
          }
          if (event.type === "token" && event.token) {
            setProgress(null);
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantId
                  ? {
                      ...message,
                      content: message.content + event.token,
                    }
                  : message,
              ),
            );
          }

          if (event.type === "error") {
            setProgress(null);
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantId
                  ? {
                      ...message,
                      content: event.message ?? "Agent failed",
                    }
                  : message,
              ),
            );
          }
        },
      );

      refreshThreads();
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "system",
          content: "Could not reach the agent API",
        },
      ]);
    } finally {
      setRunning(false);
      setProgress(null);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    sendMessage(prompt);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(prompt);
    }
  }

  return (
    <div className={styles.root}>
      {isMobile && sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          styles.aside,
          sidebarOpen ? styles.asideOpen : styles.asideClosed
        )}
        inert={!sidebarOpen}
      >
        <div className={styles.brandRow}>
          <div className={styles.brandLeft}>
            <ChronoPilotLogo className="size-10 shrink-0" />

            <div className={styles.brandText}>
              <p className={styles.brandTitle}>ChronoPilot</p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="shrink-0"
            title="Close sidebar"
            aria-label="Close sidebar"
          >
            <PanelLeftClose className="size-5" />
          </Button>
        </div>

        <div className={styles.topActions}>
          <Button
            onClick={startNewChat}
            variant="outline"
            className={styles.newChatBtn}
          >
            <MessageSquarePlus className={styles.newChatIcon} />
            New Chat
          </Button>
          {connections}
        </div>
        <Separator className={styles.separator} />
        <div className={styles.chatsSection}>
          <p className={styles.chatsTitle}>Chats</p>
          <ScrollArea className={styles.chatsScroll}>
            {threads.length === 0 ? (
              <p className={styles.chatsEmpty}>
                No chats yet. Start one and it will show up here.
              </p>
            ) : (
              <div className={styles.threadList}>
                {threads.map((thread) => {
                  const active = thread.id === threadId;

                  return (
                    <div
                      key={thread.id}
                      className={cn(
                        styles.threadRow,
                        active
                          ? styles.threadBtnActive
                          : styles.threadBtnIdle,
                      )}
                    >
                      <button
                        type="button"
                        disabled={running || loadingThread || deleting}
                        onClick={() => resumeThread(thread.id)}
                        className={styles.threadBtn}
                      >
                        <span className={styles.threadTitle}>
                          {thread.title}
                        </span>
                      </button>

                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              className={styles.threadMenuBtn}
                              disabled={running || loadingThread || deleting}
                              aria-label={`Options for ${thread.title}`}
                            />
                          }
                        >
                          <Ellipsis className="size-4" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          sideOffset={6}
                          className="z-[70] w-44 rounded-xl border border-border bg-popover p-1.5 shadow-xl"
                        >
                          <DropdownMenuItem
                            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive data-[highlighted]:bg-destructive/10"
                            onClick={() => {
                              setDeleteError(null);
                              setThreadToDelete(thread);
                            }}
                          >
                            <Trash2 className="size-4" />
                            Delete chat
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  );
                })}
              </div>
            )}
          </ScrollArea>
        </div>
        <Separator className={styles.separator} />

        <div className={styles.footer}>{footer}</div>
      </aside>

      <section className={styles.main}>
        <header className={styles.header}>

            {!sidebarOpen && (
            <div className="flex shrink-0 items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                title="Open sidebar"
                aria-label="Open sidebar"
              >
                <PanelLeftOpen className="size-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={startNewChat}
                disabled={running || loadingThread}
                title="New chat"
                aria-label="New chat"
              >
                <MessageSquarePlus className="size-5" />
              </Button>
            </div>
          )}

          <div className={styles.headerText}>
            <p className={styles.headerTitle} title={chatTitle}>
              {chatTitle}
            </p>
            <p className={styles.headerSubtitle}>
              Your time. Intelligently managed.
            </p>
          </div>
        </header>

        <div className={styles.chatColumn}>
          <ScrollArea className={styles.messagesScroll}>
            <div className={styles.messagesInner}>
              {showEmpty ? (
                <div className={styles.emptyState}>
                  <ChronoPilotLogo className="mb-5 size-16" />
                  <h2 className={styles.emptyTitle}>How can I help plan your day?</h2>
                  <p className={styles.emptyCopy}>{WELCOME}</p>
                  <div className={styles.suggestions}>
                    {SUGGESTIONS.map((currentSuggestionItem) => (
                      <Button
                        key={currentSuggestionItem}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => sendMessage(currentSuggestionItem)}
                        className={styles.suggestionBtn}
                        disabled={running || loadingThread}
                      >
                        {currentSuggestionItem}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className={styles.messageList}>
                  {loadingThread ? (
                    <div className={styles.statusRow}>
                      <LoaderCircle className={styles.statusIcon} />
                      Loading Chat...
                    </div>
                  ) : (
                    messages.map((message) => {
                      if (message.id === "welcome" && messages.length > 1) {
                        return null;
                      }

                      return (
                        <div
                          key={message.id}
                          className={cn(
                            styles.messageRow,
                            message.role === "user"
                              ? styles.messageRowUser
                              : styles.messageRowAssistant,
                          )}
                        >
                          <div
                            className={cn(
                              styles.bubble,
                              message.role === "user" && styles.bubbleUser,
                              message.role === "assistant" &&
                                styles.bubbleAssistant,
                              message.role === "system" && styles.bubbleSystem,
                            )}
                          >
                            {!message.content && running ? (
                              <span className={styles.thinking}>
                                <LoaderCircle className={styles.statusIconSm} />
                                Thinking...
                              </span>
                            ) : message.role === "user" ? (
                              <p className={styles.userText}>
                                {message.content}
                              </p>
                            ) : (
                              <MarkdownMessage
                                content={message.content}
                                tone={
                                  message.role === "system"
                                    ? "system"
                                    : "assistant"
                                }
                              />
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}

                  {progress ? (
                    <div className={styles.statusRow}>
                      <LoaderCircle className={styles.statusIconSm} />
                      {progress}
                    </div>
                  ) : null}
                  <div ref={bottomRef} />
                </div>
              )}
            </div>
          </ScrollArea>

          <div className={styles.composerWrap}>
            <form onSubmit={onSubmit} className={styles.composerForm}>
              <Textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                rows={1}
                onKeyDown={onKeyDown}
                disabled={running}
                placeholder="Ask about your calendar..."
                className={styles.composerInput}
              />
              <Button
                type="submit"
                size="icon"
                disabled={!prompt.trim() || running}
                className={styles.sendBtn}
                aria-label="Send Text Message"
              >
                {running ? (
                  <LoaderCircle className={styles.sendIconSpin} />
                ) : (
                  <ArrowUp className={styles.sendIcon} />
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>
      <AlertDialog
        open={threadToDelete !== null}
        onOpenChange={(open) => {
          if (!open && !deleting) {
            setThreadToDelete(null);
            setDeleteError(null);
          }
        }}
      >
      <AlertDialogContent className="z-[80] max-w-[calc(100%-2rem)] rounded-2xl sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl">
            Delete chat?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This will permanently delete{" "}
            <strong className="text-foreground">
              {threadToDelete?.title}
            </strong>
            . This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <p className="text-sm text-muted-foreground">
          This will not delete your Google Calendar events.
        </p>

        {deleteError && (
          <p role="alert" className="text-sm text-destructive">
            {deleteError}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={deleting}
            className="rounded-full"
          >
            Cancel
          </AlertDialogCancel>

          <Button
            variant="destructive"
            className="rounded-full"
            disabled={deleting}
            onClick={handleDeleteThread}
          >
            {deleting && (
              <LoaderCircle className="size-4 animate-spin" />
            )}

            {deleting ? "Deleting..." : "Delete chat"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </div>
  );
}

export default ChatPanel;
