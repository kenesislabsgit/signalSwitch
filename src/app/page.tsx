"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/lib/state/app-state";

export default function HomePage() {
  const router = useRouter();
  const { state } = useAppState();

  useEffect(() => {
    router.replace(state.auth.isLoggedIn ? "/inbox" : "/login");
  }, [router, state.auth.isLoggedIn]);

  return null;
}
