/** Table Mountain and Lion's Head, traced from the hero photo. Shared by the contour line and the dusk layer. */
export const ridge =
  "365 218 385 212 440 214 455 205 510 195 550 190 590 191 600 170 615 166 640 170 665 185 700 190 740 182 765 180 800 184 860 181 950 182 960 179 1045 176 1050 192 1085 205 1120 212 1128 235 1165 234 1190 245 1200 255 1225 252 1245 260 1285 265 1310 250 1333 238 1348 245 1355 262 1385 278 1410 285 1450 305 1480 318 1536 332";

/** One horizon line across the page that rises into the mountain. It is uncovered as the visitor scrolls. */
export const ContourLine = () => (
  <div data-contour aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end text-sage/60">
    <span className="mb-[0.5px] h-px w-[34%] bg-current" />
    <svg viewBox="240 160 1296 174" className="-mx-px h-auto w-[min(62vw,460px)] shrink-0 overflow-visible" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
      <polyline points={`240 332 275 318 310 284 340 246 ${ridge}`} />
    </svg>
    <span className="mb-[0.5px] h-px grow bg-current" />
  </div>
);
