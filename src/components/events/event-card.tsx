import Link from "next/link";

import { formatDateTime } from "@/lib/format";
import type { EventRecord } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteEventButton } from "@/components/events/delete-event-button";

type EventCardProps = {
  event: EventRecord;
};

export function EventCard({ event }: EventCardProps) {
  const venues = event.venues?.length ? event.venues.join(", ") : "TBD";

  return (
    <Card className="flex h-full flex-col border-border/70 bg-card/80 shadow-lg shadow-primary/5 backdrop-blur animate-[fade-up_0.5s_ease-out]">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="font-display text-2xl">{event.name}</CardTitle>
          <Badge>{event.sport_type}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{formatDateTime(event.start_time)}</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-foreground/80">
        <p>{event.description ?? "No description provided yet."}</p>
        <div className="rounded-2xl border border-dashed border-border/70 bg-muted/50 px-4 py-3 text-xs uppercase tracking-widest text-muted-foreground">
          Venues: {venues}
        </div>
      </CardContent>
      <CardFooter className="mt-auto flex flex-wrap items-center gap-3">
        <Button asChild size="sm" variant="outline">
          <Link href={`/events/${event.id}/edit`}>Edit</Link>
        </Button>
        <DeleteEventButton eventId={event.id} />
      </CardFooter>
    </Card>
  );
}
