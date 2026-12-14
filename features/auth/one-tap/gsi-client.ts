const SCRIPT_SRC = "https://accounts.google.com/gsi/client";

interface OneTapOptions {
  client_id: string;
  callback: (response: { credential: string }) => void;
  auto_select: boolean;
  cancel_on_tap_outside: boolean;
  context: "signin";
  itp_support: boolean;
  use_fedcm_for_prompt: boolean;
}

export interface GoogleIdentity {
  initialize: (options: OneTapOptions) => void;
  prompt: () => void;
  cancel: () => void;
}

type GsiWindow = Window & { google?: { accounts?: { id?: GoogleIdentity } } };

let loading: Promise<GoogleIdentity> | null = null;

/** Google Identity Services, loaded once per page however many times it is asked for. */
export function loadGoogleIdentity(): Promise<GoogleIdentity> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      const identity = (window as GsiWindow).google?.accounts?.id;
      if (identity) resolve(identity);
      else reject(new Error("Google Identity Services did not start"));
    };
    script.onerror = () => {
      // Blocked or offline: the next page may try again.
      loading = null;
      reject(new Error("Google Identity Services did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}
