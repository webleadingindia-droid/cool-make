"use client";

import { useState } from "react";

export default function NotifyForm({ placeholder, button, success }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(success);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Could not reach the server. Check your connection and try again.");
    }
  }

  return (
    <div className="notify">
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          aria-describedby="form-message"
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Saving..." : button}
        </button>
      </form>
      <p
        id="form-message"
        className={`form-message ${status}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </div>
  );
}
