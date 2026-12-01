import { zodResolver } from "@hookform/resolvers/zod";
import { Link, createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { AuthShell, FormAlert, PasswordField, TextField } from "@/components/onehome/auth-shell";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { authErrorMessage, loginSchema, type LoginValues } from "@/lib/auth-forms";

export const Route = createFileRoute("/auth")({
  // The session lives in the browser, so the "already logged in" check runs there only.
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/" });
  },
  head: () => pageHead("Log in", "Log in to OneHome to open your dashboard and all your sections."),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  async function onSubmit(values: LoginValues) {
    setFormError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: values.email, password: values.password });
    if (error) {
      setFormError(authErrorMessage(error));
      return;
    }
    await navigate({ to: "/", replace: true });
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to open your OneHome dashboard."
      footer={
        <>
          New to OneHome?{" "}
          <Link to="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {formError && <FormAlert>{formError}</FormAlert>}
        <TextField label="Email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <PasswordField label="Password" autoComplete="current-password" placeholder="Your password" error={errors.password?.message} {...register("password")} />
        <Button type="submit" disabled={isSubmitting} className="h-11 w-full rounded-xl text-base">
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthShell>
  );
}
