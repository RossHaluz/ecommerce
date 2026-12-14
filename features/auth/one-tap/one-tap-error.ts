import { AuthRequestError } from "../api/auth-api";

/** Message key under `auth` for a failed «Продовжити як …»: the e-mail clash needs its own words, the rest is Google's. */
export const oneTapErrorKey = (error: unknown) =>
  error instanceof AuthRequestError && error.failure.reason === "email_taken"
    ? "googleErrors.email_taken"
    : "googleErrors.google";
