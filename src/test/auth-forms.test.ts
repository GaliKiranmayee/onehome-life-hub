import { describe, expect, it } from "vitest";

import { accountInitials, authErrorMessage, dashboardGreeting, loginSchema, signupSchema } from "@/lib/auth-forms";

const valid = { name: "Test Person", email: "person@example.com", password: "sunny-day-42", confirmPassword: "sunny-day-42" };

describe("sign-up rules", () => {
  it("accepts a name, a valid email and matching passwords", () => {
    expect(signupSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(signupSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a short password", () => {
    expect(signupSchema.safeParse({ ...valid, password: "abc12", confirmPassword: "abc12" }).success).toBe(false);
  });

  it("rejects passwords that do not match", () => {
    const result = signupSchema.safeParse({ ...valid, confirmPassword: "sunny-day-43" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["confirmPassword"]);
  });
});

describe("login rules", () => {
  it("requires both email and password", () => {
    expect(loginSchema.safeParse({ email: "person@example.com", password: "" }).success).toBe(false);
    expect(loginSchema.safeParse({ email: "", password: "x" }).success).toBe(false);
  });
});

describe("messages and initials", () => {
  it("explains wrong credentials without provider wording", () => {
    expect(authErrorMessage({ code: "invalid_credentials", message: "Invalid login credentials" })).toMatch(/don't match/);
  });

  it("uses the name for initials and falls back to the email", () => {
    expect(accountInitials({ name: "Test Person", email: "p@example.com" })).toBe("TP");
    expect(accountInitials({ name: "", email: "p@example.com" })).toBe("P");
  });

  it("greets the signed-in person by their own name", () => {
    expect(dashboardGreeting("Good evening", { name: "Test Person" })).toBe("Good evening, Test Person");
  });

  it("falls back to a friendly welcome when no name is saved", () => {
    expect(dashboardGreeting("Good evening", { name: "" })).toBe("Welcome to OneHome");
    expect(dashboardGreeting("Good evening", { name: "   " })).toBe("Welcome to OneHome");
  });
});
