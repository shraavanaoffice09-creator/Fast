import { EventForm } from "@/components/events/event-form";

export default function NewEventPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Events
        </p>
        <h1 className="font-display text-3xl sm:text-4xl">Create an event</h1>
        <p className="text-sm text-muted-foreground">
          Add schedules, venues, and descriptions so your audience stays in sync.
        </p>
      </div>
      <EventForm mode="create" />
    </section>
  );
}
