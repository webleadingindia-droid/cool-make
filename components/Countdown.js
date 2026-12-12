"use client";

import { useEffect, useState } from "react";

function getParts(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ launchDate, launchedMessage }) {
  const target = new Date(launchDate).getTime();
  const [parts, setParts] = useState(null);

  useEffect(() => {
    setParts(getParts(target));
    const id = setInterval(() => setParts(getParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (parts?.done) {
    return <p className="launched">{launchedMessage}</p>;
  }

  const items = [
    { label: "days", value: parts ? String(parts.days) : "--" },
    { label: "hours", value: parts ? pad(parts.hours) : "--" },
    { label: "minutes", value: parts ? pad(parts.minutes) : "--" },
    { label: "seconds", value: parts ? pad(parts.seconds) : "--" },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until launch">
      {items.map((item) => (
        <div className="unit" key={item.label}>
          <span className="digits">{item.value}</span>
          <span className="unit-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
