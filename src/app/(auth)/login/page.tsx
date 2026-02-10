import { signInWithGoogleAction } from "@/app/actions/auth";
import { SignInForm } from "@/components/auth/sign-in-form";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <>
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center animate-[fade-up_0.7s_ease-out]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Fastbreak Event Dashboard
          </div>
          <h1 className="max-w-xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Run your sports calendar like a live broadcast.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Plan, publish, and update events with confidence. Fastbreak keeps every
            venue, sport, and schedule synced for your crew and your fans.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border/70 bg-card/70 px-4 py-3 text-sm text-muted-foreground">
              Server-side Supabase actions
            </div>
            <div className="rounded-2xl border border-border/70 bg-card/70 px-4 py-3 text-sm text-muted-foreground">
              Protected routes + Google SSO
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card/70 p-6 shadow-2xl shadow-primary/10 backdrop-blur animate-[fade-in_0.9s_ease-out]">
          <form action={signInWithGoogleAction}>
            <Button type="submit" className="w-full" variant="secondary">
              Continue with Google
            </Button>
          </form>
          <div className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
            or use email
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
            <SignInForm />
            <SignUpForm />
          </div>
        </div>
      </section>
    </>
  );
}
