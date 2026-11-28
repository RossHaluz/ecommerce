import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { legacyPageRedirect } from "./features/catalog/lib/legacy-page-redirect";

const intl = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Постійна: Google переносить накопичене старою адресою ?page=N на нову /page/N.
  const moved = legacyPageRedirect(request.nextUrl);
  return moved ? NextResponse.redirect(moved, 308) : intl(request);
}

export const config = {
  // Пропускаємо статику, службові маршрути Next і файли, які мусять лишатись
  // на корені: robots.txt, sitemap.xml і верифікація Google.
  matcher: [
    "/((?!api|_next|_vercel|robots.txt|sitemap.xml|favicon.ico|images|.*\\..*).*)",
  ],
};
