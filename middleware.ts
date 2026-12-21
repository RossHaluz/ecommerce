import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { legacyPageRedirect } from "./features/catalog/lib/legacy-page-redirect";
import { legacyFromRedirect } from "./features/catalog/lib/legacy-from-redirect";
import { defaultLocaleRedirect } from "./i18n/default-locale-redirect";
import { reviewRedirect } from "./lib/routing/review-redirect";

const intl = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const review = reviewRedirect(request.nextUrl);
  if (review) return NextResponse.redirect(review, 307);
  // Постійні: Google переносить накопичене старою адресою (?page=N, ?from=, /uk/…) на нову.
  const moved =
    legacyPageRedirect(request.nextUrl) ??
    legacyFromRedirect(request.nextUrl) ??
    defaultLocaleRedirect(request.nextUrl);
  return moved ? NextResponse.redirect(moved, 308) : intl(request);
}

export const config = {
  // Пропускаємо статику, службові маршрути Next і файли, які мусять лишатись
  // на корені: robots.txt, sitemap.xml і верифікація Google.
  matcher: [
    "/((?!api|_next|_vercel|robots.txt|sitemap.xml|favicon.ico|images|.*\\..*).*)",
  ],
};
