import {
  cadieuxLogoPaths,
  cadieuxLogoViewBox,
} from '@/components/brand/logo-vertical';

/*
 * The homepage intro: the platform's loader (halo-health apps/product
 * intro-loader.web.tsx) on the site's navy. A circle draws itself, the
 * CADIEUX logo rises into it, a line of text turns around it and a soft light
 * glints across the logo before it all fades into the hero. About 3.7 s.
 *
 * It is plain markup and CSS, so it is on screen with the first paint, before
 * any JavaScript. The inline script below decides, before that paint, whether
 * this visit plays it: the homepage only, once per browser session, only on a
 * page someone is looking at (not a background prerender), and never with
 * reduced motion. A tap skips it, and a timer always clears it.
 */

const SEEN = 'cx-intro-seen';
/** When the page underneath is free again (the fade has finished). */
export const INTRO_MS = 3700;

const script = `(function(){try{
var r=document.documentElement,p=location.pathname.replace(/\\/$/,'');
if(!/^(\\/sr|\\/ru)?$/.test(p))return;
if(sessionStorage.getItem('${SEEN}'))return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(document.visibilityState!=='visible'||document.prerendering)return;
sessionStorage.setItem('${SEEN}','1');
r.classList.add('cx-intro');
var end=function(){r.classList.remove('cx-intro');document.removeEventListener('pointerdown',skip,true);};
var skip=function(e){if(e.target&&e.target.closest&&e.target.closest('.cx-intro-screen'))end();};
document.addEventListener('pointerdown',skip,true);
setTimeout(end,${INTRO_MS});
}catch(e){}})();`;

/** Goes in <head>, so it runs before the first paint. */
export function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

/** Hero entrances wait for the intro when it is playing. */
export function introDelay() {
  if (typeof document === 'undefined') return 0;
  return document.documentElement.classList.contains('cx-intro') ? 2.9 : 0;
}

const logoWidth = 83;

export function Intro({ line }: { line: string }) {
  const ring = line.toUpperCase();
  return (
    <div className="cx-intro-screen" aria-hidden="true">
      <div className="cx-intro-mark">
        <svg viewBox="0 0 248 248" width={248} height={248}>
          <defs>
            <path
              id="cx-intro-path"
              d="M124 124 m-104 0 a104 104 0 1 1 208 0 a104 104 0 1 1 -208 0"
            />
          </defs>
          <circle className="cx-intro-circle" cx={124} cy={124} r={80} />
          <g className="cx-intro-ring">
            <text>
              <textPath
                href="#cx-intro-path"
                textLength={650}
                lengthAdjust="spacing"
              >
                {ring + ring}
              </textPath>
            </text>
          </g>
        </svg>
        <div className="cx-intro-logo">
          <svg
            viewBox={cadieuxLogoViewBox}
            width={logoWidth}
            height={Math.round((logoWidth * 967) / 1306)}
          >
            <defs>
              <clipPath id="cx-intro-logo-shape">
                {cadieuxLogoPaths.map((d) => (
                  <path key={d.slice(0, 24)} d={d} />
                ))}
              </clipPath>
              <linearGradient id="cx-intro-shine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="cx-intro-logo-base">
              {cadieuxLogoPaths.map((d) => (
                <path key={d.slice(0, 24)} d={d} />
              ))}
            </g>
            <g clipPath="url(#cx-intro-logo-shape)">
              <rect
                className="cx-intro-shine"
                x={-500}
                y={-300}
                width={560}
                height={1600}
                fill="url(#cx-intro-shine)"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
