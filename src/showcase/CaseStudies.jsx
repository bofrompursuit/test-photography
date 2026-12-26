import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Case studies, collapsed: a full-width row of video thumbnails with titles. Clicking one opens its details
 * (text and video) in a panel below; clicking it again, or the Close button, folds it away.
 */
export default function CaseStudies({ items }) {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState(null);
  const current = items.find((it) => it.id === openId);

  return (
    <section id="case-studies" aria-label="Case studies" className="scroll-mt-24 px-[clamp(20px,5vw,56px)] py-10 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Case studies</p>
      <p className="mb-6 mt-2 text-sm text-white/60">Tap a build to watch the walk-through and read how it works.</p>
      <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
        {items.map((it) => {
          const on = it.id === openId;
          return (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => setOpenId(on ? null : it.id)}
                aria-expanded={on}
                aria-controls="case-study-panel"
                className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black text-left ring-1 ring-inset transition sm:aspect-[4/3] ${on ? "ring-2 ring-white/80" : "ring-white/10 hover:ring-white/30"}`}
              >
                <img src={it.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" style={{ objectPosition: it.position || "center" }} decoding="async" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <span aria-hidden="true" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-black shadow-lg transition-transform group-hover:scale-110">
                  {on ? "✕" : "▶"}
                </span>
                <span className="absolute inset-x-4 bottom-4">
                  <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/60">{it.kicker}</span>
                  <span className="mt-1 block text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl">{it.title}</span>
                  {it.sub ? <span className="mt-1 block text-xs leading-snug text-white/70 sm:text-sm">{it.sub}</span> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence initial={false} mode="wait">
        {current ? (
          <motion.div
            key={current.id}
            id="case-study-panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="relative mt-6 rounded-2xl bg-white/[0.03] ring-1 ring-white/10 ring-inset">
              <button type="button" onClick={() => setOpenId(null)} className="absolute right-2 top-2 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-3 text-xs font-semibold text-white/60 hover:text-white">
                Close ✕
              </button>
              <div className="[&>div]:mx-0 [&>div]:border-0 [&>div]:px-5 sm:[&>div]:px-8">{current.body}</div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
