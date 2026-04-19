"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/lib/state/app-state";

export function AuthGate({
  children,
  allowGuest = false
}: {
  children: React.ReactNode;
  allowGuest?: boolean;
}) {
  const router = useRouter();
  const { state } = useAppState();

  useEffect(() => {
    if (!allowGuest && !state.auth.isLoggedIn) {
      router.replace("/login");
    }
    if (allowGuest && state.auth.isLoggedIn) {
      router.replace("/onboarding/connect");
    }
  }, [allowGuest, router, state.auth.isLoggedIn]);

  if (!allowGuest && !state.auth.isLoggedIn) {
    return null;
  }
  if (allowGuest && state.auth.isLoggedIn) {
    return null;
  }
  return <>{children}</>;
}
