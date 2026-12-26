import Binder from "./Binder";
import CaseStudies from "./CaseStudies";

const BASEQ_FILE_ID = "1ebXqxCnAy3TL2BxvpFlVpVemqY1XsO9t";
const BASEQ_VIEW_URL = `https://drive.google.com/file/d/${BASEQ_FILE_ID}/view?usp=sharing`;

// Pursuit's monogram, taken from pursuit.org; inherits the link's text color.
function PursuitMark({ className }) {
  return (
    <svg viewBox="0 0 36 51" fill="none" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M24.0499 16.1033C20.9578 15.7893 14.9453 16.3276 9.35855 23.4597C8.20087 24.94 7.14028 26.5996 6.17679 28.4462C5.15355 25.538 5.08633 22.5476 6.01248 19.6694C7.40916 15.3034 11.054 11.4233 15.8266 9.15811L14.6092 13.8904L18.5752 14.9072L21.6225 3.04274L9.79175 0L8.7685 3.96976L13.5486 5.2033C7.74526 8.04419 3.45064 12.7615 1.68051 18.2863C0.0224067 23.4747 0.731954 28.8574 3.73446 33.8514L3.78674 33.9336C2.05395 38.7183 0.784236 44.3701 0 50.8593H4.57097C5.2133 45.8055 6.13945 41.4919 7.26725 37.8361C11.3901 41.0882 17.2831 42.3965 23.0715 41.0732C29.8607 39.5182 34.4317 34.7111 34.9919 28.5359C35.552 22.3533 30.645 16.7762 24.0499 16.1033ZM30.4657 28.1248C30.0848 32.3337 26.9404 35.5185 22.0557 36.6399C16.327 37.9557 11.5918 35.982 8.94029 33.2159C13.0482 23.5195 18.8142 20.1404 23.5868 20.6263C27.7171 21.045 30.8018 24.4092 30.4657 28.1248Z"
      />
    </svg>
  );
}
const BASEQ_FEATURES = [
  {
    title: "AI-Powered Mentor Matching",
    text: "Instantly generates ranked, explained shortlists of mentors for founders or sessions.",
  },
  {
    title: "Automated Mentor Updates",
    text: "Keeps the 750+ mentor database accurate through automated Google Sheet syncing without manual copy-pasting.",
  },
  {
    title: "Secure Startup Intro Requests",
    text: "Allows founders to browse the mentor directory and request introductions directly.",
  },
];

// Public demo build (runs in the browser, no AWS); ?demo=org fills in the demo sign-in.
const OCI_DEMO_URL = "https://everytown-oci-demo.vercel.app/login/?demo=org";
const OPS_DEMO_URL = "https://ops-inventory-reorder-dashboard.vercel.app";
const OPS_FEATURES = [
  {
    title: "Low-stock alerts",
    text: "Flags out-of-stock and low items across every warehouse before they hold up an order.",
  },
  {
    title: "Smart reorder suggestions",
    text: "Recommends how much to order from daily usage and each supplier's lead time.",
  },
  {
    title: "One-click purchase orders",
    text: "Drafts the reorder email for each supplier, ready to copy or open in your email app.",
  },
];
const OCI_FEATURES = [
  {
    title: "A 15-minute check-in",
    text: "Simple Yes or No questions anyone on the team can answer.",
  },
  {
    title: "Transparent scoring",
    text: "A fixed scoring method rates each capacity area, so results are consistent and explainable.",
  },
  {
    title: "A plan for what to grow next",
    text: "Claude on Amazon Bedrock turns the scores into a 12-week roadmap and a shareable PDF report.",
  },
];

const INSIDE_TILES = [
  { icon: "🤝", title: 'Colla"BO"rations', sub: "Passion builds with partners", href: "#binder-page" },
  { icon: "💼", title: "B2B Builds", sub: "AI tools for teams that ship", href: "#binder-page" },
  { icon: "🏆", title: "Hackathon Winners", sub: "Built fast, judged well", href: "#binder-page" },
  { icon: "🎄", title: "Christmas Builds", sub: "Seasonal apps & games", href: "#binder-page" },
  { icon: "🎬", title: "Case Studies", sub: "Video walk-throughs", href: "#case-studies" },
  { icon: "🚀", title: "Start a Project", sub: "Tool, dashboard, app or video", href: "#starter-project" },
];

const LOOKBOOK_LINK = (
  <a
    href="https://lookbook.pursuit.org/people/bo-moldenhauer"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-black/30 py-1.5 pl-3 pr-3.5 text-sm font-medium text-white/85 ring-1 ring-white/25 ring-inset backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
  >
    <PursuitMark className="h-4 w-auto" />
    Pursuit Lookbook
    <span aria-hidden="true">↗</span>
  </a>
);

export default function FeaturedShowcase() {
  return (
    <>
      <div className="mx-auto max-w-[1100px] px-[clamp(20px,5vw,56px)] pt-[clamp(40px,6vh,76px)] text-left">
        <h2 className="text-[clamp(1.8rem,4vw,2.75rem)] font-semibold tracking-tight text-white">
          Tech Lookbook
        </h2>
        <p className="mt-2 text-lg font-medium text-white/80">
          Browse thru the builds <span aria-hidden="true">→</span>
        </p>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">What&rsquo;s Inside</p>
        {/* Six tiles: 2 columns on phones, 3 per row on wider screens; on an unfolded Duo each screen gets a column of 3 (see .inside-grid). */}
        <ul className="inside-grid mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {INSIDE_TILES.map((t) => (
            <li key={t.title}>
              <a
                href={t.href}
                className="group flex h-full min-h-[88px] flex-col justify-between rounded-2xl bg-white/[0.04] p-4 ring-1 ring-inset ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/[0.08] hover:ring-white/30 active:translate-y-0"
              >
                <span aria-hidden="true" className="text-2xl">{t.icon}</span>
                <span className="mt-3 block text-sm font-semibold leading-tight text-white sm:text-base">{t.title}</span>
                <span className="mt-1 block text-xs leading-snug text-white/55 sm:text-sm">{t.sub}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="pb-[clamp(24px,4vh,48px)]">
        {/* All three subsections in one panel, switched by tabs; nothing opens on top. */}
        <div className="mt-[clamp(24px,4vh,48px)]">
          <div className="px-[clamp(16px,4vw,56px)]"><Binder /></div>
        </div>

        <CaseStudies
          items={[
            { id: "baseq", kicker: "Pursuit capstone · Team Quay", title: "Project BaseQ", sub: "One secure platform in place of spreadsheet shuffling", poster: "/assets/poster/baseq-walkthrough.jpg", position: "left center", body: (
<>
        {/* Case study: BaseQ, placed after Bo in Colla"BO"ration. */}
        {/* Phones: text then video, stacked. Desktop: text left, video right. */}
        <div className="px-[clamp(20px,5vw,56px)] py-6 sm:py-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Case Study: Project BaseQ
            </h3>
            <p className="mt-2 max-w-3xl text-base font-medium text-white/85">
              Built to scale from day one. Need a platform like this for your team?
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              {/* Same-page anchor, as in the site nav, so the form is one tap away. */}
              <a
                href="#starter-project"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/85"
              >
                Start a project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={BASEQ_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                Open in Google Drive ↗
              </a>
            </div>
            <p className="mt-4 max-w-3xl text-white/70">
              BaseQ replaces manual spreadsheet shuffling and scattered tools with a
              single, secure platform. It powers:
            </p>
            <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-white/60 sm:text-base">
              {BASEQ_FEATURES.map((f) => (
                <li key={f.title} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-white/50" />
                  <span>
                    <span className="font-medium text-white/90">{f.title}:</span> {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 sm:mt-5 lg:mt-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 ring-inset">
              {/* Native player: plays inline on phones, with the browser's own
                  fullscreen button. faststart MP4 so it streams before fully loading. */}
              <video
                src="/assets/video/baseq-walkthrough.mp4"
                poster="/assets/poster/baseq-walkthrough.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="BaseQ walkthrough video"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
</>
            ) },
            { id: "everytown", kicker: "AWS AI for Good · NYC winner", title: "Everytown: OCI Capacity Coach", sub: "AI coach that scores capacity and plans the next 12 weeks", poster: "/assets/poster/oci-capacity-coach.jpg", position: "center 20%", body: (
<>
        {/* Case study: Everytown, placed after BaseQ. Same layout; the video is
            vertical (9:16), so it sits in a phone-width frame instead of a wide one. */}
        <div className="mx-[clamp(20px,5vw,56px)] border-t border-white/10 py-6 sm:py-8 lg:grid lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              EVERYTOWN: OCI Capacity Coach
            </h3>
            <p className="mt-2 max-w-3xl text-base font-medium text-white/85">
              NYC track winner and Finalist at AWS Breaking Barriers 2026: AI for Good.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#starter-project"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/85"
              >
                Start a project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={OCI_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                Try the live demo ↗
              </a>
              {/* Public demo login, shown so visitors know what to type. */}
              <span className="text-sm text-white/50">
                Sign-in filled in for you:{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.8em] text-white/85">demo</code>
                {" / "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.8em] text-white/85">demo</code>
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-white/70">
              Built in three days for Everytown&rsquo;s Community Safety Fund, where the
              same few people run the programs, raise the money, keep the books and
              report to funders. The coach gives them:
            </p>
            <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-white/60 sm:text-base">
              {OCI_FEATURES.map((f) => (
                <li key={f.title} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-white/50" />
                  <span>
                    <span className="font-medium text-white/90">{f.title}:</span> {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {/* Desktop: video on the left. Phones: still below the text. */}
          <div className="mx-auto mt-5 w-full max-w-[340px] lg:order-first lg:mt-0">
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 ring-inset">
              <video
                src="/assets/video/oci-capacity-coach.mp4"
                poster="/assets/poster/oci-capacity-coach.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="OCI Capacity Coach explainer video"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
</>
            ) },
            { id: "ops", kicker: "Operations dashboard", title: "Ops Inventory: Reorder Dashboard", sub: "Low stock, reorders and supplier emails in one view", poster: "/assets/poster/ops-inventory.jpg", position: "left center", body: (
<>
        {/* Case study: Ops Inventory, placed after Everytown. Text left, video right on desktop. */}
        <div className="mx-[clamp(20px,5vw,56px)] border-t border-white/10 py-6 sm:py-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Case Study: Ops Inventory: Reorder Dashboard
            </h3>
            <p className="mt-2 max-w-3xl text-base font-medium text-white/85">
              Know what&rsquo;s running low, what to reorder and who to email, at a glance.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#starter-project"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/85"
              >
                Start a project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={OPS_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 transition-colors hover:text-white"
              >
                Try the live demo ↗
              </a>
            </div>
            <p className="mt-4 max-w-3xl text-white/70">
              Ops Inventory replaces reorder spreadsheets with one dashboard across every
              warehouse. It powers:
            </p>
            <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-white/60 sm:text-base">
              {OPS_FEATURES.map((f) => (
                <li key={f.title} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-white/50" />
                  <span>
                    <span className="font-medium text-white/90">{f.title}:</span> {f.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 sm:mt-5 lg:mt-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 ring-inset">
              <video
                src="/assets/video/ops-inventory.mp4"
                poster="/assets/poster/ops-inventory.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="Ops Inventory explainer video"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
</>
            ) },
          ]}
        />
      </div>
    </>
  );
}
