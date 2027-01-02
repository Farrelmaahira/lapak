import { NextResponse, type NextRequest } from "next/server";
import getSession from "@/lib/auth/get-session";

const PUBLIC_PATHS = new Set([
  "/",
  "/login",
  "/register",
  "/forgot-password",
  "/onboarding",
]);

export default async function proxy(request: NextRequest) {
  if (PUBLIC_PATHS.has(request.nextUrl.pathname)) return NextResponse.next();
  if (await getSession()) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\.(?:ico|jpg|png|svg|txt|webp|xml)$).*)"],
};
