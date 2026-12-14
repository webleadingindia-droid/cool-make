import Link from "next/link";
import type { ReactNode } from "react";
import { phoneHref } from "@/lib/site";

type Vars = { email?: string; phone?: string };

/** Tiny formatter: [text](/link) becomes a link, {email} and {phone} become contact links. */
export function RichText({ text, vars, className = "text-brand underline" }: { text: string; vars?: Vars; className?: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\{(email|phone)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      out.push(/^(https?:|mailto:|tel:)/.test(href)
        ? <a key={i++} className={className} href={href}>{m[1]}</a>
        : <Link key={i++} className={className} href={href}>{m[1]}</Link>);
    } else if (m[3] === "email" && vars?.email) {
      out.push(<a key={i++} className={className} href={`mailto:${vars.email}`}>{vars.email}</a>);
    } else if (m[3] === "phone" && vars?.phone) {
      out.push(<a key={i++} className={className} href={phoneHref(vars.phone)}>{vars.phone}</a>);
    } else {
      out.push(m[0]);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** Splits text on blank lines into paragraphs. */
export const paragraphs = (s: string) => s.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
