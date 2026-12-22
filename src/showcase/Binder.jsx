import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { BINDER_TABS } from "./binder-data";
import ShowcaseImage from "./ShowcaseImage";

/**
 * Tech Lookbook as a portrait, tabbed polypropylene binder.
 * - Phones: one 3:4 binder (max 430px). The cover swings open on the rings; swipe or tap tabs to flip dividers.
 * - Desktop and unfolded dual-screen phones: a two-page spread. The cover swings 180° over the spine and becomes the
 *   inside cover (left); the divider page sits on the right. On dual-screen devices the spine is mapped to the hinge
 *   with the viewport-segment env() values (see .binder-book in style.css).
 * Pure CSS/SVG: gradients, an inline SVG noise filter, layered shadows and 3D transforms. Data: binder-data.js.
 */

const EASE = [0.6, 0.02, 0.2, 1];
const SPREAD_QUERY = "(min-width: 1024px), (horizontal-viewport-segments: 2), (pointer: coarse) and (min-width: 700px) and (min-height: 600px) and (min-aspect-ratio: 1/1)";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Crimson polypropylene: grain, a soft top-left light, and the base red.
const PLASTIC = {
  backgroundImage: `${NOISE}, radial-gradient(130% 70% at 15% 0%, rgba(255,255,255,0.26), transparent 55%), linear-gradient(165deg, #f2422d, #dc2d1d 55%, #c2231a)`,
  boxShadow:
    "inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 2px 0 rgba(255,255,255,0.35), inset -3px 0 0 rgba(0,0,0,0.12), inset 0 -3px 0 rgba(0,0,0,0.14), 0 34px 60px -24px rgba(0,0,0,0.85), 0 10px 20px rgba(0,0,0,0.35)",
};
const INSIDE = {
  backgroundImage: `${NOISE}, linear-gradient(200deg, #d8301f, #b51f16 70%, #a01c14)`,
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12), inset -18px 0 30px -14px rgba(0,0,0,0.55)",
};
const TAB_SHEEN = "linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.06))";

/**
 * A sheet that turns on rotateY. Both sides stay mounted (so their images are decoded before the turn starts) and
 * the swap is driven by the sheet's live rotation: the front shows until the sheet is exactly edge-on (-90°), then
 * the back takes over in the same frame. A timer-based swap drifted from the eased rotation and left a gap of
 * several frames where neither side was drawn, which read as a flicker.
 * Visibility is set on each side's wrapper (children must not force `visibility: visible`), plus opacity 0, so iOS
 * Safari can't show a back face through either.
 */
function Turnable({ endBack, front: frontNode, back: backNode, style, ...props }) {
  const rotateY = useMotionValue(endBack ? -180 : 0);
  const showFront = (r) => r > -90;
  const frontStyle = {
    visibility: useTransform(rotateY, (r) => (showFront(r) ? "inherit" : "hidden")),
    opacity: useTransform(rotateY, (r) => (showFront(r) ? 1 : 0)),
  };
  const backStyle = {
    visibility: useTransform(rotateY, (r) => (showFront(r) ? "hidden" : "inherit")),
    opacity: useTransform(rotateY, (r) => (showFront(r) ? 0 : 1)),
  };
  const side = (s) => ({ ...s, transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" });
  return (
    <motion.div {...props} style={{ ...style, rotateY }}>
      <motion.div className="absolute inset-0" style={side(frontStyle)}>{frontNode}</motion.div>
      {backNode ? <motion.div className="absolute inset-0" style={side(backStyle)}>{backNode}</motion.div> : null}
    </motion.div>
  );
}

function useSpread() {
  const get = () => typeof window !== "undefined" && window.matchMedia(SPREAD_QUERY).matches;
  const [spread, setSpread] = useState(get);
  useEffect(() => {
    const m = window.matchMedia(SPREAD_QUERY);
    const on = () => setSpread(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return spread;
}

// Holes and rings share these heights so every ring passes through a hole.
const RING_Y = ["22%", "50%", "78%"];
const HOLE_INSET = 18; // hole centre, px from the spine edge of a sheet

/** Punched holes along the spine edge of a sheet (left on fronts, right on backs). */
function Holes({ tone = "#0a0a0c", side = "left" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {RING_Y.map((y) => (
        <span
          key={y}
          className="absolute block h-[15px] w-[15px] -translate-y-1/2 rounded-full"
          style={{ top: y, [side]: HOLE_INSET - 7.5, background: tone, boxShadow: "inset 0 2px 3px rgba(0,0,0,0.75), 0 1px 0 rgba(255,255,255,0.35)" }}
        />
      ))}
    </div>
  );
}

/** Metal rings, centred on the spine: each one runs from the left page's hole to the right page's hole. */
function Rings({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 ${className}`}>
      {RING_Y.map((y) => (
        <span
          key={y}
          className="absolute block h-[13px] -translate-y-1/2 rounded-full"
          style={{ top: y, left: -(HOLE_INSET + 4), width: (HOLE_INSET + 4) * 2, border: "3px solid", borderColor: "#f1f3f6 #8d9199 #63676f #b9bcc3", boxShadow: "0 3px 5px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.6)" }}
        />
      ))}
    </div>
  );
}

const TAB_LEFT = ["5%", "35.5%", "66%"];

/** A leaf's tab. The front sits on the right-hand page; the back is the same tab, mirrored, once the leaf has turned. */
function LeafTab({ tab, i, back, on, glow, onPick, hidden }) {
  const pos = { left: TAB_LEFT[i] };
  return (
    <motion.button
      type="button"
      role={back ? undefined : "tab"}
      id={back ? undefined : `tab-${tab.id}`}
      aria-selected={back ? undefined : on}
      aria-controls={back ? undefined : "binder-page"}
      aria-hidden={back ? "true" : undefined}
      tabIndex={back ? -1 : 0}
      onClick={() => onPick(tab.id)}
      initial={false}
      animate={{ y: on ? -5 : 0, filter: glow ? ["brightness(1)", "brightness(1.35)", "brightness(1)"] : "brightness(1)" }}
      transition={glow ? { duration: 0.6, delay: 0.15 + i * 0.25 } : { type: "spring", stiffness: 420, damping: 30 }}
      whileHover={{ y: -6 }}
      className="absolute -top-[30px] h-[46px] w-[29%] overflow-hidden rounded-t-[10px] px-1 pb-4 pt-1.5 text-center text-[0.66rem] font-bold uppercase leading-tight tracking-wide text-white sm:-top-[34px] sm:text-[0.72rem]"
      style={{ ...pos, visibility: hidden ? "hidden" : undefined, opacity: hidden ? 0 : 1, rotateY: back ? 180 : 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: `${TAB_SHEEN}, ${tab.color}`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 0 0 1px rgba(0,0,0,0.08)", textShadow: "0 1px 1px rgba(0,0,0,0.25)" }}
    >
      {tab.short || tab.label}
      {glow && !back ? (
        <motion.span aria-hidden="true" className="absolute inset-y-0 w-1/2 -skew-x-12" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)" }} initial={{ left: "-60%" }} animate={{ left: "120%" }} transition={{ duration: 0.6, delay: 0.15 + i * 0.25 }} />
      ) : null}
    </motion.button>
  );
}

/** On the last page: the red and orange edge tabs peek out of the right edge. */
function EndTabs({ onClose, onScroll, inside }) {
  const base = `pointer-events-auto absolute flex w-6 items-center justify-center text-[0.6rem] font-bold uppercase tracking-[0.1em] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${inside ? "right-0 h-[40%] rounded-l-md" : "-right-[22px] h-[27%] rounded-r-md"}`;
  const style = (c) => ({ writingMode: "vertical-rl", background: `${TAB_SHEEN}, ${c}`, boxShadow: "2px 3px 8px rgba(0,0,0,0.35)", textShadow: "0 1px 1px rgba(0,0,0,0.25)" });
  return (
    <motion.div
      className="pointer-events-none absolute inset-y-0 right-0 z-[66] w-6"
      style={{ transform: "translateZ(2px)" }}
      initial={{ x: -22, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -22, opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
    >
      <motion.button type="button" onClick={onClose} whileHover={{ x: 4 }} className={`${base} ${inside ? "top-[8%]" : "top-[10%]"}`} style={style("#c4503f")}>
        Close the Lookbook
      </motion.button>
      <motion.button type="button" onClick={onScroll} whileHover={{ x: 4 }} className={`${base} ${inside ? "top-[54%]" : "top-[62%]"}`} style={style("#c2842a")}>
        Keep scrolling ↓
      </motion.button>
    </motion.div>
  );
}

/** Small tab edges down the right side, like the divider stack in the photo. Mouse shortcuts only. */
function EdgeTabs({ onPick }) {
  return (
    <div aria-hidden="true" className="absolute -right-[9px] top-[12%] flex h-[62%] flex-col justify-around">
      {BINDER_TABS.map((t) => (
        <button key={t.id} type="button" tabIndex={-1} onClick={() => onPick(t.id)} className="block h-[22%] w-[12px] rounded-r-md" style={{ background: `${TAB_SHEEN}, ${t.color}` }} />
      ))}
    </div>
  );
}

function Item({ item, color }) {
  return (
    <li className="flex gap-3 border-b border-dashed border-black/10 py-3 last:border-0">
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-black/10">
        <ShowcaseImage src={item.image} gradient={item.gradient} alt="" />
      </div>
      <div className="min-w-0 flex-1">
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.95rem] font-semibold text-[#17171c] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40">
          {item.title}
          <span aria-hidden="true" className="text-xs" style={{ color }}>↗</span>
        </a>
        {item.brand ? <p className="text-xs font-medium text-black/50">{item.brand}</p> : null}
        {item.summary ? <p className="mt-0.5 text-[0.82rem] leading-snug text-black/70">{item.summary}</p> : null}
        {item.stack?.length ? <p className="mt-1 text-[0.72rem] font-medium leading-snug text-black/50">{item.stack.join(" · ")}</p> : null}
      </div>
    </li>
  );
}

function TabHeader({ tab, light }) {
  return (
    <div>
      <span className="inline-block rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-white" style={{ background: tab.color }}>
        {tab.items.length} builds
      </span>
      <h3 className={`mt-2 text-2xl font-semibold tracking-tight ${light ? "text-white" : "text-[#17171c]"}`}>{tab.label}</h3>
      <p className={`mt-1 text-sm leading-snug ${light ? "text-white/75" : "text-black/55"}`}>{tab.subtitle}</p>
    </div>
  );
}


const TURN_EASE = [0.45, 0.05, 0.2, 1];
const LOOKBOOK_URL = "https://lookbook.pursuit.org/people/bo-moldenhauer";

/** The Pursuit Lookbook card (Bo's photo card), tucked into a pocket: lifts out on hover, opens the Lookbook on click. */
function PocketCard({ small, className = "", style }) {
  return (
    <motion.a
      href={LOOKBOOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Bo's Pursuit Lookbook profile (opens in a new tab)"
      initial={false}
      whileHover={{ y: small ? -12 : -30, rotate: 0 }}
      whileTap={{ y: small ? -16 : -38 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`absolute block aspect-[900/571] overflow-hidden rounded-[10px] shadow-[0_8px_18px_rgba(0,0,0,0.4)] ring-1 ring-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
      style={{ rotate: -5, ...style }}
    >
      <img src="/assets/img/lookbook-card.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" decoding="async" />
      {!small ? (
        <span className="absolute left-[6%] top-[7%] inline-flex items-center gap-1 rounded-full bg-[#123f2a]/90 px-2.5 py-1 text-[0.7rem] font-semibold text-white shadow">
          Open the Lookbook <span aria-hidden="true">↗</span>
        </span>
      ) : null}
    </motion.a>
  );
}

const DIAG_POCKET = "polygon(0 0, 50% 0, 86% 12%, 86% 100%, 0 100%)";

/** Front of the cover: label card, imprint, diagonal pocket and heat-sealed seam. */
function CoverFront({ onOpen, reduce, total, hidden, fill }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${fill ? "" : "rounded-[14px] rounded-l-[6px]"}`} style={{ ...PLASTIC, visibility: hidden ? "hidden" : undefined, opacity: hidden ? 0 : 1, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
      <div className="pointer-events-none absolute inset-0 z-30"><Holes /></div>
      <p className="absolute right-[5%] top-[32%] text-center text-[0.58rem] font-bold uppercase tracking-[0.2em] text-white/80">
        Bo B2B<br />
        <span className="tracking-[0.1em]">★★★★★</span>
      </p>
      {/* Phones: the Lookbook card peeks out of the front pocket */}
      

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[56%]" style={{ clipPath: DIAG_POCKET, background: "linear-gradient(180deg, rgba(232,60,42,0.97), rgba(205,40,28,0.97))", backgroundImage: `${NOISE}, linear-gradient(180deg, #e9442f, #cf2b1d)`, boxShadow: "inset 0 2px 0 rgba(255,255,255,0.35)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[8%] z-10 h-[49.3%] w-[6%]" style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.22) 0 2px, rgba(0,0,0,0.12) 2px 4px), rgba(0,0,0,0.06)", boxShadow: "-1px 0 0 rgba(255,255,255,0.25), 1px 0 0 rgba(0,0,0,0.2)" }} />

      {/* Retail index label */}
      <div className={`absolute left-[13%] top-[11%] z-20 flex h-[78%] w-[50%] ${fill ? "portrait:top-[17%] portrait:h-[66%] landscape:left-[9%] landscape:top-[7%] landscape:h-[86%] landscape:w-[30%] landscape:py-[2%]" : ""} flex-col items-center rounded-[4px] bg-white px-[5%] py-[5%] text-center shadow-[0_6px_16px_rgba(0,0,0,0.35)]`}>
        <div className="w-full rounded-xl bg-[#1ea54a] px-2 py-1.5 text-white shadow-inner">
          <p className="text-[0.95rem] font-extrabold leading-tight">Bo Moldenhauer</p>
        </div>
        <div className="mt-[8%] w-[118%] bg-black px-2 py-2.5 text-white">
          <p className="text-[0.76rem] font-bold uppercase leading-tight tracking-[0.12em]">Tech Lookbook<br />&amp; Services</p>
          <p className="mt-1 text-[0.7rem] tracking-[0.25em]">★★★★★</p>
        </div>
        {/* Mini binder: keeps a 3:4 shape and sits centred in the space left on the label */}
        <div aria-hidden="true" className="mt-[10%] flex min-h-0 w-full flex-1 items-center justify-center">
          <div className="relative aspect-[3/4] max-h-full w-[62%]">
            <div className="absolute -top-1.5 left-[12%] flex gap-0.5">
              {BINDER_TABS.map((t) => <span key={t.id} className="block h-1.5 w-4 rounded-t-sm" style={{ background: t.color }} />)}
            </div>
            <div className="absolute inset-0 rounded-sm" style={PLASTIC}>
              <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ clipPath: "polygon(0 0, 50% 0, 86% 14%, 86% 100%, 0 100%)", background: "rgba(255,255,255,0.14)" }} />
            </div>
          </div>
        </div>
        <p className="mt-1 text-[0.58rem] font-semibold text-black/45">{total} builds inside</p>
        <motion.button
          type="button"
          onClick={onOpen}
          aria-controls="binder-page"
          animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ rotate: -2, scale: 1.08 }}
          className="relative mt-[6%] w-[112%] -rotate-2 px-2 py-2 text-[0.8rem] font-extrabold leading-tight text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <span aria-hidden="true" className="absolute inset-0 -skew-x-6 rounded-[3px]" style={{ background: "linear-gradient(95deg, #ffe600, #ffd60a 60%, #ffe94d)", boxShadow: "0 2px 0 rgba(0,0,0,0.15)" }} />
          <span className="relative">Tap to Open the Page →</span>
        </motion.button>
      </div>
    </div>
  );
}

/** Inside front cover: a pocket holding the Pursuit Lookbook card. */
function CoverBack({ hidden }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[14px] rounded-r-[6px]" style={{ ...INSIDE, visibility: hidden ? "hidden" : undefined, opacity: hidden ? 0 : 1, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
      <Holes side="right" />
      <p className="absolute inset-x-[10%] top-[8%] text-xs leading-relaxed text-white/70">
        Tap a tab or swipe a page to flip through the dividers.
      </p>
      <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, 100% 56.5%, 50% 56.5%, 0 61.8%)" }}><PocketCard className="left-[14%] top-[36%] w-[64%]" /></div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]" style={{ clipPath: "polygon(0 12%, 50% 0, 100% 0, 100% 100%, 0 100%)", backgroundImage: `${NOISE}, linear-gradient(180deg, #c92a1c, #a91d15)`, boxShadow: "inset 0 2px 0 rgba(255,255,255,0.3)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[8%] h-[39%] w-[6%]" style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.2) 0 2px, rgba(0,0,0,0.12) 2px 4px)" }} />
    </div>
  );
}

/** One side of a divider leaf. The back mirrors the front: holes and spine shade on the right. */
function Face({ tab, back, onSwipe, hidden }) {
  return (
    <motion.div
      onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) onSwipe(info.offset.x < 0 ? 1 : -1); }}
      className={`absolute inset-0 flex flex-col overflow-hidden bg-[#f7f5ef] pt-6 ${back ? "rounded-[14px] rounded-r-[6px] pl-6 pr-11 sm:pr-12" : "rounded-[14px] rounded-l-[6px] pl-11 pr-5 sm:pl-12 sm:pr-6"}`}
      style={{
        transform: back ? "rotateY(180deg)" : undefined,
        visibility: hidden ? "hidden" : undefined, opacity: hidden ? 0 : 1,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        touchAction: "pan-y",
        backgroundImage: `${NOISE}, linear-gradient(${back ? 270 : 90}deg, rgba(0,0,0,0.2), transparent 7%)`,
        boxShadow: "0 30px 60px -24px rgba(0,0,0,0.85)",
      }}
    >
      {back ? (
        <Holes tone="#2a2a30" side="right" />
      ) : (
        <Holes tone="#2a2a30" />
      )}
      <div className={`absolute inset-y-0 w-px bg-[#e66]/40 ${back ? "right-8" : "left-8"}`} aria-hidden="true" />
      <div className="pb-2 pr-8"><TabHeader tab={tab} /></div>
      <ul className="-mr-2 min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4 pr-2" aria-label={`${tab.label} builds`}>
        {tab.items.map((it) => <Item key={it.title} item={it} color={tab.color} />)}
      </ul>
    </motion.div>
  );
}

export default function Binder() {
  const reduce = useReducedMotion();
  const spread = useSpread();
  const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const rootRef = useRef(null);

  // Phones (a foldable's outer screen included): open the site on the binder cover, full screen.
  const [splash, setSplash] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse) and (max-width: 932px) and (max-height: 932px)").matches &&
    !window.matchMedia(SPREAD_QUERY).matches);
  const [splashOpening, setSplashOpening] = useState(false);
  useEffect(() => {
    if (!splash) return undefined;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = prev; };
  }, [splash]);
  const endSplash = (openIt) => {
    setSplash(false);
    if (openIt) {
      requestAnimationFrame(() => {
        rootRef.current?.scrollIntoView({ block: "start" });
        setTimeout(() => goTo(0), 250);
      });
    }
  };

  // Hide the site nav while the binder fills the screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([e]) => document.documentElement.classList.toggle("nav-autohide", e.isIntersecting), { rootMargin: "-40% 0px -40% 0px", threshold: 0 });
    io.observe(el);
    return () => { io.disconnect(); document.documentElement.classList.remove("nav-autohide"); };
  }, []);
  const N = BINDER_TABS.length;
  const [open, setOpen] = useState(false);
  const [coverTop, setCoverTop] = useState(true);
  const [coverGone, setCoverGone] = useState(false);
  const [glow, setGlow] = useState(false);
  const [idx, setIdx] = useState(0);
  const [moving, setMoving] = useState({ from: 0, to: 0 });
  const active = BINDER_TABS[idx].id;
  const total = BINDER_TABS.reduce((n, t) => n + t.items.length, 0);

  const goTo = (n) => {
    if (n < 0 || n >= N) return;
    setMoving({ from: idx, to: n });
    setIdx(n);
    setOpen(true);
  };
  const keepScrolling = () => {
    const el = document.getElementById("case-studies");
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const pick = (id) => goTo(BINDER_TABS.findIndex((t) => t.id === id));
  const closeBinder = () => { setMoving({ from: idx, to: 0 }); setIdx(0); setCoverTop(true); setCoverGone(false); setOpen(false); };

  useEffect(() => { if (spread) setCoverGone(false); }, [spread]);

  // Foldables: folding to the outer screen shows the closed cover; unfolding opens the binder into the spread.
  const wasSpread = useRef(spread);
  useEffect(() => {
    if (wasSpread.current === spread) return;
    wasSpread.current = spread;
    if (!window.matchMedia("(pointer: coarse)").matches) return;
    if (spread) goTo(0);
    else closeBinder();
  }, [spread]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") closeBinder(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  useEffect(() => {
    if (!open) return undefined;
    setGlow(true);
    const t = setTimeout(() => setGlow(false), 1300);
    return () => clearTimeout(t);
  }, [open]);

  const fwd = moving.to > moving.from;
  const lo = Math.min(moving.from, moving.to);
  const hi = Math.max(moving.from, moving.to);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip pb-10 pt-12">
      {splash && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 z-[200] bg-[#0a0a0c]" style={{ perspective: 2000 }} role="dialog" aria-label="Tech Lookbook cover">
              <motion.div
                className="absolute inset-0"
                style={{ transformOrigin: "left center", willChange: "transform" }}
                initial={false}
                animate={splashOpening ? { rotateY: -105, opacity: 0 } : { rotateY: 0, opacity: 1 }}
                transition={{ duration: reduce ? 0.01 : 0.9, ease: EASE, opacity: { duration: reduce ? 0.01 : 0.9, times: [0, 1] } }}
                onAnimationComplete={() => { if (splashOpening) endSplash(true); }}
              >
                <CoverFront fill onOpen={() => setSplashOpening(true)} reduce={reduce} total={total} />
                <Rings className="z-30" />
              </motion.div>
              <button
                type="button"
                onClick={() => endSplash(false)}
                className="absolute bottom-[max(12px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-10 rounded-full bg-black/25 px-3 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
              >
                Skip to site
              </button>
            </div>,
            document.body,
          )
        : null}
      <motion.div
        className={`binder-book relative mx-auto grid ${spread ? "max-w-[960px] grid-cols-2" : "max-w-[430px] grid-cols-1"}`}
        style={{ perspective: 2400 }}
        animate={{ x: spread && !open ? "-25%" : 0 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
      >
        {spread ? <div aria-hidden="true" /> : null}

        {/* Right column: three divider leaves stacked on the rings, the cover hinged on top. */}
        <div className="relative aspect-[3/4]" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}>

          <div id="binder-page" role="tablist" aria-label="Lookbook sections" className="absolute inset-0 z-10" style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}>
            {BINDER_TABS.map((t, i) => {
              const turned = i < idx;
              // Leaves on the right stack lower-index on top; turned leaves on the left stack higher-index on top.
              // A leaf in motion rides above everything until it lands.
              const inMotion = i >= lo && i < hi;
              const z = inMotion ? 40 + (fwd ? i : N - i) : turned ? 10 + i : 10 + (N - i);
              const delay = reduce || !inMotion ? 0 : 0.18 * (fwd ? i - lo : hi - 1 - i);
              return (
                <Turnable
                  key={t.id}
                  endBack={turned}
                  className="absolute inset-0"
                  style={{ transformOrigin: "left center", transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d", zIndex: z, willChange: "transform", visibility: !spread && turned && !inMotion ? "hidden" : "visible" }}
                  initial={false}
                  animate={{ rotateY: turned ? -180 : 0, skewY: inMotion && !reduce ? [0, fwd ? -1.6 : 1.6, 0] : 0 }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: TURN_EASE, delay }}
                  onAnimationComplete={() => { if (i === (fwd ? hi - 1 : lo)) setMoving({ from: idx, to: idx }); }}
                  front={
                    <>
                      <LeafTab tab={t} i={i} on={open && i === idx} glow={glow && !turned} onPick={pick} />
                      <Face tab={t} onSwipe={(d) => goTo(idx + d)} />
                    </>
                  }
                  back={
                    <>
                      <LeafTab tab={t} i={i} back on={false} glow={false} onPick={pick} />
                      <Face tab={t} back onSwipe={(d) => goTo(idx + d)} />
                    </>
                  }
                />
              );
            })}
          </div>

          {open ? (
            <button
              type="button"
              onClick={closeBinder}
              aria-label="Close the Lookbook"
              title="Close the Lookbook"
              className="absolute right-2.5 top-2.5 z-[70] grid h-7 w-7 place-items-center rounded-full bg-black/[0.06] text-sm leading-none text-black/45 transition-colors hover:bg-black/15 hover:text-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            >
              ✕
            </button>
          ) : null}

          <Rings className="z-[65]" />
          <AnimatePresence>
            {open && idx === N - 1 ? <EndTabs key="end" inside={!spread || coarse} onClose={closeBinder} onScroll={keepScrolling} /> : null}
          </AnimatePresence>

          {(spread || !coverGone) && (
            <Turnable
              endBack={open}
              className="absolute inset-0"
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d", willChange: "transform", zIndex: coverTop ? 60 : 5 }}
              initial={false}
              animate={open ? { rotateY: -180, skewY: reduce ? 0 : [0, -2.5, 0], opacity: spread ? 1 : [1, 1, 0] } : { rotateY: 0, skewY: 0, opacity: 1 }}
              transition={{ duration: reduce ? 0.01 : 1.05, ease: EASE, skewY: { duration: 1.05, times: [0, 0.45, 1] }, opacity: { duration: 1.05, times: [0, 0.8, 1] } }}
              onAnimationComplete={() => { if (open) { setCoverTop(false); if (!spread) setCoverGone(true); } }}
              aria-hidden={open && !spread ? "true" : undefined}
              front={<CoverFront onOpen={() => goTo(0)} reduce={reduce || open} total={total} />}
              back={spread ? <CoverBack /> : null}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
