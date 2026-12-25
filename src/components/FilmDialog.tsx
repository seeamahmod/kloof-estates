import { useEffect, useRef, useState } from "react";
import { chapters, filmLength, SHOT_SECONDS, shots } from "../data/film";
import { prefersReducedMotion, useLenis } from "../lib/motion";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, PauseIcon, PlayIcon } from "./icons";
import { Photo } from "./Photo";
import { SquareButton, TextLink } from "./ui";

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A slow film made of still photos, with chapters, pause and captions. No sound and no video file. */
export function FilmDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const index = Math.min(shots.length - 1, Math.floor(time / SHOT_SECONDS));
  const shot = shots[index];
  const ended = time >= filmLength;

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      el.close();
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [lenis]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTime((t) => Math.min(filmLength, t + 0.25)), 250);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (ended) setPlaying(false);
  }, [ended]);

  const jump = (to: number) => setTime(Math.max(0, Math.min(shots.length - 1, to)) * SHOT_SECONDS);
  const toggle = () => {
    if (ended) setTime(0);
    setPlaying(!playing);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="The Clifton film, made of still photos"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto w-[min(1200px,100vw-32px)] max-w-none overflow-y-auto rounded-kloof border border-line bg-night text-sand"
    >
      <div className="flex items-center justify-between gap-4 py-3 pr-3 pl-5">
        <p className="t-label text-sage">
          [ 0{shot.chapter + 1} / 04 ] <span className="ml-2 text-mist uppercase">{chapters[shot.chapter].title}</span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close the film" className="grid size-11 place-items-center rounded-kloof transition-colors duration-300 hover:bg-panel">
          <CloseIcon />
        </button>
      </div>
      <div className="film relative aspect-[4/5] overflow-hidden bg-panel sm:aspect-video" data-paused={!playing}>
        {shots.slice(Math.max(0, index - 1), index + 1).map((s) => (
          <div key={s.name} className="film-shot absolute inset-0" style={{ "--drift": s.chapter % 2 ? "-1.5%" : "1.5%" } as React.CSSProperties}>
            <Photo name={s.name} alt={s.name === shot.name ? s.alt : ""} sizes="(min-width: 1240px) 1200px, 96vw" priority />
          </div>
        ))}
        <p aria-live="polite" className="absolute inset-x-4 bottom-4 max-w-[440px] rounded-kloof bg-night/80 px-5 py-4 sm:bottom-6 sm:left-6">
          {shot.text}
        </p>
      </div>
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <SquareButton label={playing ? "Pause" : ended ? "Play again" : "Play"} icon={playing ? PauseIcon : PlayIcon} onClick={toggle} />
          <SquareButton label="Previous photo" icon={ArrowLeftIcon} onClick={() => jump(index - 1)} disabled={index === 0} />
          <SquareButton label="Next photo" icon={ArrowRightIcon} onClick={() => jump(index + 1)} disabled={index === shots.length - 1} />
          <p className="font-mono text-xs text-mist">
            {clock(time)} / {clock(filmLength)}
          </p>
        </div>
        <ol className="grid grow grid-cols-4 gap-2">
          {chapters.map((c, i) => {
            const done = Math.max(0, Math.min(1, time / (SHOT_SECONDS * 2) - i));
            return (
              <li key={c.title}>
                <button type="button" onClick={() => jump(i * 2)} aria-current={shot.chapter === i} className="flex min-h-11 w-full flex-col justify-center gap-2 text-left">
                  <span className="block h-0.5 w-full bg-line">
                    <span className="block h-full origin-left bg-sage" style={{ transform: `scaleX(${done})` }} />
                  </span>
                  <span className={`t-small hidden sm:block ${shot.chapter === i ? "text-sand" : "text-mist"}`}>{c.title}</span>
                  <span className="unseen sm:hidden">{c.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <TextLink to="/buy/clifftop-house-ocean-pool-clifton">See the home</TextLink>
      </div>
      <p className="t-small px-5 pb-5 text-mist">This is a silent film of still photos. The home is invented and is not for sale.</p>
    </dialog>
  );
}
