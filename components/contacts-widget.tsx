"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { floatingLayerClass, hasBottomNav, pageKind } from "@/features/floating-layers";
import { HIDE_FLOATING_ON_SCROLL } from "@/features/scroll-bars";
import { Button } from "./ui/button";
import { MessagesSquareIcon, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleClickOutside } from "@/utils/click-outside";
import { useDispatch } from "react-redux";
import { handleIsShowScrollUp } from "@/redux/scroll-up/slice";
import CallMe from "./call-me/call-me";
import Image from "next/image";
import { useIsSmallScreen } from "@/hooks/useIsSmallScreen";
import { createPortal } from "react-dom";
import { useMounted } from "@/hooks/use-mounted";
import { MAIN_PHONE_HREF, TELEGRAM_URL, VIBER_URL } from "@/entities/store/model/contacts";

const ContactsWidget = () => {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [showMore, setShowMore] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  const isMobile = useIsSmallScreen(1280);
  const t = useTranslations("a11y");
  const mounted = useMounted();
  const layerClass = floatingLayerClass("contactsButton", pathname);

  // Один і той самий обробник на додавання й зняття: раніше кожен рендер вішав новий, а зняти не міг.
  useEffect(() => {
    const onMouseDown = handleClickOutside(widgetRef, setIsOpen);
    window.addEventListener("mousedown", onMouseDown);
    return () => window.removeEventListener("mousedown", onMouseDown);
  }, []);

  useEffect(() => {
    if (window.scrollY > 200) {
      dispatch(handleIsShowScrollUp(true));
    } else {
      dispatch(handleIsShowScrollUp(false));
    }
  }, [isOpen, dispatch]);

  // Портал — віджет вставляється напряму в body
  const widget = (
    <>
      {/* Фон */}
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(false);
        }}
        className={cn(
          "fixed w-full h-full left-0 top-0 bg-[#00000066] z-[35] opacity-0 pointer-events-none transform transition-opacity duration-300",
          {
            "opacity-100 pointer-events-auto": isOpen,
          }
        )}
      ></div>

      {/* Сам віджет */}
      <div
        className={cn(
          // Над шапкою (z-30), але під шторками й діалогами (z-50) — інакше кнопка лягала на «Оформити».
          "fixed right-8 lg:bottom-14 flex flex-col items-end gap-4 z-40",
          hasBottomNav(pageKind(pathname)) ? "bottom-20" : "bottom-16",
          HIDE_FLOATING_ON_SCROLL,
          layerClass
        )}
        ref={widgetRef}
      >
        <div
          className={cn(
            "flex flex-col items-end gap-3 transform transition-all duration-300",
            {
              "opacity-0 translate-y-10 pointer-events-none": !isOpen,
              "opacity-100 translate-y-0": isOpen,
            }
          )}
        >
          {/* Viber */}
          <Link
            aria-label="Написати у Viber"
            href={VIBER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group relative max-w-max flex items-center justify-end",
              { hidden: !isOpen }
            )}
            onMouseLeave={() => setShowMore("")}
          >
            <div
              className={cn(
                "flex items-center gap-2 max-w-max overflow-hidden rounded-lg transform transition-all p-1 pl-3",
                { "bg-white": showMore === "viber" || isMobile }
              )}
            >
              <span
                className={cn("transition-opacity duration-300", {
                  "opacity-100 pointer-events-auto":
                    showMore === "viber" || isMobile,
                  "opacity-0 pointer-events-none":
                    showMore !== "viber" && !isMobile,
                })}
              >
                Viber
              </span>
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/images/viber.svg"
                  fill
                  objectFit="cover"
                  alt="Viber logo"
                  onMouseEnter={() => setShowMore("viber")}
                />
              </div>
            </div>
          </Link>

          {/* Telegram */}
          <Link
            aria-label="Написати у Telegram"
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group relative max-w-max flex items-center justify-end",
              { hidden: !isOpen }
            )}
            onMouseLeave={() => setShowMore("")}
          >
            <div
              className={cn(
                "flex items-center gap-2 max-w-max overflow-hidden rounded-lg transform transition-all p-1 pl-3",
                { "bg-white": showMore === "telegram" || isMobile }
              )}
            >
              <span
                className={cn("transition-opacity duration-300", {
                  "opacity-100 pointer-events-auto":
                    showMore === "telegram" || isMobile,
                  "opacity-0 pointer-events-none":
                    showMore !== "telegram" && !isMobile,
                })}
              >
                Telegram
              </span>
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image
                  src="/images/telegram-icon.svg"
                  fill
                  objectFit="cover"
                  alt="Telegram logo"
                  onMouseEnter={() => setShowMore("telegram")}
                />
              </div>
            </div>
          </Link>

          {/* CallMe */}
          <CallMe
            isOpen={isOpen}
            setShowMore={setShowMore}
            showMore={showMore}
            setIsOpen={setIsOpen}
          />

          {/* Телефон */}
          <Link
            href={MAIN_PHONE_HREF}
            className={cn("group relative max-w-max flex items-center", {
              hidden: !isOpen,
            })}
            onMouseLeave={() => setShowMore("")}
          >
            <div
              className={cn(
                "flex items-center gap-2 max-w-max overflow-hidden rounded-lg transform transition-all p-1 pl-3",
                { "bg-white": showMore === "phone" || isMobile }
              )}
            >
              <span
                className={cn("transition-opacity duration-300", {
                  "opacity-100 pointer-events-auto":
                    showMore === "phone" || isMobile,
                  "opacity-0 pointer-events-none":
                    showMore !== "phone" && !isMobile,
                })}
              >
                (067) 383 42-83
              </span>
              <div
                className="h-12 w-12 p-3 bg-[#15b76c] rounded-full flex items-center justify-center transition-colors duration-300 group-hover:bg-[#13a25f]"
                onMouseEnter={() => setShowMore("phone")}
              >
                <Phone stroke="#fff" />
              </div>
            </div>
          </Link>
        </div>

        <Button
          aria-label={isOpen ? t("close") : t("openChat")}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            "p-3 rounded-full shadow-2xl border-none h-12 w-12 bg-[#c0092a] flex items-center justify-center group hover:bg-[#ffffff] transition-all duration-300",
            {
              "bg-[#ffffff]": isOpen,
              "pulse-wave": !isOpen,
            }
          )}
        >
          {isOpen ? (
            <X stroke="#929292" />
          ) : (
            <MessagesSquareIcon className="group-hover:stroke-[#c0092a]" />
          )}
        </Button>
      </div>
    </>
  );

  // typeof window дає null на сервері, але портал на першому клієнтському
  // рендері — розбіжність гідратації (#418) на кожній сторінці.
  if (!mounted || layerClass === null) return null;
  return createPortal(widget, document.body);
};

export default ContactsWidget;
