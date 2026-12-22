// EN / SR (Latin) / RU. Language comes from ?lang=, else the browser language.
// Nothing is stored (no cookies, no localStorage): the URL carries the choice.
import { BETA } from "./i18n/beta.js";

export const LANGS = ["en", "sr", "ru"];
const LABEL = { en: "EN", sr: "SR", ru: "RU" };
const NAME = { en: "English", sr: "Srpski", ru: "Русский" };

function pick() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS.includes(q)) return q;
  for (const l of navigator.languages || [navigator.language || "en"]) {
    const b = String(l).toLowerCase().split("-")[0];
    if (b === "sr" || b === "sh" || b === "bs" || b === "hr" || b === "me") return "sr";
    if (b === "ru") return "ru";
    if (b === "en") return "en";
  }
  return "en";
}
export const LANG = pick();

// English needs only these shared strings; the full tables load for SR / RU only.
const EN = {
  "team.read": "Read story", "team.readShort": "Read", "team.soon": "Portrait coming soon", "team.portraitOf": "Portrait of {name}",
  "team.close": "Close", "team.members": "Team members", "foot.soon": "Coming soon, with the full website.",
  "signup.error": "Please enter a valid email address.", "lang.label": "Language",
};
export let SHARED = { strings: Object.fromEntries(Object.entries(EN).map(([k, v]) => [k, { en: v }])), team_order: [] };
let ALIGNED = {};
/** Resolves once the tables for the current language are in. */
export const ready =
  LANG === "en"
    ? Promise.resolve()
    : import("./i18n/tables.js").then((m) => { SHARED = m.SHARED; ALIGNED = m.ALIGNED; }).catch(() => undefined);

const table = (id) => BETA[id] || SHARED.strings[id];
export function t(id, vars) {
  const e = table(id);
  let v = e ? e[LANG] || e.en : id;
  if (LANG !== "en" && ALIGNED[id]) {
    try { v = ALIGNED[id](LANG) || v; } catch { /* keep beta's own wording */ }
  }
  if (vars) for (const k in vars) v = v.replaceAll(`{${k}}`, vars[k]);
  return v;
}
export const has = (id) => !!table(id);
export const Q = LANG === "ru" ? ["«", "»"] : LANG === "sr" ? ["„", "”"] : ["“", "”"];

/** Same page in another language (keeps the path, drops the hash). Always explicit,
 *  English included: without ?lang the browser language would win again. */
export const hrefFor = (l) => {
  const u = new URL(location.href);
  u.hash = "";
  u.searchParams.set("lang", l);
  return u.pathname + u.search;
};
/** Internal link that keeps the current language (English too, once it has been chosen). */
const explicit = new URLSearchParams(location.search).has("lang");
const withLang = (href) => {
  if (LANG === "en" && !explicit) return href;
  const u = new URL(href, location.href);
  u.searchParams.set("lang", LANG);
  return u.pathname + u.search + u.hash;
};

/** The language switch: three tiny letters, the current one lit. */
export const switchHTML = (cls = "") =>
  `<nav class="lang ${cls}" aria-label="${t("lang.label")}">${LANGS.map((l) =>
    l === LANG
      ? `<span class="lang__on" aria-current="true" lang="${l}" title="${NAME[l]}">${LABEL[l]}</span>`
      : `<a href="${hrefFor(l)}" hreflang="${l}" lang="${l}" title="${NAME[l]}">${LABEL[l]}</a>`,
  ).join("")}</nav>`;

/** Swap marked copy in the DOM. English is the HTML itself, so EN does no work beyond the switch. */
export function applyDOM(root = document) {
  document.documentElement.lang = LANG === "sr" ? "sr-Latn" : LANG;
  root.querySelectorAll("[data-lang-switch]").forEach((el) => (el.outerHTML = switchHTML(el.dataset.langSwitch || "")));
  // carry the language to the other pages (never touch the switch's own links)
  root.querySelectorAll('a[href^="/privacy/"], a[href^="/imprint/"], a[href="/"]').forEach((a) => {
    if (!a.closest(".lang")) a.setAttribute("href", withLang(a.getAttribute("href")));
  });
  if (LANG === "en") return;
  root.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  root.querySelectorAll("[data-i18n-attr]").forEach((el) =>
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, id] = pair.split("=");
      el.setAttribute(attr.trim(), t(id.trim()));
    }),
  );
  const title = document.querySelector("[data-i18n-title]");
  if (title) document.title = t(title.dataset.i18nTitle);
  const desc = document.querySelector('meta[name="description"][data-i18n-content]');
  if (desc) desc.setAttribute("content", t(desc.dataset.i18nContent));
}
