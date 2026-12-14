"use client";

import { useGoogleOneTap } from "./use-google-one-tap";
import { OneTapPhoneSheet } from "./one-tap-phone-sheet";

/** Google's own «Продовжити як …» window for guests; ours appears only when the phone is still owed. */
export const GoogleOneTap = () => {
  const { phoneFor, finishPhone, skipPhone } = useGoogleOneTap();
  if (phoneFor === null) return null;
  return <OneTapPhoneSheet name={phoneFor} onDone={finishPhone} onClose={skipPhone} />;
};
