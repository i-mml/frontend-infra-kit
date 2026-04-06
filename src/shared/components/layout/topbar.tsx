"use client";

import { useAuth } from "@/core/auth/hooks";
import { Button } from "@/shared/components/ui/button";

export function Topbar() {
  const { user, signOut } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div>
        <p className="text-sm text-slate-500">Logged in as</p>
        <p className="font-medium">{user?.email ?? "Guest"}</p>
      </div>
      <Button variant="secondary" onClick={() => void signOut()}>
        Sign out
      </Button>
    </header>
  );
}
