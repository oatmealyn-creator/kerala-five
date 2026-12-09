import React, { useEffect, useState } from "react";
import {
  clearAllOptionalCookies,
  listAllCookies,
  readConsent,
  saveConsent,
  type ConsentState
} from "../utils/cookies";

export default function PrivacyLedger() {
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [cookies, setCookies] = useState<Array<{ name: string; value: string }>>([]);

  const refresh = () => {
    setConsent(readConsent());
    setCookies(listAllCookies());
  };

  useEffect(() => {
    refresh();
    window.addEventListener("malabar:consent-updated", refresh);
    return () => window.removeEventListener("malabar:consent-updated", refresh);
  }, []);

  return (
    <div className="ledger-box glass-panel">
      <div className="ledger-head">
        <div>
          <span className="mono accent">LIVE COOKIE INSPECTOR</span>
          <h2 className="serif ledger-title">Active Browser Cookies</h2>
        </div>

        <div className="ledger-actions">
          <button
            type="button"
            className="ck-btn primary"
            onClick={() => {
              saveConsent({ preferences: true, analytics: true });
              refresh();
            }}
          >
            Enable All Cookies
          </button>
          <button
            type="button"
            className="ck-btn"
            onClick={() => window.dispatchEvent(new CustomEvent("malabar:open-cookie-settings"))}
          >
            Edit Preferences
          </button>
          <button
            type="button"
            className="ck-btn ghost"
            onClick={() => {
              clearAllOptionalCookies();
              refresh();
            }}
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="ledger-status">
        <span className="mono">
          Consent Status:{" "}
          <strong className="accent">
            {consent
              ? `Saved (Preferences: ${consent.preferences ? "ON" : "OFF"} · Analytics: ${consent.analytics ? "ON" : "OFF"})`
              : "Not yet chosen"}
          </strong>
        </span>
      </div>

      {cookies.length === 0 ? (
        <p className="ledger-empty">No first-party cookies are currently stored in this browser.</p>
      ) : (
        <div className="cookie-table">
          {cookies.map((c) => (
            <div key={c.name} className="cookie-row">
              <span className="mono accent">{c.name}</span>
              <code className="cookie-val">{c.value}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
