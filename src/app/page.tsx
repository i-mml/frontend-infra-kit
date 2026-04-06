import Link from "next/link";
import { Button } from "@/shared/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-6 px-6">
      <h1 className="text-4xl font-bold">Frontend Infrastructure Toolkit</h1>
      <p className="max-w-2xl text-slate-600">
        A reusable infrastructure layer for building large-scale dashboard applications with auth,
        RBAC, feature flags, plugin modules, and a robust data-fetching abstraction.
      </p>
      <div className="flex gap-3">
        <Link href="/login"><Button>Open Demo Login</Button></Link>
        <Link href="/dashboard"><Button variant="secondary">Open Dashboard</Button></Link>
      </div>
    </main>
  );
}
