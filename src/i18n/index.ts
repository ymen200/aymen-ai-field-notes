import { useRouterState } from "@tanstack/react-router";

export type Lang = "en" | "fr";
export type Dictionary = Record<string, string>;

type Translate = {
  (text: string): string;
  (text: string | undefined): string | undefined;
};

/** The language lives in the URL (?lang=fr); English is the default. */
export function useLang(): Lang {
  return useRouterState({
    select: (state) =>
      (state.location.search as Record<string, unknown>)["lang"] === "fr" ? "fr" : "en",
  });
}

function recordMiss(text: string) {
  if (!import.meta.env.DEV || typeof window === "undefined") return;
  const store = window as unknown as { __i18nMisses?: Set<string> };
  (store.__i18nMisses ??= new Set()).add(text);
}

/** Returns t(english): the French entry of `dictionary` in French, the English text otherwise. */
export function useT(dictionary: Dictionary): Translate {
  const lang = useLang();
  return ((text: string | undefined) => {
    if (lang === "en" || text === undefined) return text;
    const translated = dictionary[text];
    if (translated === undefined) recordMiss(text);
    return translated ?? text;
  }) as Translate;
}
