import Reveal from "./Reveal";
export default function SectionHeading({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text?: string; dark?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <span className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {text && <p className={`mt-4 ${dark ? "text-white/65" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}
