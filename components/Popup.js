"use client";

import { useEffect, useRef, useState } from "react";

export default function Popup({ brand, status, reopenLabel, children }) {
  const [open, setOpen] = useState(true);
  const closeRef = useRef(null);
  const reopenRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close/reopen ke baad focus sahi jagah le jao (pehli baar skip)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    (open ? closeRef : reopenRef).current?.focus();
  }, [open]);

  return (
    <>
      {open ? (
        <section
          className="popup"
          role="dialog"
          aria-modal="false"
          aria-labelledby="popup-title"
        >
          <div className="popup-bar">
            <span className="status">
              <span className="dot" aria-hidden="true" />
              {status}
            </span>
            <span className="popup-brand">{brand}</span>
            <button
              ref={closeRef}
              type="button"
              className="close"
              onClick={() => setOpen(false)}
              aria-label="Close popup"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="popup-body">{children}</div>
        </section>
      ) : (
        <button
          ref={reopenRef}
          type="button"
          className="reopen"
          onClick={() => setOpen(true)}
        >
          {reopenLabel}
        </button>
      )}
    </>
  );
}
