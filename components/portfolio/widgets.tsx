"use client";

import { useEffect, useState } from "react";

export function Tagline({ lines }: { lines: readonly string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % lines.length), 3200);
    return () => window.clearInterval(id);
  }, [lines.length]);
  return <p className="tagline" key={index}>{lines[index]}</p>;
}

export function SydneyClock() {
  const [label, setLabel] = useState("Sydney time");
  useEffect(() => {
    const update = () => setLabel(formatSydney(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{label}</span>;
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      aria-label={copied ? "Email copied" : "Copy email address"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function formatSydney(now: Date) {
  const timeZone = "Australia/Sydney";
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  const target = zoneOffset(now, timeZone);
  const viewer = -now.getTimezoneOffset();
  const delta = Math.abs(target - viewer) / 60;
  const diff = delta < 1 ? "same time" : `${Math.floor(delta)}h ${target > viewer ? "ahead" : "behind"}`;
  return `${time} // ${diff}`;
}

function zoneOffset(now: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(now);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  const asUTC = Date.UTC(read("year"), read("month") - 1, read("day"), read("hour") % 24, read("minute"), read("second"));
  return Math.round((asUTC - now.getTime()) / 60000);
}
