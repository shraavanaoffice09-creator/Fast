"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { deleteEventAction } from "@/app/actions/events";
import { Button } from "@/components/ui/button";

type DeleteEventButtonProps = {
  eventId: string;
};

export function DeleteEventButton({ eventId }: DeleteEventButtonProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!window.confirm("Delete this event? This cannot be undone.")) {
      return;
    }

    startTransition(async () => {
      const result = await deleteEventAction(eventId);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success("Event deleted.");
      router.refresh();
    });
  };

  return (
    <Button
      type="button"
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
    >
      {isPending ? "Deleting..." : "Delete"}
    </Button>
  );
}
