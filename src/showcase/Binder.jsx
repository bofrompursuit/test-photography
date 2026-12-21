import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BINDER_TABS } from "./binder-data";
import ShowcaseImage from "./ShowcaseImage";

/**
 * Tech Lookbook as a tabbed binder: a closed cover, a 3D page-turn to open it, then colour-coded divider tabs
 * (always visible) that flip between the three groups of builds. Desktop shows a two-page spread; phones a single
 * page with the tabs as a row on top. All builds come from binder-data.js.
 */

const COVER = "#e5402f";
const EASE = [0.65, 0, 0.35, 1];

// Matte plastic: fine diagonal grain plus a soft top light. Pure CSS, no image.
const MATTE = {
  backgroundImage:
    "linear-gradient(160deg, rgba(255,255,255,0.18), rgba(255,255,255,0) 40%)," +
    "repeating-linear-gradient(45deg, rgba(0,0,0,0.035) 0 2px, rgba(255,255,255,0.03) 2px 4px)",
};

function Holes({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute left-3 top-0 bottom-0 flex flex-col justify-around py-10 sm:left-4 ${className}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="block h-4 w-4 rounded-full bg-[#0a0a0c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.6),0_1px_0_rgba(255,255,255,0.25)] sm:h-5 sm:w-5" />
      ))}
    </div>
  );
}

function Tabs({ active, onPick, glow, open }) {
  return (
    <div role="tablist" aria-label="Lookbook sections" className="sticky top-[72px] z-30 flex gap-1.5 px-3 sm:static sm:z-20 sm:gap-2 sm:pl-16 sm:pr-6">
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
            animate={glow ? { y: [0, -8, 0], boxShadow: ["0 0 0 0 rgba(255,255,255,0)", `0 0 26px 4px ${t.color}`, "0 0 0 0 rgba(255,255,255,0)"] } : { y: on ? -4 : 0, boxShadow: "0 0 0 0 rgba(255,255,255,0)" }}
            transition={glow ? { duration: 0.7, delay: 0.25 + i * 0.28, ease: "easeInOut" } : { type: "spring", stiffness: 400, damping: 30 }}
            whileHover={{ y: -6 }}
            className="relative flex-1 rounded-t-xl px-2 pb-3 pt-2.5 text-center text-[0.72rem] font-semibold leading-tight text-white sm:flex-none sm:px-5 sm:text-sm"
            style={{ background: t.color, ...MATTE, opacity: !open || on ? 1 : 0.82 }}
          >
            {t.label}
          </motion.button>
        );
      })}
    </div>
  );
}

function Item({ item, color }) {
  return (
    <li className="flex gap-3.5 rounded-2xl bg-white p-3 shadow-[0_1px_0_rgba(0,0,0,0.06)] ring-1 ring-black/5 sm:p-3.5">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-16">
        <ShowcaseImage src={item.image} gradient={item.gradient} alt="" />
      </div>
      <div className="min-w-0 flex-1">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#17171c] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-black/40"
        >
          {item.title}
          <span aria-hidden="true" className="text-xs" style={{ color }}>↗</span>
        </a>
        {item.brand ? <p className="text-xs font-medium text-black/50">{item.brand}</p> : null}
        {item.summary ? <p className="mt-1 text-sm leading-snug text-black/70">{item.summary}</p> : null}
        {item.stack?.length ? (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Skills and tech">
            {item.stack.map((s) => (
              <li key={s} className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[0.7rem] font-medium text-black/65">{s}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

export default function Binder({ intro, lead }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const [glow, setGlow] = useState(false);
  const [active, setActive] = useState(BINDER_TABS[0].id);
  const pageRef = useRef(null);
  const tab = BINDER_TABS.find((t) => t.id === active);

  const openBinder = () => {
    setOpen(true);
    if (reduce) setCoverGone(true);
  };
  const closeBinder = () => { setCoverGone(false); setOpen(false); };

  // Once the cover has turned, run the tab highlight sequence once.
  useEffect(() => {
    if (!coverGone) return undefined;
    setGlow(true);
    const t = setTimeout(() => setGlow(false), 1800);
    return () => clearTimeout(t);
  }, [coverGone]);

  const pick = (id) => {
    if (!open) openBinder();
    setActive(id);
  };

  return (
    <div className="mx-auto w-full max-w-[1120px]">
      {lead ? <div className="mb-6 flex justify-center">{lead}</div> : null}

      <div className="relative" style={{ perspective: 2400 }}>
        <Tabs active={active} onPick={pick} glow={glow} open={open} />

        {/* The binder: interior page (always rendered) with the cover on top until it turns. */}
        <div className="relative -mt-px min-h-[560px] rounded-[22px] sm:min-h-[620px]" style={{ transformStyle: "preserve-3d" }}>
          <div className="absolute inset-0 rounded-[22px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]" style={{ background: COVER, ...MATTE }} aria-hidden="true" />

          {/* Interior divider page */}
          <div
            id="binder-page"
            ref={pageRef}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            aria-hidden={!coverGone && !reduce ? "true" : undefined}
            className={`relative m-2 min-h-[544px] overflow-hidden rounded-[18px] bg-[#f6f4ef] sm:m-2.5 sm:min-h-[600px] ${coverGone ? "" : "max-h-[544px] sm:max-h-[600px]"}`}
          >
            <Holes className="hidden opacity-70 sm:flex" />
            <div className="absolute inset-y-0 left-0 w-1.5 sm:w-2" style={{ background: tab.color }} aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, rotateY: -12, x: 24 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 10, x: -24 }}
                transition={{ duration: 0.35, ease: EASE }}
                style={{ transformOrigin: "left center" }}
                className="grid gap-6 py-6 pl-5 pr-4 sm:pl-16 sm:pr-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-10 lg:py-9"
              >
                {/* Left page: the divider's title */}
                <div className="lg:border-r lg:border-black/10 lg:pr-8">
                  <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white" style={{ background: tab.color }}>
                    {tab.items.length} builds
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#17171c] sm:text-3xl">{tab.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/60 sm:text-base">{tab.subtitle}</p>
                  <button
                    type="button"
                    onClick={closeBinder}
                    className="mt-5 hidden text-sm font-medium text-black/50 underline-offset-4 hover:text-black hover:underline lg:inline-block"
                  >
                    Close the binder
                  </button>
                </div>
                {/* Right page: the builds */}
                <ul className="grid gap-2.5 sm:grid-cols-2 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1">
                  {tab.items.map((it) => <Item key={it.title} item={it} color={tab.color} />)}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Front cover: turns open on the left spine, then leaves the way. */}
          {!coverGone && (
            <motion.div
              className="absolute inset-0 z-10 overflow-hidden rounded-[22px]"
              style={{ background: COVER, ...MATTE, transformOrigin: "left center", backfaceVisibility: "hidden" }}
              initial={false}
              animate={open ? { rotateY: -165, opacity: [1, 1, 0] } : { rotateY: 0, opacity: 1 }}
              transition={{ duration: 1.1, ease: EASE, opacity: { duration: 1.1, times: [0, 0.75, 1] } }}
              onAnimationComplete={() => { if (open) setCoverGone(true); }}
            >
              <Holes />
              {/* Diagonal front pocket */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[42%]"
                style={{ background: "rgba(255,255,255,0.08)", clipPath: "polygon(0 18%, 52% 18%, 70% 0, 100% 0, 100% 100%, 0 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)" }}
              />
              <p className="absolute left-12 top-6 text-sm font-semibold italic text-white/80 sm:left-16">Bo.</p>
              <div className="relative flex h-full flex-col items-center justify-center px-12 py-16 text-center sm:px-20">
                {/* Label panel, like the binder's product label */}
                <div className="w-full max-w-md overflow-hidden rounded-xl bg-white text-[#17171c] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
                  <div className="bg-[#16a34a] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white">
                    {BINDER_TABS.reduce((n, t) => n + t.items.length, 0)} builds · {BINDER_TABS.length} tabs
                  </div>
                  <div className="bg-[#17171c] px-5 py-5 text-white">
                    <p aria-hidden="true" className="text-[clamp(1.6rem,3.6vw,2.5rem)] font-semibold leading-tight tracking-tight">Tech Lookbook &amp; Services</p>
                  </div>
                  {intro ? <p className="px-5 py-4 text-sm leading-relaxed text-black/60">{intro}</p> : null}
                </div>
                <motion.button
                  type="button"
                  onClick={openBinder}
                  aria-controls="binder-page"
                  aria-expanded={open}
                  animate={reduce ? undefined : { scale: [1, 1.05, 1], boxShadow: ["0 0 0 0 rgba(255,255,255,0.55)", "0 0 0 14px rgba(255,255,255,0)", "0 0 0 0 rgba(255,255,255,0)"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.07, rotate: -1.5 }}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-[#17171c] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                >
                  Open the Page
                  <span aria-hidden="true">→</span>
                </motion.button>
                <p className="mt-3 text-xs text-white/75">Or pick a tab above</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
