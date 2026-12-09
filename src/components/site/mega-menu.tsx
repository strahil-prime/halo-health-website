'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { photos, type PhotoKey } from '@/assets/photos';
import { ArrowRight } from '@/components/brand/icons';
import { SmartLink } from '@/components/brand/smart-link';
import { useLocale } from '@/components/site/locale-provider';
import { home } from '@/content/home';
import { articles } from '@/content/journal';
import type { Locale } from '@/lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

interface MenuItem {
  title: string;
  line: string;
  href: string;
  photo: PhotoKey;
}

interface Menu {
  items: MenuItem[];
  more: { label: string; href: string };
  /** Two columns for longer lists. */
  wide?: boolean;
}

/** Programme icon on its blurred card colour (Figma section 191:5212, small-size icons). */
const programmeThumbs: PhotoKey[] = [
  'nav-prog-metabolic',
  'nav-prog-heart',
  'nav-prog-sleep',
  'nav-prog-strength',
];
const stepThumbs: PhotoKey[] = [
  'journal-assessment',
  'hl-how-it-works',
  'found-nourish',
  'journal-walking',
];
const stepIds = ['assess', 'understand', 'plan', 'live'];
const orgThumbs: PhotoKey[] = [
  'organisations',
  'elder-mountain',
  'team-clinic',
];
const roleIds = ['physician', 'coach', 'navigator'];

/** Submenus for the desktop navigation, keyed by the nav item's href. */
export function menusFor(
  lang: Locale,
  cta: {
    allProgrammes: string;
    allArticles: string;
    explore: string;
    meetTeam: string;
    howItWorks: string;
  },
): Record<string, Menu> {
  const h = home[lang];
  return {
    '/programmes': {
      wide: true,
      items: h.programmes.items.slice(1).map((p, i) => ({
        title: p.name,
        line: p.line,
        href: p.href,
        photo: programmeThumbs[i] ?? 'prog-heart',
      })),
      more: { label: cta.allProgrammes, href: '/programmes' },
    },
    '/how-it-works': {
      wide: true,
      items: h.steps.items.map((s, i) => ({
        title: s.name,
        line: s.tag,
        href: `/how-it-works#${stepIds[i]}`,
        photo: stepThumbs[i] ?? 'hl-how-it-works',
      })),
      more: { label: cta.howItWorks, href: '/how-it-works' },
    },
    '/care-team': {
      items: h.team.members.slice(0, 3).map((m, i) => ({
        title: m.name,
        line: m.role,
        href: `/care-team#${roleIds[i]}`,
        photo: m.photo,
      })),
      more: { label: cta.meetTeam, href: '/care-team' },
    },
    '/organisations': {
      items: h.organisations.cards.map((c, i) => ({
        title: c.name,
        line: c.body,
        href: c.href,
        photo: orgThumbs[i] ?? 'organisations',
      })),
      more: { label: cta.explore, href: '/organisations' },
    },
    '/journal': {
      items: articles.slice(0, 3).map((a) => ({
        title: a.title,
        line: `${a.category} · ${a.minutes} min`,
        href: `/journal/${a.slug}`,
        photo: a.photo,
      })),
      more: { label: cta.allArticles, href: '/journal' },
    },
  };
}

/**
 * The dropdown under the floating header. One panel morphs between menus as
 * the pointer moves along the navigation, so it never flickers closed.
 */
export function MegaMenu({
  open,
  onNavigate,
}: {
  open: string | null;
  onNavigate: () => void;
}) {
  const { lang, copy } = useLocale();
  const menus = menusFor(lang, copy.cta);
  const menu = open ? menus[open] : undefined;
  return (
    <AnimatePresence>
      {menu ? (
        <motion.div
          key="panel"
          className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
          initial={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{
            opacity: 0,
            y: -6,
            filter: 'blur(4px)',
            transition: { duration: 0.2 },
          }}
          transition={{ duration: 0.35, ease }}
        >
          <motion.div
            layout
            transition={{ layout: { duration: 0.45, ease } }}
            className="overflow-hidden rounded-3xl bg-cream text-navy shadow-[0_30px_70px_-30px_rgb(24_36_46/0.55)] ring-1 ring-navy/6"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={open}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease }}
                className="p-3"
              >
                <ul
                  className={
                    menu.wide
                      ? 'grid w-[38rem] grid-cols-2 gap-1'
                      : 'grid w-[26rem] gap-1'
                  }
                >
                  {menu.items.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.04 * i, ease }}
                    >
                      <SmartLink
                        href={item.href}
                        onClick={onNavigate}
                        className="group/item flex items-center gap-3.5 rounded-2xl p-2 transition-colors duration-300 hover:bg-sand focus-visible:bg-sand"
                      >
                        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={photos[item.photo].src}
                            alt=""
                            fill
                            sizes="56px"
                            placeholder="blur"
                            className="object-cover transition-transform duration-700 ease-brand group-hover/item:scale-110"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-[1.25rem] leading-tight">
                            {item.title}
                          </span>
                          <span className="mt-0.5 line-clamp-2 text-caption text-navy/70">
                            {item.line}
                          </span>
                        </span>
                        <ArrowRight className="mr-1 size-3 shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                      </SmartLink>
                    </motion.li>
                  ))}
                </ul>
                <SmartLink
                  href={menu.more.href}
                  onClick={onNavigate}
                  className="group/more mt-2 flex items-center justify-between rounded-2xl bg-sand/70 px-4 py-3 text-label transition-colors duration-300 hover:bg-sand"
                >
                  {menu.more.label}
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/more:translate-x-1" />
                </SmartLink>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
