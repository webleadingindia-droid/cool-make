import Countdown from "@/components/Countdown";
import NotifyForm from "@/components/NotifyForm";
import Popup from "@/components/Popup";
import { siteConfig } from "@/lib/config";

export default function Home() {
  return (
    <main className="stage">
      <div className="bg-word" aria-hidden="true">
        {siteConfig.brand}
      </div>

      <Popup
        brand={siteConfig.brand}
        status={siteConfig.status}
        reopenLabel={siteConfig.reopenLabel}
      >
        <h1 id="popup-title">{siteConfig.headline}</h1>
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

        <footer className="popup-foot">
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
          <nav aria-label="Social links">
            {siteConfig.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
        </footer>
      </Popup>
    </main>
  );
}
