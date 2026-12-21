import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
const SPREAD_QUERY = "(min-width: 1024px), (horizontal-viewport-segments: 2)";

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

const TURN = { duration: 0.75, ease: [0.45, 0.05, 0.2, 1] };
// d > 0: the old sheet turns over the rings, the new one waits underneath. d < 0: the new sheet turns back down on top.
const SHEET = {
  enter: (d) => (d > 0 ? { rotateY: 0, zIndex: 1 } : { rotateY: -180, zIndex: 2 }),
  center: (d) => ({ rotateY: 0, opacity: 1, skewY: d < 0 ? [0, 1.5, 0] : 0, zIndex: d < 0 ? 2 : 1, transition: TURN }),
  exit: (d) => (d > 0 ? { rotateY: -180, skewY: [0, -1.5, 0], zIndex: 2, transition: TURN } : { rotateY: 0, zIndex: 1, transition: { duration: TURN.duration } }),
  still: { rotateY: 0, opacity: 0, transition: { duration: 0.15 } },
};
const SHADE = {
  enter: (d) => ({ opacity: d < 0 ? 0.9 : 0 }),
  center: { opacity: 0, transition: TURN },
  exit: (d) => ({ opacity: d > 0 ? 0.9 : 0, transition: TURN }),
  still: { opacity: 0 },
};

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

/** Punched holes with crescent die-cut slits, on the left edge of a sheet. */
function Holes({ tone = "#0a0a0c" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 flex w-8 flex-col justify-around py-[14%]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="relative ml-2.5 block h-4 w-4">
          <span className="absolute inset-0 rounded-full" style={{ background: tone, boxShadow: "inset 0 2px 3px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.3)" }} />
          <span className="absolute -left-2 top-1/2 h-5 w-2.5 -translate-y-1/2 rounded-l-full border-l-2 border-black/35" />
        </span>
      ))}
    </div>
  );
}

/** Metal rings that show once the binder is open. */
function Rings({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 z-30 flex flex-col justify-around py-[14%] ${className}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="block h-3.5 w-9 rounded-full" style={{ border: "3px solid", borderColor: "#eef0f3 #8d9199 #6b6f77 #b9bcc3", boxShadow: "0 3px 5px rgba(0,0,0,0.45)" }} />
      ))}
    </div>
  );
}

function Tabs({ active, onPick, glow, open }) {
  return (
    <div role="tablist" aria-label="Lookbook sections" className="absolute inset-x-[7%] -top-[30px] z-0 flex justify-between gap-1.5 sm:-top-[34px]">
      {BINDER_TABS.map((t, i) => {
        const on = open && active === t.id;
        return (
          <motion.button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={on}
            aria-controls="binder-page"
            onClick={() => onPick(t.id)}
            animate={{ y: on ? -5 : 0, filter: glow ? ["brightness(1)", "brightness(1.35)", "brightness(1)"] : "brightness(1)" }}
            transition={glow ? { duration: 0.6, delay: 0.15 + i * 0.25 } : { type: "spring", stiffness: 420, damping: 30 }}
            whileHover={{ y: -6 }}
            className="relative h-[46px] w-[31%] overflow-hidden rounded-t-[10px] px-1 pb-4 pt-1.5 text-center text-[0.66rem] font-bold uppercase leading-tight tracking-wide text-white sm:h-[48px] sm:text-[0.72rem]"
            style={{ background: `${TAB_SHEEN}, ${t.color}`, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 0 0 1px rgba(0,0,0,0.08)", opacity: !open || on ? 1 : 0.85, textShadow: "0 1px 1px rgba(0,0,0,0.25)" }}
          >
            {t.short || t.label}
            {glow && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 w-1/2 -skew-x-12"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)" }}
                initial={{ left: "-60%" }}
                animate={{ left: "120%" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.25 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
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
      <span className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden="true" />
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

/** Front of the cover: label card, imprints, diagonal pocket and heat-sealed seam. */
function CoverFront({ onOpen, reduce, total }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[14px] rounded-l-[6px]" style={{ ...PLASTIC, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
      <Holes />
      <p className="absolute right-[5%] top-[40%] text-center text-[0.58rem] font-bold uppercase tracking-[0.2em] text-white/80">
        Bo B2B<br />
        <span className="tracking-[0.1em]">★★★★★</span>
      </p>

      {/* Diagonal slash pocket with a raised heat-sealed seam on the right */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[56%]" style={{ clipPath: "polygon(0 0, 50% 0, 86% 12%, 86% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(255,255,255,0.13), rgba(0,0,0,0.05))", boxShadow: "inset 0 2px 0 rgba(255,255,255,0.3)" }} />
      <div aria-hidden="true" className="absolute bottom-0 right-[8%] h-[49.3%] w-[6%]" style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.22) 0 2px, rgba(0,0,0,0.12) 2px 4px), rgba(0,0,0,0.06)", boxShadow: "-1px 0 0 rgba(255,255,255,0.25), 1px 0 0 rgba(0,0,0,0.2)" }} />

      {/* Retail index label */}
      <div className="absolute left-[13%] top-[11%] flex h-[78%] w-[50%] flex-col items-center rounded-[4px] bg-white px-[5%] py-[5%] text-center shadow-[0_6px_16px_rgba(0,0,0,0.35)]">
        <div className="w-full rounded-xl bg-[#1ea54a] px-2 py-1.5 text-white shadow-inner">
          <p className="text-[0.6rem] font-extrabold uppercase leading-tight tracking-wide">Tech Lookbook</p>
          <p className="text-[1.05rem] font-extrabold uppercase leading-none">3 Tabs</p>
        </div>
        <div className="mt-[8%] w-[118%] bg-black px-2 py-2.5 text-white">
          <p className="text-[0.76rem] font-bold uppercase leading-tight tracking-[0.12em]">Tech Lookbook<br />&amp; Services</p>
          <p className="mt-1 text-[0.7rem] tracking-[0.25em]">★★★★★</p>
        </div>
        {/* Mini binder preview */}
        <div aria-hidden="true" className="relative mt-[12%] w-[72%] flex-1">
          <div className="absolute -top-1.5 left-[12%] flex gap-0.5">
            {BINDER_TABS.map((t) => <span key={t.id} className="block h-1.5 w-4 rounded-t-sm" style={{ background: t.color }} />)}
          </div>
          <div className="absolute inset-0 rounded-sm" style={PLASTIC}>
            <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ clipPath: "polygon(0 0, 50% 0, 86% 14%, 86% 100%, 0 100%)", background: "rgba(255,255,255,0.14)" }} />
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

/** Back of the cover: the inside front cover, with its own pocket and the open tab's header. */
function CoverBack({ tab, onClose }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[14px] rounded-r-[6px]" style={{ ...INSIDE, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
      <div className="absolute inset-x-[10%] top-[8%]">
        <TabHeader tab={tab} light />
        <p className="mt-6 max-w-[16rem] text-xs leading-relaxed text-white/65">Tap a tab or swipe the page to flip between dividers.</p>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[44%]" style={{ clipPath: "polygon(0 12%, 50% 0, 100% 0, 100% 100%, 0 100%)", background: "linear-gradient(180deg, rgba(255,255,255,0.14), rgba(0,0,0,0.12))", boxShadow: "inset 0 2px 0 rgba(255,255,255,0.25)" }} />
      <div aria-hidden="true" className="absolute bottom-0 left-[8%] h-[39%] w-[6%]" style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.2) 0 2px, rgba(0,0,0,0.12) 2px 4px)" }} />
    </div>
  );
}

export default function Binder({ lead }) {
  const reduce = useReducedMotion();
  const spread = useSpread();
  const [open, setOpen] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const [glow, setGlow] = useState(false);
  const [active, setActive] = useState(BINDER_TABS[0].id);
  const [dir, setDir] = useState(1);
  const idx = BINDER_TABS.findIndex((t) => t.id === active);
  const tab = BINDER_TABS[idx];
  const total = BINDER_TABS.reduce((n, t) => n + t.items.length, 0);

  const closeBinder = () => { setCoverGone(false); setOpen(false); };
  const pick = (id) => {
    setDir(BINDER_TABS.findIndex((t) => t.id === id) >= idx ? 1 : -1);
    setActive(id);
    setOpen(true);
  };
  const step = (d) => {
    const n = idx + d;
    if (n >= 0 && n < BINDER_TABS.length) pick(BINDER_TABS[n].id);
  };

  // Single screen: once the cover has swung away, take it out. Spread: it stays as the inside cover.
  const onCoverDone = () => { if (open && !spread) setCoverGone(true); };
  useEffect(() => { if (spread) setCoverGone(false); }, [spread]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") closeBinder(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    setGlow(true);
    const t = setTimeout(() => setGlow(false), 1300);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <div className="w-full overflow-x-clip pb-10 pt-10">
      {lead ? <div className="mb-14 flex justify-center">{lead}</div> : null}

      {/* Closed on a wide screen, the book slides so the cover sits centred; it slides back as it opens. */}
      <motion.div
        className={`binder-book relative mx-auto grid ${spread ? "max-w-[960px] grid-cols-2" : "max-w-[430px] grid-cols-1"}`}
        style={{ perspective: 2200 }}
        animate={{ x: spread && !open ? "-25%" : 0 }}
        transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
      >
        {spread ? <div aria-hidden="true" /> : null}

        {/* The divider page, with the cover hinged on its left edge (the rings / the hinge). */}
        <div className="relative aspect-[3/4]" style={{ transformStyle: "preserve-3d" }}>
          <Tabs active={active} onPick={pick} glow={glow} open={open} />
          <EdgeTabs onPick={pick} />

          {/* Divider sheets: the top sheet turns over on the rings (forward) or the previous one turns back down. */}
          <div id="binder-page" role="tabpanel" aria-labelledby={`tab-${active}`} className="absolute inset-0 z-10" style={{ perspective: 1800 }}>
            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={active}
                custom={dir}
                variants={SHEET}
                initial={reduce ? "still" : "enter"}
                animate="center"
                exit={reduce ? "still" : "exit"}
                style={{ transformOrigin: "left center", touchAction: "pan-y", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", backgroundImage: `${NOISE}, linear-gradient(90deg, rgba(0,0,0,0.18), transparent 7%)`, willChange: "transform" }}
                onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) step(info.offset.x < 0 ? 1 : -1); }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[14px] rounded-l-[6px] bg-[#f7f5ef] pl-11 pr-5 pt-6 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.85)] sm:pl-12 sm:pr-6"
              >
                <Holes tone="#2a2a30" />
                <div className="absolute inset-y-0 left-8 w-px bg-[#e66]/40" aria-hidden="true" />
                {!spread ? <div className="pb-2 pr-8"><TabHeader tab={tab} /></div> : null}
                <ul className="-mr-2 min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4 pr-2" aria-label={`${tab.label} builds`}>
                  {tab.items.map((it) => <Item key={it.title} item={it} color={tab.color} />)}
                </ul>
                {/* Shading that deepens as the sheet lifts off the stack */}
                <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" variants={SHADE} custom={dir} initial={reduce ? "still" : "enter"} animate="center" exit={reduce ? "still" : "exit"} style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.35), rgba(0,0,0,0.05) 60%, rgba(255,255,255,0.25))" }} />
              </motion.div>
            </AnimatePresence>
          </div>

          {open ? (
            <button
              type="button"
              onClick={closeBinder}
              aria-label="Close the binder"
              title="Close the binder"
              className="absolute right-2.5 top-2.5 z-40 grid h-7 w-7 place-items-center rounded-full bg-black/[0.06] text-sm leading-none text-black/45 transition-colors hover:bg-black/15 hover:text-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
            >
              ✕
            </button>
          ) : null}

          {open ? <Rings className="-left-[18px]" /> : null}

          {(spread || !coverGone) && (
            <motion.div
              className="absolute inset-0 z-20"
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d", willChange: "transform" }}
              initial={false}
              animate={open ? { rotateY: -180, skewY: reduce ? 0 : [0, -2.5, 0], opacity: spread ? 1 : [1, 1, 0] } : { rotateY: 0, skewY: 0, opacity: 1 }}
              transition={{ duration: reduce ? 0.01 : 1.05, ease: EASE, skewY: { duration: 1.05, times: [0, 0.45, 1] }, opacity: { duration: 1.05, times: [0, 0.8, 1] } }}
              onAnimationComplete={onCoverDone}
              aria-hidden={open && !spread ? "true" : undefined}
            >
              <CoverFront onOpen={() => setOpen(true)} reduce={reduce} total={total} />
              <CoverBack tab={tab} onClose={closeBinder} />
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
