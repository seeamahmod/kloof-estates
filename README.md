# Kloof Estates

Website for Kloof Estates, an independent Cape Town estate agency from Clifton to Constantia, built from the Kloof Estates Figma design. It is a concept: not a real agency, and the homes are not real listings.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- Light over the ridge: in the hero, a low sun crosses behind the Table Mountain line once, dusk turns to night and the windows light up
- One contour line of the mountain draws under the about section and returns as the progress line of the selling process
- In the area guide, a new photo slides up in two halves with a broken, rock-like edge
- Parallax speeds and scale-on-scroll taken from the Figma layer names, a marquee, count-ups and a statement that brightens word by word
- A slow film of still photos with chapters, pause and captions
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/buy` · `/buy/:slug` · `/rent` · `/new-developments` · `/sell` · `/valuation` · `/areas` · `/areas/:slug` · `/invest` · `/team` · `/stories` · `/journal` · `/journal/:slug` · `/faq` · `/contact` · `/privacy` · `/terms` · `/paia`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- The transfer duty calculator uses the SARS table for the 2027 tax year (`src/lib/transfer-duty.ts`).
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai).

## Scripts

```bash
npm install
npm run dev              # http://localhost:5312
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
