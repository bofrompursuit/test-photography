/**
 * Tech Lookbook binder: every build, grouped by divider tab. Edit this file to add or change builds.
 *
 * Each item:
 *   title    project name (also the link text)
 *   url      live site or demo
 *   image    thumbnail under public/assets/img/ (gradient shows if it fails to load)
 *   summary  one or two sentences: what it does / the problem it solves (left empty: fill in)
 *   stack    skills and tech used, shown as chips
 *   (tab) short  optional shorter label for the tab itself
 *   brand    client, brand or organization, where there is one (left empty: fill in)
 *   (tab) festive  evergreen-and-gold shimmer styling for the tab, badge and side tab
 */
export const BINDER_TABS = [
  {
    "id": "passion-projects",
    "label": "Colla \"BO\" rations",
    "color": "#2f6fe4",
    "subtitle": "Joint Ventures, Team Builds & Creative Collaborations",
    "items": [
      {
        "title": "Hypeman",
        "url": "https://hypeman-lemon.vercel.app/",
        "image": "/assets/img/icon-passion-hypeman.png",
        "gradient": "linear-gradient(135deg, #365314, #0a0a0c 70%)",
        "summary": "Confidence and self-advocacy platform: silence the hecklers, log your wins and step into the arena.",
        "stack": [
          "React",
          "Vercel",
          "Web Audio API",
          "Motion design"
        ],
        "brand": ""
      },
      {
        "title": "Jonnyverse",
        "url": "https://jonnyverse.vercel.app/",
        "image": "/assets/img/icon-passion-jonnyverse.png",
        "gradient": "linear-gradient(135deg, #312e81, #0a0a0c 70%)",
        "summary": "Home of DJ Jonnypurse: mixes, bootcamp, tour dates and community.",
        "stack": [
          "Next.js",
          "Three.js",
          "Interactive storytelling",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "Fire Island Bingo",
        "url": "https://write-unify-73848034.figma.site",
        "image": "/assets/img/passion-fire-island-bingo.jpg",
        "gradient": "linear-gradient(135deg, #7c2d12, #0a0a0c 70%)",
        "summary": "Fire Island bingo game built on photo challenges, progress tracking and shareable summer moments.",
        "stack": [
          "Figma Sites",
          "Game state logic",
          "Responsive UI"
        ],
        "brand": ""
      },
      {
        "title": "123 Savoree powered by Nimble",
        "url": "https://123-savoree.vercel.app/",
        "image": "/assets/img/icon-passion-123-savoree.png",
        "gradient": "linear-gradient(135deg, #14532d, #0a0a0c 70%)",
        "summary": "Delicious things come in 3's.",
        "stack": [
          "React",
          "API integration",
          "E-commerce UX",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "Soarin' Mom&Daddy",
        "url": "https://bofrompursuit.github.io/Soar/",
        "image": "/assets/img/passion-soarin-mom-daddy.jpg",
        "gradient": "linear-gradient(135deg, #0c4a6e, #0a0a0c 70%)",
        "summary": "Work-life balance platform for parents.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript",
          "GitHub Pages",
          "CSS animation"
        ],
        "brand": ""
      },
      {
        "title": "Going Up",
        "url": "https://goingup.vercel.app",
        "image": "/assets/img/icon-passion-going-up.png",
        "gradient": "linear-gradient(135deg, #115e59, #0a0a0c 70%)",
        "summary": "A scroll-driven mobile experience.",
        "stack": [
          "Scroll-driven mobile experience",
          "TypeScript",
          "Next.js",
          "Framer Motion",
          "Lottie",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "Next Steps.IO",
        "url": "https://github.com/bofrompursuit/NEXTSTEPS.IO",
        "image": "/assets/img/icon-passion-nextsteps.png",
        "gradient": "linear-gradient(135deg, #1e40af, #0a0a0c 70%)",
        "summary": "Voice-first life-transition coach: tell Peaches where you are and where you want to be, and she builds a 4-week plan.",
        "stack": [
          "Voice-first life-transition coach",
          "TypeScript",
          "Next.js",
          "Three.js",
          "Anthropic Claude API"
        ],
        "brand": ""
      }
    ]
  },
  {
    "id": "b2b-builds",
    "label": "B2B Builds",
    "color": "#1ea54a",
    "subtitle": "Technical Solutions & AI Production Tools",
    "items": [
      {
        "title": "AdCraft+",
        "url": "https://adcraft-ai-studio-7225.bolt.host",
        "image": "/assets/img/icon-b2b-adcraft.svg",
        "gradient": "linear-gradient(135deg, #4c1d95, #0a0a0c 70%)",
        "summary": "AI ad-creative studio for generating, iterating on and exporting campaign-ready ad variations.",
        "stack": [
          "Bolt.new",
          "Generative AI",
          "Ad creative workflows"
        ],
        "brand": ""
      },
      {
        "title": "RAIVALRY",
        "url": "https://rivalry-insight-engine.lovable.app/",
        "image": "/assets/img/icon-b2b-raivalry.png",
        "gradient": "linear-gradient(135deg, #0f3460, #0a0a0c 70%)",
        "summary": "Competitive-intelligence engine that benchmarks rival brands and surfaces positioning gaps.",
        "stack": [
          "TypeScript",
          "React",
          "TanStack Start",
          "Tailwind CSS",
          "Recharts",
          "Lovable"
        ],
        "brand": ""
      },
      {
        "title": "justif.AI",
        "url": "https://viral-snare-18430086.figma.site",
        "image": "/assets/img/b2b-justifai.jpg",
        "gradient": "linear-gradient(135deg, #1e3a8a, #0a0a0c 70%)",
        "summary": "Decision-support tool that assembles evidence-backed justifications for campaign spend.",
        "stack": [
          "Figma Sites",
          "SEC EDGAR data",
          "Contract analytics"
        ],
        "brand": ""
      },
      {
        "title": "SOCIAL STUDIO",
        "url": "https://canonical-store-production.weweb.io/",
        "image": "/assets/img/b2b-social-studio.jpg",
        "gradient": "linear-gradient(135deg, #831843, #0a0a0c 70%)",
        "summary": "Centralized production and scheduling workspace for brand social content.",
        "stack": [
          "WeWeb",
          "No-code app building",
          "Content scheduling"
        ],
        "brand": ""
      },
      {
        "title": "Assetify",
        "url": "https://serene-clad-90305952.figma.site",
        "image": "/assets/img/b2b-assetify.jpg",
        "gradient": "linear-gradient(135deg, #164e63, #0a0a0c 70%)",
        "summary": "Brand asset library that keeps approved creative organized, searchable and on-spec.",
        "stack": [
          "Figma Sites",
          "Client portal UX",
          "Media galleries"
        ],
        "brand": ""
      },
      {
        "title": "Signal Board",
        "url": "https://dash-beau-zys2.vercel.app/",
        "image": "/assets/img/b2b-signal-board.jpg",
        "gradient": "linear-gradient(135deg, #14532d, #0a0a0c 70%)",
        "summary": "Dashboard maker that turns pasted data and files into charts",
        "stack": [
          "JavaScript",
          "D3.js",
          "Anthropic Claude API",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "BaseQ",
        "url": "https://baseq.vercel.app/login",
        "image": "/assets/img/icon-passion-baseq.png",
        "gradient": "linear-gradient(135deg, #1d4ed8, #0a0a0c 70%)",
        "summary": "Mentor matching for QUAY Acceleration, New York's accelerator for international startups.",
        "stack": [
          "Mentor matching for Quay",
          "TypeScript",
          "React",
          "Supabase (Postgres)",
          "Slack Bolt",
          "Claude API"
        ],
        "brand": ""
      },
      {
        "title": "AI Finance Consultant",
        "url": "https://ai-finance-consultan-jdx3.bolt.host/",
        "image": "/assets/img/icon-passion-ai-finance.svg",
        "gradient": "linear-gradient(135deg, #1e3a8a, #0a0a0c 70%)",
        "summary": "Interactive 6-month career transition plan with coursework and milestones",
        "stack": [
          "Bolt.new"
        ],
        "brand": ""
      }
    ]
  },
  {
    "id": "hackathon-winners",
    "label": "Hackathon Winners",
    "short": "Hackathon Winners",
    "color": "#7c3aed",
    "subtitle": "Award-Winning Builds, Live Sprints & Team Projects",
    "items": [
      {
        "title": "Festie Bestie",
        "url": "https://bofrompursuit.github.io/Festie-Bestie/",
        "image": "/assets/img/hack-festie-bestie.png",
        "gradient": "linear-gradient(135deg, #a21caf, #0a0a0c 70%)",
        "summary": "Festival companion: lineup, map and schedule, a friend finder with meetup pins, favorites to Google Calendar and an offline survival guide.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript",
          "Service Worker (offline)",
          "GitHub Pages"
        ],
        "brand": ""
      },
      {
        "title": "Pigeon of Generosity",
        "url": "https://anthropicxpursuithackathon.vercel.app/",
        "image": "/assets/img/xmas-pigeon-generosity.png",
        "gradient": "linear-gradient(135deg, #3f6212, #0a0a0c 70%)",
        "summary": "Gamified group volunteering powered by Claude: turns wanting to give back into action that feels personal, immediate and doable.",
        "stack": [
          "TypeScript",
          "Vite",
          "Piper TTS"
        ],
        "brand": ""
      },
      {
        "title": "ThreadTrace.io",
        "url": "https://saishwaryashinde-arch.github.io/ClimateAIHackathon/",
        "image": "/assets/img/icon-b2b-threadtrace.png",
        "gradient": "linear-gradient(135deg, #3f6212, #0a0a0c 70%)",
        "summary": "Apparel take-back audit dashboard with a rule-based guide",
        "stack": [
          "HTML",
          "JavaScript",
          "GitHub Pages",
          "Climate AI Hackathon"
        ],
        "brand": ""
      },
      {
        "title": "Choose Your Adventure NYC",
        "url": "https://wake-bush-18609568.figma.site",
        "image": "/assets/img/collab-choose-your-adventure-nyc.jpg",
        "gradient": "linear-gradient(135deg, #1e1b4b, #0a0a0c 70%)",
        "summary": "Randomizer that plans your NYC night out around your vibe, crew and budget.",
        "stack": [
          "Figma Sites",
          "Mapbox",
          "Branching narrative"
        ],
        "brand": ""
      },
      {
        "title": "Fanzone: Unlocked",
        "url": "https://unlocked-zeta.vercel.app/",
        "image": "/assets/img/collab-fanzone-unlocked.jpg",
        "gradient": "linear-gradient(135deg, #581c87, #0a0a0c 70%)",
        "summary": "Land in any World Cup host city and instantly see where the action is, who to meet and what's next.",
        "stack": [
          "Vercel",
          "React",
          "Figma"
        ],
        "brand": ""
      },
      {
        "title": "Amplif/AI Block Party App",
        "url": "https://envoy-groove-15308077.figma.site",
        "image": "/assets/img/collab-amplifai-block-party.jpg",
        "gradient": "linear-gradient(135deg, #b45309, #0a0a0c 70%)",
        "summary": "Block party planning with vendor layouts, AI-powered scheduling and inclusive community features.",
        "stack": [
          "Figma Sites",
          "AI APIs",
          "Event tooling"
        ],
        "brand": ""
      },
      {
        "title": "Everytown: OCI Capacity Coach",
        "url": "https://everytown-oci-demo.vercel.app/login/?demo=org",
        "image": "/assets/img/icon-everytown-oci.svg",
        "gradient": "linear-gradient(135deg, #001c60, #0a0a0c 70%)",
        "summary": "AWS Breaking Barriers 2026 NYC winner: a strength-based learning tool for the Organizational Capacity Index, built in three days for Everytown's Community Safety Fund.",
        "stack": [
          "Python",
          "Flask",
          "AWS Lambda",
          "API Gateway",
          "OpenTelemetry",
          "AWS Breaking Barriers 2026",
          "AI for Good",
          "NYC Winner"
        ],
        "brand": "Everytown"
      }
    ]
  },
  {
    "id": "christmas-builds",
    "label": "Christmas Builds",
    "color": "#c8102e",
    "festive": true,
    "subtitle": "Holiday Apps, Games & Hackathon Builds",
    "items": [
      {
        "title": "Santa Claude",
        "url": "https://santa-claude-silk.vercel.app/",
        "image": "/assets/img/xmas-santa-claude.png",
        "gradient": "linear-gradient(135deg, #7f1d1d, #0a0a0c 70%)",
        "summary": "A Santa assistant powered by Claude, with camera features that bring real-time holiday magic to life.",
        "stack": [
          "Swift",
          "iOS"
        ],
        "brand": ""
      },
      {
        "title": "Silent Wish",
        "url": "https://silent-wish-delta.vercel.app/",
        "image": "/assets/img/xmas-silent-wish.png",
        "gradient": "linear-gradient(135deg, #14532d, #0a0a0c 70%)",
        "summary": "Secret Santa, digitized: effortless gift swaps and festive surprises.",
        "stack": [
          "TypeScript",
          "Neon Postgres",
          "Vercel Blob",
          "iOS"
        ],
        "brand": ""
      },
      {
        "title": "North Pole Odds",
        "url": "https://north-pole-odds.vercel.app/",
        "image": "/assets/img/xmas-north-pole-odds.png",
        "gradient": "linear-gradient(135deg, #1e3a8a, #0a0a0c 70%)",
        "summary": "Dark-mode, play-money prediction market with 7-day price charts on NYC weather, Santa logistics and holiday pop culture.",
        "stack": [
          "TypeScript",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "GTA XVI: Sleigh Run",
        "url": "https://gtaxvi-velocity-adtech.base44.app/",
        "image": "/assets/img/xmas-gta-xvi.png",
        "gradient": "linear-gradient(135deg, #713f12, #0a0a0c 70%)",
        "summary": "Retro-synthwave holiday endless runner: fly a sleigh over rooftops, dodge chimneys, fire Cane Turbo boosts and steal presents.",
        "stack": [
          "JavaScript",
          "Base44"
        ],
        "brand": ""
      },
      {
        "title": "NYC Bingo (Christmas Edition)",
        "url": "https://nyc-christmas-bingo.pages.dev/",
        "image": "/assets/img/xmas-nyc-bingo.png",
        "gradient": "linear-gradient(135deg, #991b1b, #0a0a0c 70%)",
        "summary": "Camera-powered photo scavenger hunt around New York's iconic holiday spots, with saved progress and custom board exports.",
        "stack": [
          "TypeScript",
          "Vite",
          "Cloudflare Pages"
        ],
        "brand": ""
      },
      {
        "title": "Spectacular: Christmas tree decorator",
        "url": "https://github.com/bofrompursuit/christmas-tree-decorator",
        "image": "/assets/img/xmas-spectacular-tree.jpg",
        "gradient": "linear-gradient(135deg, #14532d, #0a0a0c 70%)",
        "summary": "AR lens for Snap Spectacles: pick a tree size, hang ornaments with your own hands, then light it for a snowfall-and-sparkles finale.",
        "stack": [
          "TypeScript",
          "Lens Studio",
          "Snap Spectacles",
          "Spectacles Interaction Kit",
          "UI Kit"
        ],
        "brand": ""
      }
    ]
  }
];
