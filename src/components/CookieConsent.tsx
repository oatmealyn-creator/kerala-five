import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { readConsent, saveConsent } from "../utils/cookies";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [configuring, setConfiguring] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [analytics, setAnalytics] = useState(true);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setPreferences(existing.preferences);
      setAnalytics(existing.analytics);
    }

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail) {
        setVisible(true);
      } else {
        setPreferences(Boolean(detail.preferences));
        setAnalytics(Boolean(detail.analytics));
        setVisible(false);
      }
    };

    const onOpenSettings = () => {
      const current = readConsent();
      if (current) {
        setPreferences(current.preferences);
        setAnalytics(current.analytics);
      }
      setConfiguring(true);
      setVisible(true);
    };

    window.addEventListener("malabar:consent-updated", onUpdated);
    window.addEventListener("malabar:open-cookie-settings", onOpenSettings);
    return () => {
      window.removeEventListener("malabar:consent-updated", onUpdated);
      window.removeEventListener("malabar:open-cookie-settings", onOpenSettings);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {visible && (
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="cookie-banner glass-panel"
            role="dialog"
            aria-label="Cookie preferences"
          >
            <div className="cookie-head">
              <span className="mono accent">COOKIE & PRIVACY LEDGER</span>
              <a href="/privacy" className="mono cookie-policy-link">
                Privacy Policy ↗
              </a>
            </div>

            <p className="cookie-copy">
              This site uses first-party cookies to store your consent choice, remember Dusk /
              Parchment mode, and count local visits—never third-party ad trackers.
            </p>

            {configuring && (
              <div className="cookie-toggles">
                <div className="toggle-row">
                  <div>
                    <strong>Essential Consent</strong>
                    <span className="mono">Always active · Stores choice</span>
                  </div>
                  <span className="mono accent">ON</span>
                </div>

                <label className="toggle-row is-clickable">
                  <div>
                    <strong>Preferences (`malabar_theme`, `malabar_last_stop`)</strong>
                    <span className="mono">Remembers theme & last viewed stop</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences}
                    onChange={(e) => setPreferences(e.target.checked)}
                  />
                </label>

                <label className="toggle-row is-clickable">
                  <div>
                    <strong>Local Telemetry (`malabar_visits`)</strong>
                    <span className="mono">First-party visit counter only</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                  />
                </label>
              </div>
            )}

            <div className="cookie-actions">
              <button
                type="button"
                className="ck-btn primary"
                onClick={() => {
                  saveConsent({ preferences: true, analytics: true });
                  setVisible(false);
                }}
              >
                Accept All
              </button>

              {configuring ? (
                <button
                  type="button"
                  className="ck-btn"
                  onClick={() => {
                    saveConsent({ preferences, analytics });
                    setVisible(false);
                  }}
                >
                  Save Choices
                </button>
              ) : (
                <button
                  type="button"
                  className="ck-btn"
                  onClick={() => setConfiguring(true)}
                >
                  Preferences
                </button>
              )}

              <button
                type="button"
                className="ck-btn ghost"
                onClick={() => {
                  saveConsent({ preferences: false, analytics: false });
                  setVisible(false);
                }}
              >
                Essential Only
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
