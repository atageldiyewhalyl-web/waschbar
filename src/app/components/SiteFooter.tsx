import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { GoogleLogo } from "./GoogleLogo";
import { contactInfo, locations, socialLinks } from "../data/site-data";
import { ConsentSettingsButton } from "./ConsentSettingsButton";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Logo light />
        <p>
          Moderne Selbstbedienungs-Waschsalons in Heidelberg und
          Ludwigshafen. Sauber, schnell und einfach.
        </p>
        <div className="socials" aria-label="Social Links">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Waschbar auf Instagram"
          >
            <Icon name="instagram" />
          </a>
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Waschbar auf Facebook"
          >
            <Icon name="facebook" />
          </a>
          <a
            href={locations[0].mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Waschbar auf Google Maps öffnen"
          >
            <GoogleLogo />
          </a>
        </div>
      </div>
      <div>
        <h2>Navigation</h2>
        <Link href="/#standorte">Standorte</Link>
        <Link href="/heidelberg">Waschbar Heidelberg</Link>
        <Link href="/ludwigshafen">Waschbar Ludwigshafen</Link>
        <Link href="/#preise">Preise</Link>
        <Link href="/rabattkarte">Mitgliedskarte</Link>
        <Link href="/firmenkarte">Firmenkarte</Link>
        <Link href="/#ausstattung">Ausstattung</Link>
        <Link href="/#bewertungen">Bewertungen</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/ratgeber">Ratgeber</Link>
      </div>
      <div>
        <h2>Service</h2>
        <Link href="/#faq">Häufige Fragen</Link>
        <Link href="/#preise">Preise</Link>
        <Link href="/rabattkarte">Mitgliedskarte</Link>
        <Link href="/firmenkarte">Für Unternehmen</Link>
        <Link href="/#ausstattung">Pet Station</Link>
        <Link href="/#ausstattung">Cleaning Station</Link>
      </div>
      <div>
        <h2>Kontakt</h2>
        <p>Heidelberg: Rohrbacher Str. 83-85</p>
        <p>Ludwigshafen: Prinzregentenstraße 60</p>
        <p>Täglich 06:00 - 24:00 Uhr</p>
        <p>
          <a href={`tel:${contactInfo.phoneHref}`}>{contactInfo.phone}</a>
        </p>
        <p>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
        </p>
      </div>
      <form className="newsletter">
        <h2>Bleib informiert!</h2>
        <p>Erhalte News und Aktionen rund um Waschbar.</p>
        <label>
          <span>E-Mail-Adresse</span>
          <input type="email" placeholder="Deine E-Mail-Adresse" />
          <button type="submit" aria-label="Newsletter abonnieren">
            <Icon name="mail" />
          </button>
        </label>
      </form>

      <div className="footer-legal">
        <p>© {new Date().getFullYear()} Waschbar. Alle Rechte vorbehalten.</p>
        <a
          className="footer-credit"
          href="https://nuell-agentur.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Site made by nüll. – Agentur für Webdesign und Online-Marketing"
        >
          <span>Site made by</span>
          <Image
            src="/images/null-logo-white.png"
            alt=""
            width={360}
            height={138}
          />
        </a>
        <nav aria-label="Rechtliches">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <ConsentSettingsButton />
        </nav>
      </div>
    </footer>
  );
}
