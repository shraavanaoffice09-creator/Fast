import Link from "next/link";
import { redirect } from "next/navigation";

import { signOutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border/70 bg-card/70 p-4 shadow-lg shadow-primary/5 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground font-display text-xl">
              F
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Fastbreak
              </p>
              <p className="font-display text-xl">Event Command</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <Button asChild variant="ghost">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild>
              <Link href="/events/new">Create event</Link>
            </Button>
            <form action={signOutAction}>
              <Button type="submit" variant="outline">
                Sign out
              </Button>
            </form>
          </nav>
          <div className="text-xs text-muted-foreground">
            Signed in as{" "}
            <span className="font-semibold text-foreground">
              {user.email ?? "Fastbreak user"}
            </span>
          </div>
        </header>
        <main className="animate-[fade-in_0.6s_ease-out]">{children}</main>
      </div>
    </div>
  );
}
