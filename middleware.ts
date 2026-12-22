import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { reviewRedirect } from "./lib/routing/review-redirect";
import { chainRedirects } from "./lib/routing/chain-redirects";
import { PERMANENT_REWRITES } from "./lib/routing/permanent-rewrites";

const intl = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const review = reviewRedirect(request.nextUrl);
  if (review) return NextResponse.redirect(review, 307);
  // Постійні: Google переносить накопичене старою адресою (?page=N, ?from=, /uk/…) на нову.
  const moved = chainRedirects(request.nextUrl, PERMANENT_REWRITES);
  return moved ? NextResponse.redirect(moved, 308) : intl(request);
}

export const config = {
  // Пропускаємо статику, службові маршрути Next і файли, які мусять лишатись
  // на корені: robots.txt, sitemap.xml і верифікація Google.
  matcher: [
    "/((?!api|_next|_vercel|robots.txt|sitemap.xml|favicon.ico|images|.*\\..*).*)",
  ],
};
