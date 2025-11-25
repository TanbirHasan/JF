"use client";

import { useEffect } from "react";
import { api } from "@/lib/api/client";
import { useAuthStore, User } from "@/lib/auth/store";

export default function ClientSync() {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    async function loadSession() {
      try {
        const res = await api<{ user: User }>("/auth/session");
        if (res.user) setUser(res.user);
      } catch {
        setUser(null);
      }
    }
    loadSession();
  }, [setUser]);

  return null;
}
