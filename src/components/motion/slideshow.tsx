'use client';

import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoKey } from '@/assets/photos';
import { Pause, Play } from '@/components/brand/icons';
import { useLocale } from '@/components/site/locale-provider';
import { cn } from '@/lib/utils';

const drifts = ['kenburns-a', 'kenburns-b', 'kenburns-c'] as const;

export interface HeroVideo {
  /** Full HD file, for screens wider than 900px. */
  src: string;
  /** Lighter 720p file for phones and small tablets. */
  small?: string;
  poster?: string;
}

/**
 * Hero slideshow: photographs drift slowly (Ken Burns) and hand over with a
 * long, soft crossfade. It pauses off screen and in background tabs, and
 * visitors can pause it (WCAG 2.2.2). With reduced motion the pictures
 * still crossfade, but nothing moves.
 *
 * Pass `video` to show a film instead (the homepage hero is ready for one).
 */
export function Slideshow({
  slides,
  interval = 7000,
  fade = 1800,
  priority = true,
  className,
  controls = true,
  controlsClassName = 'bottom-6 left-[var(--page-gutter)]',
  video,
  sizes = '100vw',
}: {
  slides: readonly PhotoKey[];
  interval?: number;
  fade?: number;
  priority?: boolean;
  className?: string;
  /** Show the counter and pause button. */
  controls?: boolean;
  /** Where they sit. */
  controlsClassName?: string;
  video?: HeroVideo | null;
  sizes?: string;
}) {
  const { copy } = useLocale();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [starts, setStarts] = useState(() => slides.map(() => 0));
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const count = slides.length;
  const running = count > 1 && !paused && visible && tabVisible && !video;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(Boolean(entry?.isIntersecting)),
    );
    observer.observe(el);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // The film: muted autoplay, set as properties as well as attributes (React
  // does not write `muted` into the HTML, and iOS only autoplays muted
  // video). It pauses off screen, in background tabs, when the visitor
  // pauses it, and with reduced motion, where the poster stays.
  const film = useRef<HTMLVideoElement>(null);
  const filmPlaying =
    Boolean(video) && !paused && visible && tabVisible && !reduce;
  useEffect(() => {
    const el = film.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    if (filmPlaying) {
      el.play().catch(() => {
        // Autoplay refused (Low Power Mode, data saver): the poster stays.
      });
    } else el.pause();
  }, [filmPlaying]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      const next = (active + 1) % count;
      setPrevious(active);
      setActive(next);
      setStarts((s) => s.map((v, i) => (i === next ? v + 1 : v)));
    }, interval);
    return () => window.clearTimeout(timer);
  }, [running, active, count, interval]);

  if (video) {
    return (
      <div
        ref={ref}
        className={cn('absolute inset-0 overflow-hidden', className)}
      >
        <video
          ref={film}
          className="size-full object-cover"
          poster={video.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
        >
          {video.small ? (
            <source
              src={video.small}
              type="video/mp4"
              media="(max-width: 900px)"
            />
          ) : null}
          <source src={video.src} type="video/mp4" />
        </video>
        {controls ? (
          <div
            className={cn(
              'absolute z-10 hidden items-center gap-3 text-cream md:flex',
              controlsClassName,
            )}
          >
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? copy.ui.play : copy.ui.pause}
              aria-pressed={paused}
              className="grid size-8 place-items-center rounded-full border border-cream/40 transition-colors duration-300 hover-fine:bg-cream/15"
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn('absolute inset-0 overflow-hidden', className)}
    >
      {slides.map((key, i) => {
        const photo = photos[key];
        const shown = i === active;
        const moving = !reduce && (shown || i === previous);
        return (
          <div
            key={key}
            aria-hidden={!shown}
            className="absolute inset-0 transition-opacity ease-[cubic-bezier(0.45,0,0.2,1)]"
            style={{
              opacity: shown ? 1 : 0,
              transitionDuration: `${fade}ms`,
              zIndex: shown ? 2 : i === previous ? 1 : 0,
            }}
          >
            <div
              key={`${key}-${starts[i]}`}
              className="absolute inset-0 will-change-transform"
              style={
                moving
                  ? {
                      animation: `${drifts[i % drifts.length]} ${interval + fade * 2}ms linear both`,
                      animationPlayState:
                        running || i === previous ? 'running' : 'paused',
                    }
                  : { transform: 'scale(1.04)' }
              }
            >
              <Image
                src={photo.src}
                alt={i === 0 ? photo.alt : ''}
                fill
                priority={priority && i === 0}
                loading={i === 0 ? undefined : 'eager'}
                fetchPriority={i === 0 ? 'high' : 'low'}
                placeholder="blur"
                sizes={sizes}
                quality={80}
                className="object-cover"
              />
            </div>
          </div>
        );
      })}

      {controls && count > 1 ? (
        <div
          className={cn(
            'absolute z-10 hidden items-center gap-3 text-cream md:flex',
            controlsClassName,
          )}
        >
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? copy.ui.play : copy.ui.pause}
            aria-pressed={paused}
            className="grid size-8 place-items-center rounded-full border border-cream/40 transition-colors duration-300 hover-fine:bg-cream/15"
          >
            {paused ? <Play /> : <Pause />}
          </button>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {slides.map((key, i) => (
              <span
                key={key}
                className="relative h-px w-8 overflow-hidden bg-cream/30"
              >
                <span
                  key={`${key}-${starts[i]}`}
                  className="absolute inset-0 origin-left bg-cream"
                  style={
                    i === active
                      ? {
                          animation: `slide-progress ${interval}ms linear both`,
                          animationPlayState: running ? 'running' : 'paused',
                        }
                      : { transform: i < active ? 'scaleX(1)' : 'scaleX(0)' }
                  }
                />
              </span>
            ))}
          </div>
          <span className="text-caption tabular-nums" aria-live="off">
            {String(active + 1).padStart(2, '0')} /{' '}
            {String(count).padStart(2, '0')}
          </span>
        </div>
      ) : null}
    </div>
  );
}
