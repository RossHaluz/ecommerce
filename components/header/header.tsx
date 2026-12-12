"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
// next-intl: шлях без префікса мови — головна завжди «/», і на /pl теж.
import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { listBasePath } from "@/features/catalog/lib/list-page-path";
import { SearchBox } from "@/features/search";
import { CityMobileBar } from "@/features/city";
import { HIDE_UP_ON_SCROLL } from "@/features/scroll-bars";
import SearchByVinCode from "@/components/search-by-vin-code/search-by-vin-code";
import HeaderLogoLink from "./header-logo-link";
import { HeaderCatalogMenu } from "./catalog-menu/header-catalog-menu";
import HeaderContact from "./header-contact";
import HeaderAccountMenu from "./header-account-menu";
import HeaderCartMenu from "./header-cart-menu";
import { HeaderFavoritesLink } from "./header-favorites-link";
import { CheckoutHeader } from "./checkout-header";
import { HeaderTopBar } from "./header-top-bar";
import { HeaderMenuButton } from "./header-menu-button";
import { HeaderCallButton } from "./header-call-button";

const Header = () => {
  const [isShowCatalog, setIsShowCatalog] = useState(false);
  const pathname = usePathname();
  const params = useParams();
  // Сторінки списків: під шапкою прилипає панель моделі й фільтрів, тож шапка мусить триматися теж.
  const shouldBeFixed =
    pathname.includes("/categories") || pathname.startsWith("/search") || Boolean(params?.modelName);
  // /page/2… — той самий список головної: без прилиплої шапки панель фільтрів висіла посеред екрана.
  const homePage = listBasePath(pathname) === "/";

  if (pathname.includes("/checkout")) return <CheckoutHeader />;

  return (
    <>
      <HeaderTopBar />
      <header
        className={cn("bg-[#FFFDFD] z-20 has-[[data-search-open]]:z-[60]", HIDE_UP_ON_SCROLL, {
          // sticky, не fixed: шапка займає своє місце, і сторінкам не треба вгадувати її висоту відступом.
          "sticky top-0": shouldBeFixed || homePage,
          // Панель каталогу позиціюється від шапки — їй потрібен positioned-предок і без sticky.
          relative: !(shouldBeFixed || homePage),
          "z-30": isShowCatalog,
        })}
      >
        <div className="bg-[#484848] text-[#FFFDFD]">
          <div className="flex items-center gap-2 lg:gap-4 justify-between container py-2.5 lg:py-3">
            <HeaderMenuButton />
            <HeaderLogoLink className="hidden lg:block" />

            <HeaderCatalogMenu
              isOpen={isShowCatalog}
              onToggle={setIsShowCatalog}
            />

            <SearchBox />
            {/* Телефон: плаваюча VIN-кнопка закривала «Купити»; VIN є в меню, на картці й у футері. */}
            <div className="hidden md:contents">
              <SearchByVinCode />
            </div>

            <HeaderCallButton />
            <div className="shrink-0 lg:hidden">
              <HeaderCartMenu compact />
            </div>

            <HeaderContact />

            <div className="items-center gap-1 hidden lg:flex">
              <HeaderAccountMenu />
              <HeaderFavoritesLink />
              <HeaderCartMenu />
            </div>
          </div>
        </div>
      </header>
      <CityMobileBar />

      {isShowCatalog && (
        <div aria-hidden onClick={() => setIsShowCatalog(false)} className="fixed inset-0 z-20 bg-[rgba(20,20,20,0.45)]" />
      )}
    </>
  );
};

export default Header;
