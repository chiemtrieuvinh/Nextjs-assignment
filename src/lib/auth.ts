import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "abstract_admin_session";

const adminEmail = process.env.ADMIN_EMAIL ?? "admin@nashtech.local";
const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
const sessionSecret =
  process.env.SESSION_SECRET ?? "local-development-secret-change-in-production";

function sign(value: string) {
  return createHmac("sha256", sessionSecret).update(value).digest("hex");
}

export function createSessionToken(email: string) {
  return `${email}.${sign(email)}`;
}

export function verifySessionToken(token?: string) {
  if (!token) return false;
  const separator = token.lastIndexOf(".");
  if (separator === -1) return false;

  const email = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  const expected = sign(email);

  if (signature.length !== expected.length) return false;
  return (
    email === adminEmail &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  );
}

export function validateCredentials(email: string, password: string) {
  return email === adminEmail && password === adminPassword;
}

export async function isAuthenticated() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function requireAdmin() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }
}

export const demoCredentials = {
  email: "admin@nashtech.local",
  password: "admin123",
};
