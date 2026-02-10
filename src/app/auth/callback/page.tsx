import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

type AuthCallbackPageProps = {
  searchParams?: { code?: string };
};

export default async function AuthCallbackPage({
  searchParams,
}: AuthCallbackPageProps) {
  const code = searchParams?.code;
  if (!code) {
    redirect("/login");
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    redirect("/login");
  }
  redirect("/dashboard");
}
