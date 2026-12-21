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
 */
export const BINDER_TABS = [
  {
    "id": "passion-projects",
    "label": "Passion Projects",
    "color": "#f0614f",
    "subtitle": "Personal Apps, Digital Experiences & Side Projects",
    "items": [
      {
        "title": "Hypeman",
        "url": "https://hypeman-lemon.vercel.app/",
        "image": "/assets/img/passion-hypeman.jpg",
        "gradient": "linear-gradient(135deg, #365314, #0a0a0c 70%)",
        "summary": "",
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
        "image": "/assets/img/passion-jonnyverse.jpg",
        "gradient": "linear-gradient(135deg, #312e81, #0a0a0c 70%)",
        "summary": "",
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
        "summary": "",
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
        "image": "/assets/img/passion-123-savoree.jpg",
        "gradient": "linear-gradient(135deg, #14532d, #0a0a0c 70%)",
        "summary": "",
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
        "summary": "",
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
        "image": "/assets/img/passion-going-up.jpg",
        "gradient": "linear-gradient(135deg, #115e59, #0a0a0c 70%)",
        "summary": "",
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
        "title": "AI Finance Consultant",
        "url": "https://ai-finance-consultan-jdx3.bolt.host/",
        "image": "/assets/img/passion-ai-finance.jpg",
        "gradient": "linear-gradient(135deg, #1e3a8a, #0a0a0c 70%)",
        "summary": "Interactive 6-month career transition plan with coursework and milestones",
        "stack": [
          "Bolt.new"
        ],
        "brand": ""
      },
      {
        "title": "Next Steps.IO",
        "url": "https://github.com/bofrompursuit/NEXTSTEPS.IO",
        "image": "/assets/img/passion-nextsteps.jpg",
        "gradient": "linear-gradient(135deg, #1e40af, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Voice-first life-transition coach",
          "TypeScript",
          "Next.js",
          "Three.js",
          "Anthropic Claude API"
        ],
        "brand": ""
      },
      {
        "title": "BaseQ",
        "url": "https://baseq.vercel.app/login",
        "image": "/assets/img/passion-baseq.jpg",
        "gradient": "linear-gradient(135deg, #1d4ed8, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Mentor matching for Quay",
          "TypeScript",
          "React",
          "Supabase (Postgres)",
          "Slack Bolt",
          "Claude API"
        ],
        "brand": ""
      }
    ]
  },
  {
    "id": "b2b-builds",
    "label": "B2B Builds",
    "color": "#3b82f6",
    "subtitle": "Technical Solutions & AI Production Tools",
    "items": [
      {
        "title": "AdCraft+",
        "url": "https://adcraft-ai-studio-7225.bolt.host",
        "image": "/assets/img/b2b-adcraft.jpg",
        "gradient": "linear-gradient(135deg, #4c1d95, #0a0a0c 70%)",
        "summary": "AI ad-creative studio for generating, iterating on and exporting campaign-ready ad variations.",
        "stack": [],
        "brand": ""
      },
      {
        "title": "RAIVALRY",
        "url": "https://rivalry-insight-engine.lovable.app/",
        "image": "/assets/img/b2b-raivalry.jpg",
        "gradient": "linear-gradient(135deg, #0f3460, #0a0a0c 70%)",
        "summary": "Competitive-intelligence engine that benchmarks rival brands and surfaces positioning gaps.",
        "stack": [],
        "brand": ""
      },
      {
        "title": "justif.AI",
        "url": "https://viral-snare-18430086.figma.site",
        "image": "/assets/img/b2b-justifai.jpg",
        "gradient": "linear-gradient(135deg, #1e3a8a, #0a0a0c 70%)",
        "summary": "Decision-support tool that assembles evidence-backed justifications for campaign spend.",
        "stack": [],
        "brand": ""
      },
      {
        "title": "SOCIAL STUDIO",
        "url": "https://canonical-store-production.weweb.io/",
        "image": "/assets/img/b2b-social-studio.jpg",
        "gradient": "linear-gradient(135deg, #831843, #0a0a0c 70%)",
        "summary": "Centralized production and scheduling workspace for brand social content.",
        "stack": [],
        "brand": ""
      },
      {
        "title": "Assetify",
        "url": "https://serene-clad-90305952.figma.site",
        "image": "/assets/img/b2b-assetify.jpg",
        "gradient": "linear-gradient(135deg, #164e63, #0a0a0c 70%)",
        "summary": "Brand asset library that keeps approved creative organized, searchable and on-spec.",
        "stack": [],
        "brand": ""
      },
      {
        "title": "ThreadTrace.io",
        "url": "https://saishwaryashinde-arch.github.io/ClimateAIHackathon/",
        "image": "/assets/img/b2b-threadtrace.jpg",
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
        "title": "AdRadar AI",
        "url": "https://9r7f3vztcl.zite.so/auth/login",
        "image": "/assets/img/b2b-adradar.jpg",
        "gradient": "linear-gradient(135deg, #166534, #0a0a0c 70%)",
        "summary": "Zite (AI no-code app builder by Fillout)",
        "stack": [
          "AI ad-intelligence app"
        ],
        "brand": ""
      },
      {
        "title": "PricePulse AI",
        "url": "https://pricepulse-tau.vercel.app/",
        "image": "/assets/img/b2b-pricepulse.jpg",
        "gradient": "linear-gradient(135deg, #4d7c0f, #0a0a0c 70%)",
        "summary": "Retail intelligence engine tracking prices, inventory signals and competitor drops",
        "stack": [
          "Next.js",
          "React",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "CTR Pulse AI",
        "url": "https://pulse-copy-wizard.lovable.app/",
        "image": "/assets/img/b2b-ctr-pulse.jpg",
        "gradient": "linear-gradient(135deg, #065f46, #0a0a0c 70%)",
        "summary": "Scores ad headlines and email subject lines for predicted CTR and spam triggers",
        "stack": [
          "Lovable",
          "React",
          "TypeScript"
        ],
        "brand": ""
      },
      {
        "title": "Forth Catalog Flow",
        "url": "https://forth-catalog-flow.base44.app/login",
        "image": "/assets/img/b2b-forth-catalog.jpg",
        "gradient": "linear-gradient(135deg, #115e59, #0a0a0c 70%)",
        "summary": "Base44 (AI no-code app builder)",
        "stack": [
          "Catalog workflow app"
        ],
        "brand": ""
      }
    ]
  },
  {
    "id": "partners-collaboration",
    "label": "Partners & Collaboration",
    "short": "Partners & Collab",
    "color": "#f59e0b",
    "subtitle": "Featured Teamwork, Award-Winning builds & Joint Ventures",
    "items": [
      {
        "title": "Fanzone: Unlocked",
        "url": "https://unlocked-zeta.vercel.app/",
        "image": "/assets/img/collab-fanzone-unlocked.jpg",
        "gradient": "linear-gradient(135deg, #581c87, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Vercel",
          "React",
          "Figma"
        ],
        "brand": ""
      },
      {
        "title": "Meet me in time",
        "url": "https://stony-import-17203635.figma.site",
        "image": "/assets/img/collab-meet-me-in-time.jpg",
        "gradient": "linear-gradient(135deg, #155e75, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Figma Sites",
          "Framer Motion"
        ],
        "brand": ""
      },
      {
        "title": "Choose Your Adventure NYC",
        "url": "https://wake-bush-18609568.figma.site",
        "image": "/assets/img/collab-choose-your-adventure-nyc.jpg",
        "gradient": "linear-gradient(135deg, #1e1b4b, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Figma Sites",
          "Mapbox",
          "Branching narrative"
        ],
        "brand": ""
      },
      {
        "title": "Last Onboarder",
        "url": "https://lastonboarder.lovable.app",
        "image": "/assets/img/collab-last-onboarder.jpg",
        "gradient": "linear-gradient(135deg, #9d174d, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Lovable",
          "Supabase",
          "React"
        ],
        "brand": ""
      },
      {
        "title": "Amplif/AI Block Party App",
        "url": "https://envoy-groove-15308077.figma.site",
        "image": "/assets/img/collab-amplifai-block-party.jpg",
        "gradient": "linear-gradient(135deg, #b45309, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Figma Sites",
          "AI APIs",
          "Event tooling"
        ],
        "brand": ""
      },
      {
        "title": "Curious Cats",
        "url": "https://curiouscats.vercel.app/",
        "image": "/assets/img/collab-curious-cats.jpg",
        "gradient": "linear-gradient(135deg, #86198f, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "React",
          "Three.js",
          "ElevenLabs voice",
          "RevenueCat",
          "Vercel"
        ],
        "brand": ""
      },
      {
        "title": "SMURF: AML",
        "url": "https://smurf-aml.vercel.app/ui/",
        "image": "/assets/img/collab-smurf-aml.jpg",
        "gradient": "linear-gradient(135deg, #7e22ce, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Money Talks 2 hackathon",
          "AI model benchmark",
          "Anti-money-laundering"
        ],
        "brand": ""
      },
      {
        "title": "AURAAFIT",
        "url": "https://www.auraafit.tech/",
        "image": "/assets/img/collab-auraafit.jpg",
        "gradient": "linear-gradient(135deg, #6d28d9, #0a0a0c 70%)",
        "summary": "Retail & foot-traffic intelligence engine",
        "stack": [],
        "brand": ""
      },
      {
        "title": "Flagstate",
        "url": "https://flagstate.vercel.app/#research",
        "image": "/assets/img/collab-flagstate.jpg",
        "gradient": "linear-gradient(135deg, #5b21b6, #0a0a0c 70%)",
        "summary": "",
        "stack": [
          "Daytona HackSprint NYC",
          "Sanctions lookup",
          "Voice",
          "Live investigator agent"
        ],
        "brand": ""
      }
    ]
  }
];
