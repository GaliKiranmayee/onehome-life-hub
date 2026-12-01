import { z } from "zod";

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(255, "That email address is too long.")
  .email("Enter a valid email address, like name@example.com.");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password.").max(72, "That password is too long."),
});

export const signupSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name.").max(80, "Keep your name under 80 characters."),
    email,
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .max(72, "Use 72 characters or fewer.")
      .regex(/[A-Za-z]/, "Include at least one letter.")
      .regex(/[0-9]/, "Include at least one number."),
    confirmPassword: z.string().min(1, "Type your password again."),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "The two passwords don't match.",
  });

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;

// Turns sign-in service errors into plain sentences; raw provider text is never shown.
export function authErrorMessage(error: { code?: string | undefined; message?: string | undefined; status?: number | undefined }): string {
  const code = error.code ?? "";
  const message = (error.message ?? "").toLowerCase();
  if (code === "invalid_credentials" || message.includes("invalid login credentials")) {
    return "That email and password don't match. Check them and try again.";
  }
  if (code === "email_not_confirmed" || message.includes("email not confirmed")) {
    return "Please confirm your email first. Open the link we sent you, then log in.";
  }
  if (code === "user_already_exists" || code === "email_exists" || message.includes("already registered")) {
    return "An account with this email already exists. Try logging in instead.";
  }
  if (code === "weak_password") return "That password is too easy to guess. Try a longer or less common one.";
  if (code === "email_address_invalid") return "That email address can't be used. Please try a different one.";
  if (code === "signup_disabled") return "New sign-ups are switched off right now.";
  if (code.includes("rate_limit") || error.status === 429) {
    return "Too many attempts in a short time. Please wait a few minutes and try again.";
  }
  if (message.includes("failed to fetch") || message.includes("network")) {
    return "We couldn't reach OneHome. Check your connection and try again.";
  }
  return "Something went wrong. Please try again.";
}

export type Account = { id: string; email: string; name: string };

export function accountInitials(account: Pick<Account, "name" | "email">): string {
  const words = account.name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0];
  if (first) return (first + (words.length > 1 ? (words.at(-1)?.[0] ?? "") : "")).toUpperCase();
  return (account.email[0] ?? "?").toUpperCase();
}

// Dashboard heading: the time-of-day greeting with the signed-in person's own name, or a neutral welcome when no name is saved.
export function dashboardGreeting(timeGreeting: string, account: Pick<Account, "name">): string {
  const name = account.name.trim();
  return name ? `${timeGreeting}, ${name}` : "Welcome to OneHome";
}
