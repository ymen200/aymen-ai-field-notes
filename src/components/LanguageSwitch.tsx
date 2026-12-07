import { Link } from "@tanstack/react-router";

import { useLang } from "@/i18n";

export function LanguageSwitch() {
  const lang = useLang();
  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={lang === "fr" ? "Langue du site" : "Site language"}
    >
      <Link
        to="."
        search={{ lang: "en" }}
        resetScroll={false}
        hrefLang="en"
        aria-label="English"
        aria-current={lang === "en" ? "true" : undefined}
      >
        EN
      </Link>
      <Link
        to="."
        search={{ lang: "fr" }}
        resetScroll={false}
        hrefLang="fr"
        aria-label="Français"
        aria-current={lang === "fr" ? "true" : undefined}
      >
        FR
      </Link>
    </div>
  );
}
