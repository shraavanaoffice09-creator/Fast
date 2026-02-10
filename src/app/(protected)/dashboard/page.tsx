import Link from "next/link";

import { FiltersBar } from "@/components/events/filters-bar";
import { EventCard } from "@/components/events/event-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { EventRecord } from "@/lib/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type DashboardPageProps = {
  searchParams?: { q?: string; sport?: string };
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const queryText = searchParams?.q?.trim();
  const sportFilter = searchParams?.sport?.trim();
  const initialQuery = queryText ?? "";
  const initialSport = sportFilter ?? "all";

  let query = supabase
    .from("events")
    .select("id, name, sport_type, start_time, description, venues")
    .order("start_time", { ascending: true });

  if (queryText) {
    query = query.ilike("name", `%${queryText}%`);
  }

  if (sportFilter) {
    query = query.eq("sport_type", sportFilter);
  }

  if (user?.id) {
    query = query.eq("user_id", user.id);
  }

  const { data, error } = await query;
  const events = (data ?? []) as EventRecord[];

  return (
    <section className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Dashboard
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">Your event lineup</h1>
          <p className="text-sm text-muted-foreground">
            {events.length} scheduled event{events.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button asChild>
          <Link href="/events/new">New event</Link>
        </Button>
      </header>

      <FiltersBar
        key={`${initialQuery}-${initialSport}`}
        initialQuery={initialQuery}
        initialSport={initialSport}
      />

      {error ? (
        <Card className="border-destructive/40 bg-destructive/10">
          <CardContent className="p-6 text-sm text-destructive">
            {error.message}
          </CardContent>
        </Card>
      ) : events.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <Card className="border-border/70 bg-card/80">
          <CardContent className="flex flex-col gap-3 p-6 text-sm text-muted-foreground">
            <p>No events found yet. Build your first lineup.</p>
            <Button asChild className="w-fit">
              <Link href="/events/new">Create an event</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
