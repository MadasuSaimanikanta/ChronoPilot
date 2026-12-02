"use client";

import { Descope } from "@descope/nextjs-sdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

function SignInComponent() {
  const router = useRouter();
  const { resolvedTheme } = useTheme();

  return (
    <div className="descope-wrap">
      <Descope
        flowId="sign-up-or-in"
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        autoFocus="skipFirstScreen"
        redirectAfterSuccess="/dashboard"
        onSuccess={() => router.replace("/dashboard")}
        onError={(event) => console.error("sign in failed", event.detail)}
      />
    </div>
  );
}

export default SignInComponent;