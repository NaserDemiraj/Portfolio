export type ProjectLink = { href: string; label: string; kind: 'demo' | 'code' };

export type Shot = { src: string; alt: string; width: number; height: number; position?: string; aspect?: string };

export type FeaturedProject = {
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  stack: string[];
  link?: ProjectLink;
  /** Text in the browser frame's address bar; defaults to the link's host. */
  frameLabel?: string;
  image: Shot;
  /** Optional second shot that fades in on hover. */
  hoverImage?: Shot;
};

export type SideProject = {
  title: string;
  summary: string;
  stack: string;
  link?: ProjectLink;
};

export const featured: FeaturedProject[] = [
  {
    title: 'AI Receptionist — AI Employee SaaS',
    tag: 'multi-tenant SaaS · 2026',
    summary: 'My own multi-tenant SaaS that gives any small business a 24/7 AI employee on its website. Tested with MAMAJ Furniture as the demo business.',
    highlights: [
      'Recommends products from a live catalog, captures leads and books appointments',
      'Answers each customer in their own language, detected per message, and hands off to a human agent',
      'Every business is isolated by org-scoped tenancy; each also gets a generated public website',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase Postgres', 'Prisma', 'Groq tool use'],
    link: { href: 'https://github.com/NaserDemiraj/AiReceptionist', label: 'View code', kind: 'code' },
    frameLabel: 'ai-receptionist · mamaj demo',
    image: {
      src: '/projects/ai-receptionist-widget.webp',
      alt: 'The chat widget on the MAMAJ Furniture demo store: asked for a grey corner sofa under €900, Sara recommends the Oslo Corner Sofa with product cards',
      width: 1520,
      height: 1400,
      aspect: '76 / 70',
    },
    hoverImage: {
      src: '/projects/ai-receptionist-inbox.webp',
      alt: 'The business dashboard inbox showing the same conversation, handled by the AI with a searchProducts tool call',
      width: 1520,
      height: 1400,
      aspect: '76 / 70',
    },
  },
  {
    title: 'EG Electronics — E-Commerce Platform',
    tag: 'paid client project · 2025',
    summary:
      'A production-ready full-stack store, delivered directly for a paying client.',
    highlights: [
      'Product management, cart, auth and order-processing workflows',
      'Worked with the client directly on requirements and fixes',
      'Responsive across desktop and mobile',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Neon Postgres'],
    link: { href: 'https://mvc-electronic.vercel.app/', label: 'Live demo', kind: 'demo' },
    image: { src: '/projects/eg-electronics.webp', alt: 'EG Electronics storefront home page', width: 1600, height: 800 },
  },
  {
    title: 'HumanFlow — AI Writing Platform',
    tag: 'AI SaaS · 2026',
    summary: 'A full writing workspace: humanize, detect, check and rewrite text, with accounts, quotas and a public API.',
    highlights: [
      '14 rewrite modes streamed token by token, chained up to 6 deep, reviewed in a word-level diff',
      'Rewrites inside your original DOCX without breaking styles, tables or images; OCR for scans',
      'Plans and quotas, document history, exports, and a developer API with per-key rate limits',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'Neon Postgres', 'Groq'],
    link: { href: 'https://github.com/NaserDemiraj/AiHumanizer', label: 'View code', kind: 'code' },
    frameLabel: 'humanflow · local build',
    image: {
      src: '/projects/humanflow.webp',
      alt: 'HumanFlow landing page: "Write naturally. Publish confidently." beside an editor preview with human and AI scores',
      width: 1600,
      height: 800,
    },
  },
  {
    title: 'VerifyNews — AI Fact-Checker',
    tag: 'BSc thesis · AI platform · 2026',
    summary:
      'Paste an article or a link, or click the browser extension on any page, and get a credibility score with the red flags behind it, checked against live web sources.',
    highlights: [
      'An LLM grounded in web search, with fallback across Groq, Gemini and other providers',
      'Defended against prompt injection: no attack in the thesis tests changed a verdict on the production model',
      'Evaluated in 8 languages, and against a classic baseline that falls apart on a new dataset',
    ],
    stack: ['C# / .NET 8', 'Next.js', 'Neon Postgres', 'Browser extension', 'Docker'],
    link: {
      href: 'https://fake-news-detector-thesis-topic.vercel.app/landing.html',
      label: 'Live demo',
      kind: 'demo',
    },
    image: {
      src: '/projects/truthlens.webp',
      alt: 'TruthLens AI fake news detector landing page',
      width: 1600,
      height: 800,
    },
  },
  {
    title: '3D Survival Game',
    tag: 'game · unity',
    summary:
      'A 3D survival game built in Unity with C#.',
    highlights: [
      'Custom game logic and UI',
      'Time-based objectives that ramp up the pressure the longer you survive',
    ],
    stack: ['C#', 'Unity'],
    link: { href: 'https://github.com/NaserDemiraj/3D-UnityGame', label: 'View code', kind: 'code' },
    frameLabel: 'survival.exe — level 1',
    image: {
      src: '/projects/survival-village.webp',
      alt: 'Third-person view from a rooftop over the island village, with the level, timer and item counter HUD',
      width: 1152,
      height: 740,
      position: '50% 70%',
    },
    hoverImage: {
      src: '/projects/survival-fort.webp',
      alt: 'The player overlooking the river, the forest and a walled fort from a hilltop',
      width: 1172,
      height: 738,
      position: '50% 70%',
    },
  },
];

export const sideProjects: SideProject[] = [
  {
    title: 'MAMAJ — Furniture Website',
    summary: 'The website of MAMAJ, a workshop making handmade, made-to-order furniture: the collection by room, managed from its own CMS. Built together with a friend.',
    stack: 'React · Vite · React Router',
    link: { href: 'https://mobileria-mamaj.vercel.app/', label: 'Live site', kind: 'demo' },
  },
  {
    title: 'Contact Cleaner',
    summary: 'Finds the duplicate contacts Excel misses, privately in the browser: files are never uploaded. Free, with a paid Pro edition.',
    stack: 'JavaScript · SheetJS · strict CSP',
    link: { href: 'https://naserdemiraj.github.io/contact-cleaner/', label: 'Live tool', kind: 'demo' },
  },
  {
    title: 'Shopware 6 QA Automation',
    summary: 'A manual test plan, a performance bug report and Playwright tests covering add-to-cart and a full guest checkout.',
    stack: 'Playwright · TypeScript · QA',
    link: { href: 'https://github.com/NaserDemiraj/autoTest', label: 'View code', kind: 'code' },
  },
  {
    title: 'AI Chatbot — Gemini API',
    summary: "Real-time conversational chatbot integrating Google's Gemini API, exploring async programming.",
    stack: 'Python · HTML/CSS/JS · Gemini',
    link: { href: 'https://github.com/NaserDemiraj/Chatbot', label: 'View code', kind: 'code' },
  },
  {
    title: 'Psychologist Scheduler',
    summary: 'Booking web app with login and persistent storage for managing client appointments.',
    stack: 'React · Node · Next.js · NeonDB',
  },
  {
    title: 'Online Voting System',
    summary: 'Secure voting platform with session management, user validation and database logic.',
    stack: 'PHP · phpMyAdmin · JS',
  },
  {
    title: 'IoT Drone Control',
    summary: 'Drone control with balancing algorithms and a web interface driving the flight logic.',
    stack: 'Python · MicroPython · IoT',
    link: { href: 'https://github.com/NaserDemiraj/Drone', label: 'View code', kind: 'code' },
  },
];

export type Website = {
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  stack: string[];
  url: string;
  /** A short muted clip recorded from the live site, and its first frame. */
  clip: string;
  poster: string;
  alt: string;
};

/** The part of a title before the dash, without accents, for links ("VARËSE — Clothing Store" -> "varese"). */
export const siteSlug = (title: string) =>
  title
    .split(' — ')[0]
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const websites: Website[] = [
  {
    title: 'VARËSE — Clothing Store',
    tag: 'clothing-store concept',
    summary: 'A clothing and jewellery store laid out like a real shop: the garments hang on a rail you walk along, and a piece turns to face you when you choose it.',
    highlights: [
      'Garments drawn in WebGL with a cloth shader, so they swing and ripple as you move',
      'The rail swings round to show every piece side-on; a chosen one spins to show its back',
      'A curved rail you swipe on phones, with a bag the garment flies into',
    ],
    stack: ['React', 'Three.js', 'GLSL', 'Vite'],
    url: 'https://varese.vercel.app/',
    clip: '/sites/varese.mp4',
    poster: '/sites/varese.webp',
    alt: 'VARËSE clothing-store website: garments on a diagonal rail that swings round to run straight across the wall',
  },
  {
    title: 'Velë — Residences',
    tag: 'real-estate concept',
    summary: 'A tower of apartments on the sea where you choose a floor, watch its windows light up, and fly in through the glass to walk the rooms.',
    highlights: [
      'A floor map traced from the photo, so only the floor you point at lights up, across 31 floors',
      'A camera that moves in 3D through each picture: it flies at the floor, past the balconies and in through the glass',
      'A penthouse with its own roof terrace, a drawn floor plan with every room size, and sold or reserved floors',
    ],
    stack: ['WebGL', 'GLSL', 'GSAP', 'Web Audio', 'Vite'],
    url: 'https://vele-xi.vercel.app/',
    clip: '/sites/vele.mp4',
    poster: '/sites/vele.webp',
    alt: 'Velë real-estate website: a tall tower on a pier at sunset with one floor lit and a Choose your floor panel',
  },
  {
    title: 'GIRO — Pizzeria',
    tag: 'pizzeria concept · online ordering',
    summary: 'A pizza menu you turn like a wooden wheel: pick a pizza, add sauces and toppings that drop onto a live picture of it, or build your own, then send the order on WhatsApp.',
    highlights: [
      'Nine pizzas on a wheel you drag, swipe or step through, each with its real ingredients dropping around it',
      'Build your own: every topping lands on the pizza as you pick it, with the price and the size updating live',
      'Orders and table bookings go to WhatsApp, QR codes for the tables, English and Albanian, and it works offline',
    ],
    stack: ['Vite', 'GSAP', 'PWA'],
    url: 'https://giro-tan.vercel.app/',
    clip: '/sites/giro.mp4',
    poster: '/sites/giro.webp',
    alt: 'GIRO pizzeria website: a wooden wheel of pizzas with the name, price and ingredients on the left, then a build-your-own pizza with toppings dropping on',
  },
  {
    title: 'Bini Metal — Steel Construction',
    tag: 'company website · built with a friend',
    summary: 'The website of a steel-construction workshop in Kosovo: its finished work in photo sliders, a map of where it has built, and a quote form that takes photos and sketches.',
    highlights: [
      'Work shown as photo sliders you swipe or step through, each with a full-screen viewer',
      'A map of Kosovo marking where the structures stand, and a project page for each one',
      'A quote form with the site, the size and photos, plus WhatsApp and Viber, and a CMS the workshop edits',
    ],
    stack: ['Next.js', 'Tailwind', 'Neon Postgres', 'Vercel Blob'],
    url: 'https://www.binimetal.com/',
    clip: '/sites/bini-metal.mp4',
    poster: '/sites/bini-metal.webp',
    alt: 'Bini Metal website: a hero photo of a steel structure on a truck, then project photo sliders, a map of Kosovo and a quote form',
  },
  {
    title: 'Prizma — Admin Dashboard',
    tag: 'dashboard concept · glass UI',
    summary: 'An admin panel where the same glass panes slide into a new layout on every page, and the pages actually work: ship and refund orders, answer customers, solve tickets, run campaigns.',
    highlights: [
      'Eleven pages share nine glass panes: switching pages moves them into place while numbers count up and charts draw in',
      'Hand-made charts: revenue with sale peaks, profit against loss, a dotted world map of users, retention by month',
      'Orders, chats, support tickets, campaigns, reports with CSV and integrations that work, five themes and a light mode for slow devices',
    ],
    stack: ['React', 'Vite', 'GSAP', 'SVG'],
    url: 'https://prizma-psi.vercel.app/',
    clip: '/sites/prizma.mp4',
    poster: '/sites/prizma.webp',
    alt: 'Prizma admin dashboard: dark glass panels with revenue, users, orders and profit cards, a revenue chart with Black Friday peaks, then the panels sliding into the Users, Finance and Products pages',
  },
  {
    title: 'Golden Eagle — Energy Drink',
    tag: 'brand website · 3D',
    summary: 'A 3D website for Golden Eagle, the energy drink made by Frutex in Suharekë: every can is a real 3D object you turn, open and compare.',
    highlights: [
      'All eight flavours on a lit 3D turntable, with the real can labels',
      'A page per flavour with its own share card, in more than one language',
      'Tuned for phones: light shaders, lazy 3D and scroll-driven scenes',
    ],
    stack: ['three.js', 'GSAP', 'Lenis', 'Vite'],
    url: 'https://golden-eagle-nine.vercel.app/',
    clip: '/sites/golden-eagle.mp4',
    poster: '/sites/golden-eagle.webp',
    alt: 'Golden Eagle website: cans of Original, Sugar Free, Red and Tropical spinning in turn on a lit 3D podium',
  },
  {
    title: 'Rina Couture — Evening Dresses',
    tag: 'client website · fashion',
    summary: 'The website of an evening-dress boutique where dresses are rented or bought: a lit stage parades the collection, and every dress has its own page.',
    highlights: [
      'A dress parade on a 3D stage, and a zoom that keeps full photo quality',
      'The owner edits the collection in her own CMS (Neon Postgres + Blob storage)',
      'Rent or buy on WhatsApp, with the dress number already filled in',
    ],
    stack: ['React', 'three.js / R3F', 'GSAP', 'Neon', 'Vercel Blob'],
    url: 'https://rina-couture.vercel.app/',
    clip: '/sites/rina-couture.mp4',
    poster: '/sites/rina-couture.webp',
    alt: 'Rina Couture website: the gold title over a night pool photo, then the evening dress parade under a spotlight',
  },
  {
    title: 'Bella Casa — Furniture Showroom',
    tag: 'showroom website · built with a friend',
    summary: 'A furniture showroom with its own back office: rooms in arched frames that echo the logo, the full catalogue, and a CMS the owner runs himself.',
    highlights: [
      'Rooms and products in arched frames, with calm GSAP and Lenis motion',
      'A black-and-gold CMS for rooms, products, photos and pages, plus an invoice page',
      'Floating WhatsApp on phones and a page title for every room and product',
    ],
    stack: ['React', 'Vite', 'GSAP', 'Lenis', 'Node.js', 'Neon Postgres'],
    url: 'https://bella-casa-five.vercel.app/',
    clip: '/sites/bella-casa.mp4',
    poster: '/sites/bella-casa.webp',
    alt: 'Bella Casa website: a bedroom hero, then the rooms in arched frames and the newest designs',
  },
  {
    title: 'Veranda — Restaurant',
    tag: 'restaurant website',
    summary: 'A site for a fire-kitchen terrace restaurant: steam rises off the plate in real time, and the menu swaps dishes like a waiter serving them.',
    highlights: [
      'Live WebGL steam over the plate of the day',
      'Day and night looks from the local time and weather, plus an open-now status',
      'A CMS for the menu, dishes and photos; table booking and orders on WhatsApp',
    ],
    stack: ['Vite', 'GSAP', 'WebGL', 'PWA'],
    url: 'https://veranda-jet.vercel.app/',
    clip: '/sites/veranda.mp4',
    poster: '/sites/veranda.webp',
    alt: 'Veranda restaurant website: a steak plate in the hero, then the menu changing dishes',
  },
  {
    title: 'Kokrra — Coffee Shop',
    tag: 'coffee-shop concept',
    summary: 'A coffee-shop site told as one scroll story: the latte lands, then each drink steps in over its own illustrated jungle.',
    highlights: [
      'One drink per scroll step, with the illustrations drawn in code',
      'A full menu with an order list that checks out on WhatsApp',
      'Profiled and tuned: main-thread work cut by half',
    ],
    stack: ['Vite', 'GSAP', 'Lenis', 'SVG + WebGL'],
    url: 'https://kokrra-eta.vercel.app/',
    clip: '/sites/kokrra.mp4',
    poster: '/sites/kokrra.webp',
    alt: 'Kokrra coffee-shop website: a steaming latte, then an iced Americano and a latte over orange jungle art',
  },
];
