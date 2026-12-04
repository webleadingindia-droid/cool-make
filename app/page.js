import Countdown from "@/components/Countdown";
import NotifyForm from "@/components/NotifyForm";
import { siteConfig } from "@/lib/config";

export default function Home() {
  return (
    <main className="page">
      <header className="top">
        <span className="brand">{siteConfig.brand}</span>
        <a className="contact" href={`mailto:${siteConfig.contactEmail}`}>
          {siteConfig.contactEmail}
        </a>
      </header>

      <section className="hero">
        <h1>{siteConfig.headline}</h1>
        <p className="lead">{siteConfig.subheadline}</p>

        <Countdown
          launchDate={siteConfig.launchDate}
          launchedMessage={siteConfig.launchedMessage}
        />

        <NotifyForm
          placeholder={siteConfig.form.placeholder}
          button={siteConfig.form.button}
          success={siteConfig.form.success}
        />
      </section>

      <footer className="bottom">
        <span>
          &copy; {new Date().getFullYear()} {siteConfig.brand}
        </span>
        <nav aria-label="Social links">
          {siteConfig.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
