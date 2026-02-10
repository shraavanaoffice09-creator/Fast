"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { createEventAction, updateEventAction } from "@/app/actions/events";
import { SPORT_OPTIONS } from "@/lib/constants";
import { formatVenues, toDatetimeLocal } from "@/lib/format";
import type { EventRecord } from "@/lib/types";
import { defaultEventValues, eventSchema, type EventFormValues } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type EventFormProps = {
  mode: "create" | "edit";
  event?: EventRecord | null;
};

export function EventForm({ mode, event }: EventFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: event
      ? {
          name: event.name,
          sport: (event.sport_type as EventFormValues["sport"]) ?? defaultEventValues.sport,
          startTime: event.start_time ? toDatetimeLocal(event.start_time) : "",
          description: event.description ?? "",
          venues: formatVenues(event.venues),
        }
      : defaultEventValues,
  });

  const onSubmit = (values: EventFormValues) => {
    startTransition(async () => {
      const result =
        mode === "create"
          ? await createEventAction(values)
          : await updateEventAction({ id: event?.id ?? "", ...values });

      if (!result.ok) {
        toast.error(result.error);
        return;
      }

      toast.success(mode === "create" ? "Event created." : "Event updated.");
      router.push("/dashboard");
      router.refresh();
    });
  };

  return (
    <Card className="border-border/70 bg-card/80 shadow-xl shadow-primary/5 backdrop-blur animate-[fade-up_0.6s_ease-out]">
      <CardHeader>
        <CardTitle className="font-display text-2xl">
          {mode === "create" ? "Create a new event" : "Edit event details"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event name</FormLabel>
                  <FormControl>
                    <Input placeholder="Fastbreak Summer Classic" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="sport"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sport type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a sport" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {SPORT_OPTIONS.map((sport) => (
                          <SelectItem key={sport} value={sport}>
                            {sport}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date & time</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share the vibe, stakes, and audience expectations."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="venues"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Venues (one per line)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={"South Court\nWest Gymnasium"}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending
                  ? mode === "create"
                    ? "Creating..."
                    : "Updating..."
                  : mode === "create"
                    ? "Create event"
                    : "Update event"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.back()}
                disabled={isPending}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
