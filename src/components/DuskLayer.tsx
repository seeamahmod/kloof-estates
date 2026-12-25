import { ridge } from "./Contour";

/*
 * Light over the ridge. The photo is the night view. On top of it lies a dusk sky that stops at the
 * mountain line, a low sun that crosses it and sinks behind Lion's Head, and shades over the windows
 * and the town. When the frame comes into view everything fades once: the sun goes, the lamps come on.
 * Coordinates are pixels of the 1536 x 864 photo, so the layer crops exactly as the photo does. Below
 * desktop the photo sits at 30%, and so does the layer.
 */
export const DuskLayer = () => (
  <svg viewBox="0 0 1536 864" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="dusk pointer-events-none absolute inset-y-0 h-full max-lg:left-[30%] max-lg:aspect-video max-lg:w-auto max-lg:max-w-none max-lg:-translate-x-[30%] lg:inset-x-0 lg:w-full">
    <defs>
      <clipPath id="ridge-sky">
        <polygon points={`0 0 1536 0 ${ridge.split(" ").reduce<string[]>((p, n, i, all) => (i % 2 ? p : [`${n} ${all[i + 1]}`, ...p]), []).join(" ")} 300 210 290 196 262 164 225 148 190 118 150 116 125 108 95 92 60 74 30 54 0 34`} />
      </clipPath>
      <linearGradient id="dusk-fill" x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0" stopColor="#6f7f9d" />
        <stop offset="0.5" stopColor="#d9a27c" />
        <stop offset="1" stopColor="#f3b46b" />
      </linearGradient>
      <radialGradient id="dusk-sun">
        <stop offset="0" stopColor="#fff3d2" />
        <stop offset="0.14" stopColor="#ffdc9c" stopOpacity="0.95" />
        <stop offset="0.45" stopColor="#ffb765" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ff9d4d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="dusk-wash" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0" stopColor="#c98a55" stopOpacity="0.35" />
        <stop offset="1" stopColor="#f0a45f" stopOpacity="0.8" />
      </linearGradient>
      <filter id="soft-edge" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
    </defs>
    <rect className="dusk-wash" y="160" width="1536" height="704" fill="url(#dusk-wash)" />
    <g clipPath="url(#ridge-sky)">
      <rect className="dusk-sky" width="1536" height="345" fill="url(#dusk-fill)" />
      <circle className="dusk-sun" cx="890" cy="120" r="250" fill="url(#dusk-sun)" />
    </g>
    <g className="dusk-lamps" fill="#141816" fillOpacity="0.74" filter="url(#soft-edge)">
      <polygon points="0 212 250 258 322 276 322 404 0 436" />
      <polygon points="322 276 384 292 582 316 582 396 322 404" />
      <polygon points="120 500 330 436 640 420 780 452 470 560 90 560" fillOpacity="0.5" />
    </g>
    <polygon className="dusk-town" points="560 286 900 316 1536 316 1536 362 760 362 580 330" fill="#2a2f3a" fillOpacity="0.6" filter="url(#soft-edge)" />
  </svg>
);
