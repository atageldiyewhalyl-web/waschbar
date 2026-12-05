"use client";

import { useState } from "react";
import styles from "./page.module.css";

// There is no lead backend on the site yet, so the form builds a pre-filled e-mail
// to info@waschbar.eu. Nothing is stored or sent by the website itself.
const EMAIL = "info@waschbar.eu";

export function EnquiryForm({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const [opened, setOpened] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `Anfrage Firmenkarte – ${get("company") || "Unternehmen"}`;
    const body = [
      "Guten Tag,",
      "",
      "wir interessieren uns für die Waschbar Firmenkarte und bitten um ein persönliches Angebot.",
      "",
      `Unternehmen: ${get("company")}`,
      `Branche: ${get("industry")}`,
      `Standort: ${get("location")}`,
      `Wäschemenge pro Woche (ca.): ${get("volume")}`,
      `Ansprechpartner/in: ${get("name")}`,
      `Telefon: ${get("phone")}`,
      "",
      get("message") ? `Nachricht: ${get("message")}` : "",
      "",
      "Viele Grüße",
    ]
      .filter((line, i, all) => !(line === "" && all[i - 1] === ""))
      .join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.formGrid}>
        <label className={styles.field}>
          <span>Unternehmen *</span>
          <input name="company" required autoComplete="organization" placeholder="z. B. Hotel am Rhein" />
        </label>
        <label className={styles.field}>
          <span>Branche *</span>
          <select name="industry" required defaultValue="">
            <option value="" disabled>
              Bitte wählen
            </option>
            <option>Gastronomie & Café</option>
            <option>Hotel, Pension & Ferienwohnung</option>
            <option>Friseur, Kosmetik & Physio</option>
            <option>Handwerk & Montage</option>
            <option>Pflege & Praxis</option>
            <option>Sportverein & Fitness</option>
            <option>Andere Branche</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Standort *</span>
          <select name="location" required defaultValue="">
            <option value="" disabled>
              Bitte wählen
            </option>
            <option>Ludwigshafen</option>
            <option>Heidelberg</option>
            <option>Beide Standorte</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Wäschemenge pro Woche</span>
          <select name="volume" defaultValue="Noch unklar">
            <option>Noch unklar</option>
            <option>bis 5 Maschinen</option>
            <option>5 bis 15 Maschinen</option>
            <option>mehr als 15 Maschinen</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Ansprechpartner/in *</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className={styles.field}>
          <span>Telefon</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className={`${styles.field} ${styles.fieldWide}`}>
          <span>Nachricht</span>
          <textarea name="message" rows={4} placeholder="Was möchten Sie waschen, und wie oft?" />
        </label>
      </div>

      <div className={styles.formActions}>
        <button className={styles.submit} type="submit">
          Angebot per E-Mail anfragen
        </button>
        <a className={styles.formPhone} href={`tel:${phoneHref}`}>
          oder anrufen: <strong>{phone}</strong>
        </a>
      </div>
      <p className={styles.formNote} role="status">
        {opened
          ? `Ihr E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreiben Sie uns direkt an ${EMAIL}.`
          : `Der Button öffnet Ihr E-Mail-Programm mit einer fertigen Nachricht an ${EMAIL}. Die Website speichert keine Daten.`}
      </p>
    </form>
  );
}
