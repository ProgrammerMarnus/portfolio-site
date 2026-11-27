import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  // Only /admin holds a signed-in session. Public pages, the sitemap, robots
  // and the CV PDF don't need a token refresh on every request.
  matcher: ["/admin/:path*"],
};
