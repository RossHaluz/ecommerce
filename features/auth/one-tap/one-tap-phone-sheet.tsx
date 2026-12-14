"use client";

import { useTranslations } from "next-intl";
import { attachPhone } from "../api/auth-api";
import { usePhoneLogin, type LoginStep } from "../hooks/use-phone-login";
import { AddPhoneMergeNote } from "../components/add-phone-merge-note";
import { LoginFrame } from "../components/login-frame";
import { LoginPhoneStep } from "../components/login-phone-step";
import { LoginSteps } from "../components/login-steps";

const TITLE: Record<LoginStep, string> = { phone: "addPhoneTitle", code: "codeTitle", name: "nameTitle" };

interface OneTapPhoneSheetProps {
  /** The name Google gave, for «✓ Вхід через Google · …». */
  name: string;
  onDone: () => void;
  onClose: () => void;
}

/** «Останній крок — ваш телефон» after «Продовжити як …», in the login window rather than on its own page. */
export const OneTapPhoneSheet = ({ name, onDone, onClose }: OneTapPhoneSheetProps) => {
  const t = useTranslations("auth");
  const login = usePhoneLogin(onDone, attachPhone);
  const onPhoneStep = login.step === "phone";

  return (
    <LoginFrame
      open
      onOpenChange={(open) => !open && onClose()}
      title={t(TITLE[login.step])}
      lead={onPhoneStep ? t("addPhoneLead") : undefined}
      badge={onPhoneStep ? (name ? t("addPhoneBadge", { name }) : t("addPhoneBadgeNoName")) : undefined}
    >
      {onPhoneStep ? (
        <>
          <LoginPhoneStep {...login} />
          <AddPhoneMergeNote />
        </>
      ) : (
        <LoginSteps login={login} />
      )}
    </LoginFrame>
  );
};
