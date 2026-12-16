"use client";

import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { usePathname, useRouter } from "@/i18n/routing";
import { useSession } from "@/features/account";
import { trackEvent } from "@/lib/analytics/gtag";
import { mayInterrupt } from "@/lib/prompts/may-interrupt";
import { signInWithGoogleCredential } from "../api/auth-api";
import { SESSION_DAYS } from "../model/session-days";
import { loadGoogleIdentity } from "./gsi-client";
import { oneTapErrorKey } from "./one-tap-error";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;

/**
 * Offers «Продовжити як …» to a guest once per page load; Google itself pauses it for a while after ✕.
 * `phoneFor` is the Google name while the phone step is still owed, as after the Google button.
 */
export function useGoogleOneTap() {
  const t = useTranslations("auth");
  const router = useRouter();
  const { signIn } = useSession();
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [phoneFor, setPhoneFor] = useState<string | null>(null);

  const welcome = () => {
    toast.success(t("signedIn"));
    // Server-rendered parts (checkout form, account) read the new cookie only on a fresh render.
    router.refresh();
  };

  const onCredential = (credential: string) =>
    signInWithGoogleCredential(credential)
      .then(({ token, needsPhone, name }) => {
        signIn(token, { days: SESSION_DAYS });
        trackEvent("login", { method: "google_one_tap" });
        if (needsPhone) setPhoneFor(name);
        else welcome();
      })
      .catch((error) => toast.error(t(oneTapErrorKey(error))));

  // Google keeps the first callback it was given; this ref lets it reach the current one.
  const credentialHandler = useRef(onCredential);
  credentialHandler.current = onCredential;

  // Google's script arrives later; by then the visitor may already be on a product page.
  const currentPath = useRef(pathname);
  currentPath.current = pathname;
  const cancelPrompt = useRef(() => {});

  useEffect(() => {
    if (!CLIENT_ID || Cookies.get("token") || !mayInterrupt(firstPath)) return;
    let cancelled = false;

    loadGoogleIdentity()
      .then((identity) => {
        if (cancelled || !mayInterrupt(currentPath.current)) return;
        identity.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => credentialHandler.current(credential),
          auto_select: false,
          cancel_on_tap_outside: false,
          context: "signin",
          itp_support: true,
          use_fedcm_for_prompt: true,
        });
        identity.prompt();
        cancelPrompt.current = identity.cancel;
      })
      // Blocked by an extension or offline: the shop works the same without it.
      .catch(() => {});

    return () => {
      cancelled = true;
      cancelPrompt.current();
    };
  }, [firstPath]);

  // A prompt opened on a listing must not follow the buyer onto the product or checkout page.
  useEffect(() => {
    if (!mayInterrupt(pathname)) cancelPrompt.current();
  }, [pathname]);

  const finishPhone = () => {
    setPhoneFor(null);
    welcome();
  };

  // Closed without a phone: still signed in; checkout asks for the phone anyway.
  const skipPhone = () => {
    setPhoneFor(null);
    router.refresh();
  };

  return { phoneFor, finishPhone, skipPhone };
}
