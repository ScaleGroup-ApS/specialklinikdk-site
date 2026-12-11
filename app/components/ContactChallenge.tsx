import { mountAltcha } from "./altcha-widget";
import { mountCap } from "./cap-widget";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { localeFromPath } from "~/lib/i18n";

// Visible challenge copy per locale. The widget itself is third-party; only our
// surrounding status/error text is translated.
const CC_UI = {
  da: {
    confirm: "Bekræft venligst, at du ikke er en robot.",
    noscript:
      "Aktivér JavaScript for at sende formularen, eller kontakt os via telefon eller e-mail.",
    failed: "Kontrollen kunne ikke indlæses.",
    retry: "Prøv igen",
  },
  en: {
    confirm: "Please confirm that you are not a robot.",
    noscript:
      "Enable JavaScript to send the form, or contact us by phone or email.",
    failed: "The verification could not be loaded.",
    retry: "Try again",
  },
  sv: {
    confirm: "Bekräfta att du inte är en robot.",
    noscript:
      "Aktivera JavaScript för att skicka formuläret, eller kontakta oss via telefon eller e-post.",
    failed: "Kontrollen kunde inte läsas in.",
    retry: "Försök igen",
  },
} as const;

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    contactTurnstileReady?: () => void;
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<void> | undefined;
function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = window.setTimeout(fail, 15000);
    function fail() {
      window.clearTimeout(timeout);
      script.remove();
      scriptPromise = undefined;
      reject(new Error("Challenge unavailable"));
    }
    window.contactTurnstileReady = () => {
      window.clearTimeout(timeout);
      resolve();
    };
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=contactTurnstileReady";
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return scriptPromise;
}

type Props = {
  provider?: string;
  baseUrl?: string | null;
  siteKey?: string | null;
  resetKey?: number;
  error?: string;
  onToken?: (token: string) => void;
  onHoneypot?: (value: string) => void;
};

export function ContactChallenge({
  provider = "turnstile",
  baseUrl,
  siteKey,
  resetKey = 0,
  error,
  onToken,
  onHoneypot,
}: Props) {
  const ccLocale = localeFromPath(useLocation().pathname);
  const cc = ccLocale === "en" ? CC_UI.en : ccLocale === "sv" ? CC_UI.sv : CC_UI.da;
  const holder = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  callback.current = onToken;
  const [token, setToken] = useState("");
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;
    let widget: string | undefined;
    let removeSelfHosted: (() => void) | undefined;
    const update = (value: string) => {
      if (cancelled) return;
      setToken(value);
      callback.current?.(value);
    };
    update("");
    setFailed(false);
    if ((provider === "cap" || provider === "altcha") && holder.current) {
      void (provider === "altcha" ? mountAltcha : mountCap)(
        holder.current,
        siteKey,
        baseUrl,
        (value) => {
          update(value);
          if (!cancelled && value) setFailed(false);
        },
        () => {
          update("");
          if (!cancelled) setFailed(true);
        },
      )
        .then((remove) => {
          if (cancelled) remove();
          else removeSelfHosted = remove;
        })
        .catch(() => {
          if (!cancelled) setFailed(true);
        });
      return () => {
        cancelled = true;
        removeSelfHosted?.();
      };
    }
    if (provider !== "turnstile") {
      setFailed(true);
      return;
    }
    void loadScript()
      .then(() => {
        if (cancelled || !holder.current || !window.turnstile) return;
        widget = window.turnstile.render(holder.current, {
          sitekey: siteKey,
          action: "contact",
          size: holder.current.clientWidth < 300 ? "compact" : "normal",
          "response-field": false,
          callback: (value: string) => {
            update(value);
            setFailed(false);
          },
          "expired-callback": () => update(""),
          "timeout-callback": () => {
            update("");
            setFailed(true);
          },
          "error-callback": () => {
            update("");
            setFailed(true);
          },
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      if (widget !== undefined) window.turnstile?.remove(widget);
    };
  }, [provider, baseUrl, siteKey, resetKey, attempt]);

  return (
    <div
      style={{
        display: siteKey || error || failed ? "block" : "contents",
        gridColumn: "1 / -1",
        flexBasis: "100%",
        minWidth: 0,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
        }}
      >
        <label>
          Leave this field empty
          <input
            name="contact_website"
            tabIndex={-1}
            autoComplete="off"
            onChange={(event) => onHoneypot?.(event.target.value)}
          />
        </label>
      </div>
      {siteKey && (
        <>
          <div ref={holder} />
          <input type="hidden" name="turnstile_token" value={token} />
          {!token && !failed && (
            <p role="status">{cc.confirm}</p>
          )}
          <noscript>{cc.noscript}</noscript>
        </>
      )}
      {(failed || error) && (
        <p role="alert">
          {error || cc.failed}{" "}
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
          >
            {cc.retry}
          </button>
        </p>
      )}
    </div>
  );
}
