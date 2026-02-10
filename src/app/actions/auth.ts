"use server";

import { z } from "zod";

import { redirect } from "next/navigation";

import { safeAction } from "@/lib/actions";
import { getSiteUrl } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { authSchema, signUpSchema } from "@/lib/validation";

export async function signInAction(values: z.infer<typeof authSchema>) {
  return safeAction(async () => {
    const parsed = authSchema.safeParse(values);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Invalid credentials.");
    }

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { email: parsed.data.email };
  });
}

export async function signUpAction(values: z.infer<typeof signUpSchema>) {
  return safeAction(async () => {
    const parsed = signUpSchema.safeParse(values);
    if (!parsed.success) {
      throw new Error(parsed.error.issues[0]?.message ?? "Invalid sign up info.");
    }

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.fullName,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return { email: parsed.data.email };
  });
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function signInWithGoogleAction() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getSiteUrl()}/auth/callback`,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.url) {
    throw new Error("Unable to start Google sign-in.");
  }

  redirect(data.url);
}
