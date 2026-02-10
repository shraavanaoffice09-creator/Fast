import { notFound } from "next/navigation";

import { EventForm } from "@/components/events/event-form";
import { requireUser } from "@/lib/auth";
import type { EventRecord } from "@/lib/types";

type EditEventPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditEventPage({ params }: EditEventPageProps) {
  const { id } = await params;
  const { supabase, user } = await requireUser();
  const { data, error } = await supabase
    .from("events")
    .select("id, name, sport_type, start_time, description, venues")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !data) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Events
        </p>
        <h1 className="font-display text-3xl sm:text-4xl">Edit event</h1>
        <p className="text-sm text-muted-foreground">
          Keep schedules and venues aligned with the latest updates.
        </p>
      </div>
      <EventForm mode="edit" event={data as EventRecord} />
    </section>
  );
}
