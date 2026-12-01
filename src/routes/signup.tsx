import { zodResolver } from "@hookform/resolvers/zod";
import { Link, createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Loader2, MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { AuthShell, FormAlert, PasswordField, TextField } from "@/components/onehome/auth-shell";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { authErrorMessage, signupSchema, type SignupValues } from "@/lib/auth-forms";

export const Route = createFileRoute("/signup")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/" });
  },
  head: () => pageHead("Create your account", "Sign up for OneHome to organise health, diet, fitness, shopping and family plans in one place."),
  component: SignupPage,
});

const loginLink = (
  <>
    Already have an account?{" "}
    <Link to="/auth" className="font-semibold text-primary underline-offset-4 hover:underline">
      Log in
    </Link>
  </>
);

function SignupPage() {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  async function onSubmit(values: SignupValues) {
    setFormError(null);
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        // The confirmation link returns to the public login page, which forwards signed-in people to the dashboard.
        emailRedirectTo: `${window.location.origin}/auth`,
        data: { full_name: values.name },
      },
    });
    if (error) {
      setFormError(authErrorMessage(error));
      return;
    }
    // An email that is already registered comes back without an error and with no linked sign-in methods.
    if (data.user && data.user.identities?.length === 0) {
      setFormError(authErrorMessage({ code: "user_already_exists" }));
      return;
    }
    if (data.session) {
      await navigate({ to: "/", replace: true });
      return;
    }
    setSentTo(values.email);
  }

  if (sentTo) {
    return (
      <AuthShell title="Check your email" subtitle="One last step to open your OneHome." footer={loginLink}>
        <div className="flex flex-col items-center gap-4 text-center" role="status">
          <span className="grid size-14 place-items-center rounded-2xl bg-sky text-sky-foreground">
            <MailCheck className="size-7" aria-hidden="true" />
          </span>
          <p className="text-sm text-muted-foreground">
            We sent a confirmation link to <span className="font-semibold text-foreground">{sentTo}</span>. Open it to
            confirm your account, then log in. If you can't see it, check your spam folder.
          </p>
          <Button asChild variant="outline" className="h-11 w-full rounded-xl">
            <Link to="/auth">Go to log in</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Create your account" subtitle="Set up OneHome in under a minute." footer={loginLink}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {formError && <FormAlert>{formError}</FormAlert>}
        <TextField label="Full name" autoComplete="name" placeholder="Your name" error={errors.name?.message} {...register("name")} />
        <TextField label="Email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          placeholder="Create a password"
          hint="At least 8 characters, with a letter and a number."
          error={errors.password?.message}
          {...register("password")}
        />
        <PasswordField label="Confirm password" autoComplete="new-password" placeholder="Type it again" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
        <Button type="submit" disabled={isSubmitting} className="h-11 w-full rounded-xl text-base">
          {isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Creating your account…" : "Create account"}
        </Button>
      </form>
    </AuthShell>
  );
}
