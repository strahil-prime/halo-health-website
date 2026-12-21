// SR / RU for stakeholder copy that alpha translated (shared-copy.json), rebuilt
// for beta's markup so both teasers read the same. English stays in index.html.
import SHARED from "./shared-copy.json";

const g = (id, l) => SHARED.strings[id]?.[l];
const parts = (html) => [...String(html).matchAll(/<span[^>]*>([^<]*)<\/span>/g)].map((m) => m[1].trim());
const cap = (x) => x.charAt(0).toLocaleUpperCase() + x.slice(1);
const low = (x) => x.charAt(0).toLocaleLowerCase() + x.slice(1);
const dot = (x) => (/[.!?…»“”]$/.test(x) ? x : x + ".");
/** "A. B." -> "A. <em>B.</em>" (split after the first sentence). */
const emSecond = (x) => {
  const i = x.search(/[.!?»“”]\s/);
  return i < 0 ? x : `${x.slice(0, i + 1)} <em>${x.slice(i + 2)}</em>`;
};

export const ALIGNED = {
  statement: (l) => `${g("statement.lead", l)} <em>${g("statement.accent", l)}</em>`,
  begins: (l) => g("statement.soon", l),
  "label.what": (l) => g("what.eyebrow", l),
  "what.title": (l) => {
    const s = g("what.lead", l).split(/(?<=\.)\s+/);
    const second = s[1] || "";
    // emphasise the closing phrase of the second sentence, as in English
    const m = second.match(/^(.*\s)(\S+,\s[^,]*)$/);
    return `${s[0]} ${m ? `${m[1]}<em>${m[2]}</em>` : second}`;
  },
  "what.lead": (l) => g("what.lead", l).split(/(?<=\.)\s+/).slice(2).join(" "),
  "what.body": (l) => g("what.body", l),
  "what.quote": (l) => emSecond(g("quote.text", l)),
  "what.begin": (l) => g("quote.foot", l),
  "span.label": (l) => g("span.eyebrow", l),
  "span.title": (l) => {
    const [a, b] = parts(g("span.title", l));
    return `${a}<br /><em>${b}</em>`;
  },
  "span.c1.p": (l) => g("span.body.1", l),
  "span.c2.p": (l) => g("span.body.2", l),
  "span.c3.p": (l) => g("span.body.3", l),
  "span.surprise": (l) => g("span.surprise", l),
  "span.quiet": (l) => {
    const x = cap(g("span.big", l));
    const i = x.indexOf(", ");
    return i < 0 ? x : `${x.slice(0, i + 1)} <em>${x.slice(i + 2)}</em>`;
  },
  "span.quiet.body": (l) => g("span.side", l).replace(/<br\s*\/?>/g, " "),
  "prev.label": (l) => g("prevention.eyebrow", l),
  "prev.title": (l) => {
    const [a, b] = parts(g("prevention.title", l));
    return `${a} <em>${dot(b)}</em>`;
  },
  "prev.p1": (l) => g("prevention.body.1", l),
  "prev.p2": (l) => g("prevention.body.2", l),
  "team.title": (l) => {
    const [a, b] = parts(g("team.title", l));
    return `${a} ${b}: <em>${low(g("team.belief", l))}</em>`;
  },
  "hint.hover": (l) => (g("team.hint", l).match(/hint-desk">([^<]*)/) || [])[1],
  "hint.tap": (l) => (g("team.hint", l).match(/hint-mob">([^<]*)/) || [])[1],
  "invite.title": (l) => {
    const [a, b] = parts(g("invite.title", l));
    return `${a}<br /><em>${b}</em>`;
  },
};
