"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { safeAction } from "@/lib/actions";
import { requireUser } from "@/lib/auth";
import { parseVenues } from "@/lib/format";
import { eventSchema } from "@/lib/validation";

const eventIdSchema = z.string().uuid("Invalid event id.");

export async function createEventAction(values: z.infer<typeof eventSchema>) {
  return safeAction(async () => {
    const parsed = eventSchema.safeParse(values);
    if (!parsed.success) {
      throw new Error(parsed.error.errors[0]?.message ?? "Invalid event data.");
    }

    const { supabase, user } = await requireUser();
    const venues = parseVenues(parsed.data.venues);
    const startTime = new Date(parsed.data.startTime);

    if (Number.isNaN(startTime.valueOf())) {
      throw new Error("Invalid date and time.");
    }

    if (!venues.length) {
      throw new Error("Add at least one venue.");
    }

    const { data, error } = await supabase
      .from("events")
      .insert({
        name: parsed.data.name,
        sport_type: parsed.data.sport,
        description: parsed.data.description,
        start_time: startTime.toISOString(),
        venues,
        user_id: user.id,
      })
      .select("id")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/dashboard");

    return { id: data.id };
  });
}

export async function updateEventAction(
  values: z.infer<typeof eventSchema> & { id: string },
) {
  return safeAction(async () => {
    const parsedId = eventIdSchema.safeParse(values.id);
    if (!parsedId.success) {
      throw new Error(parsedId.error.errors[0]?.message ?? "Invalid event.");
    }

    const parsed = eventSchema.safeParse(values);
    if (!parsed.success) {
      throw new Error(parsed.error.errors[0]?.message ?? "Invalid event data.");
    }

    const { supabase, user } = await requireUser();
    const venues = parseVenues(parsed.data.venues);
    const startTime = new Date(parsed.data.startTime);

    if (Number.isNaN(startTime.valueOf())) {
      throw new Error("Invalid date and time.");
    }

    if (!venues.length) {
      throw new Error("Add at least one venue.");
    }

    const { data, error } = await supabase
      .from("events")
      .update({
        name: parsed.data.name,
        sport_type: parsed.data.sport,
        description: parsed.data.description,
        start_time: startTime.toISOString(),
        venues,
      })
      .eq("id", parsedId.data)
      .eq("user_id", user.id)
      .select("id")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/dashboard");

    return { id: data.id };
  });
}

export async function deleteEventAction(id: string) {
  return safeAction(async () => {
    const parsedId = eventIdSchema.safeParse(id);
    if (!parsedId.success) {
      throw new Error(parsedId.error.errors[0]?.message ?? "Invalid event.");
    }

    const { supabase, user } = await requireUser();

    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", parsedId.data)
      .eq("user_id", user.id);

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/dashboard");

    return { id: parsedId.data };
  });
}
