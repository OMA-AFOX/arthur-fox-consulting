export const CALENDLY_URL = 'https://calendly.com/arthur-fox';
export const CONTACT_EMAIL = 'arthur@tokenpage.xyz';

export type WorkCategory =
  | 'AI & Agents'
  | 'Product Studio'
  | 'Fintech & Payments'
  | 'Games & VR'
  | 'Interactive Web'
  | 'Web3 & Token Launch';

export interface ProofStat {
  value: string;
  label: string;
  detail: string;
}

export interface Practice {
  num: string;
  visual: 'software' | 'ai';
  title: string;
  summary: string;
  capabilities: {
    heading: string;
    detail: string;
  }[];
}

export interface AiPracticeCard {
  num: string;
  title: string;
  tag: string;
  summary: string;
  examples: string[];
}

export interface FlagshipProject {
  id: string;
  name: string;
  category: WorkCategory;
  role: string;
  metric: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  /** CSS object-position, when the default crop cuts something off */
  imagePosition?: string;
  url?: string;
}

export interface SecondaryProject {
  name: string;
  outcome: string;
  /** A small label on the picture */
  tag?: string;
  description: string;
  image: string;
  url?: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  detail: string;
}

export interface EngagementFormat {
  num: string;
  tag: string;
  title: string;
  headline: string;
  fit: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  context: string;
  avatar: string;
  featured?: boolean;
  url?: string;
}

export interface Publication {
  name: string;
  subscribers: string;
  cadence: string;
  description: string;
  image: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/*
 * The page's wording. The rule: plain words, but every section carries a number, a name or Arthur's
 * experience as a founder and CEO. $470M+ is already in the numbers strip, the work intro and the
 * story, so don't add it anywhere else. Say what Arthur does ("I lead", "I help", "I take responsibility for"), never
 * what he "can" or "could" do, which sounds like asking for a chance. Older versions are in src/split-test, shown at
 * /homepage-split-test/, which nothing links to and search engines are told to skip.
 */

/** Headings and paragraphs. In `story`, **two stars** make bold and *one star* makes italics */
export const COPY = {
  heroTitle: 'Fractional CTO & practical internal AI transformation.',
  heroLead:
    'I’m Arthur Fox, a founder and CEO with an engineer’s background. I built Teya’s first engineering team, then co-founded TokenPage and YieldSeeker, where I’ve hired the team, found the customers and shipped the product. I help founders ship hard software and put AI to work inside their business.',
  heroNote: 'Founder to founder: you work directly with me, from the first call to launch.',
  servicesTitle: 'Two practices, one founder who still builds.',
  servicesLead:
    'I lead your engineering, build your product, or put AI to work inside your business. Either way, you work with me directly, and I take responsibility for the result.',
  aiTitle: 'What internal AI actually looks like inside a team.',
  aiLead:
    'It works inside the tools your team already uses, so there’s no new app to remember to open. My own DeFi newsletter already works this way, running itself five days a week with no human input.',
  workTitle: 'Real products shipped across AI, fintech, games and Web3.',
  workLead:
    'Over a decade of live launches: a PlayStation VR launch title, the first engineering team at Teya (now valued at $9B+), and AI agents that have moved $470M+ onchain.',
  experimentsLead: 'Games, apps, music and video I make for myself, outside client work.',
  processTitle: 'Direct, fast, and easy to work with.',
  processLead:
    'No account managers and no vague roadmaps. You deal with me, you see working software every week, and your team owns everything at the end.',
  engagementLead: 'We’ll work out which one fits on the first call.',
  testimonialsTitle: 'From founders and teams I’ve built with.',
  testimonialsLead:
    'From multi-million dollar token launches to weekend MVPs and first-of-their-kind mints, for clients and partners of TokenPage and YieldSeeker.',
  writingTitle: '~40,000 readers across two newsletters.',
  writingLead:
    'I explain technical and financial ideas in plain English. It’s the same skill I bring when a founder has a technical decision to make.',
  aboutTitle: 'A founder and CEO who still writes the code.',
  approach:
    'Most technical consultants know the code or the commercial side, but rarely both. I’ve built engineering teams from scratch and had to find the customers too, so I start with what will move your business forward.',
  story: [
    'I studied Computing at **Imperial College London** and started out at **Sony PlayStation’s London Studio**. I worked on *Wonderbook: Book of Spells*, then spent three years taking *PlayStation VR Worlds* from early prototypes to a global launch. Console games taught me to care about performance and to finish what I start.',
    'Then I moved into startups. I co-founded VReel, a 360° VR video platform, and built coinnodes.io during the 2018 crypto cycle. I joined **Teya** as employee number eight and built its first engineering team. It’s now a decacorn.',
    'In 2021 I co-founded **TokenPage**, where we’ve shipped 20+ products, and our clients’ launches have brought in $10M+. We’ve worked with teams including Creepz, Sensay and Zen Academy. Today I also run **YieldSeeker**, whose AI agents have moved over $470M across 280,000+ transactions, all on their own.',
    'Running my own companies means I’ve spent as much time with customers and day-to-day operations as I have with code. I bring both to every project.',
  ],
  faqLead: 'How I work, who you’ll work with, and how to get started.',
  closingTitle: 'Something to build, or work you’d rather hand to AI?',
  closingLead:
    'Book 30 minutes with me. We’ll talk about what you’re building, where your team is losing time, and whether I’m the right person to help.',
};

export const HERO_LEDGER: ProofStat[] = [
  {
    value: '15+ yrs',
    label: 'Shipping software',
    detail: 'Games, fintech, DeFi & AI',
  },
  {
    value: '$470M+',
    label: 'Agentic volume',
    detail: 'YieldSeeker, my own AI agent app',
  },
  {
    value: 'Employee #8',
    label: 'Teya · $9B+ valuation',
    detail: 'Built the first engineering team',
  },
  {
    value: 'Masters in CS',
    label: 'Imperial College London',
    detail: '1st Class Honours in Computer Science',
  },
];

export const PEDIGREE_ITEMS: string[] = [
  'Sony PlayStation',
  'Teya',
  'YieldSeeker',
  'TokenPage',
  'Imperial College London',
  'ETHGlobal Winner',
  'Circle Alliance',
];

export const PRACTICES: Practice[] = [
  {
    num: '01',
    visual: 'software',
    title: 'Fractional CTO & Software Delivery',
    summary:
      'For founders who need to launch something important, or get a stuck product moving again. I’ve been in that seat myself.',
    capabilities: [
      {
        heading: 'Fractional CTO & technical direction',
        detail:
          'I own your architecture, engineering priorities and hiring standards, so technical decisions serve the business.',
      },
      {
        heading: '0 → 1 products & MVPs',
        detail: 'We agree on the smallest version worth launching, then get it in front of real customers.',
      },
      {
        heading: 'High-stakes systems & Web3',
        detail:
          'Web apps and smart contracts, including launches across several chains, where a mistake is expensive.',
      },
      {
        heading: 'Unblocking engineering teams',
        detail: 'I get into the code with your engineers, find what’s slowing them down, and fix it.',
      },
    ],
  },
  {
    num: '02',
    visual: 'ai',
    title: 'Internal AI Transformation',
    summary:
      'I’ve run product, sales, marketing and operations as a CEO, so I know where teams lose hours. I build AI that takes on that work reliably, and I already run parts of my own businesses this way.',
    capabilities: [
      {
        heading: 'Finding what’s worth automating',
        detail: 'We list where the hours go, then start with the tasks that will pay back fastest.',
      },
      {
        heading: 'Custom agents & automations',
        detail:
          'AI agents connected to your CRM, documents, Slack and data, with a person approving anything that needs judgement.',
      },
      {
        heading: 'Safety from the start',
        detail:
          'My own agents handle real money around the clock. Yours get the same tight permissions, logs and testing.',
      },
      {
        heading: 'Training & handover',
        detail: 'I teach your team to run the system and add to it, so you don’t depend on me.',
      },
    ],
  },
];

export const AI_IN_PRACTICE: AiPracticeCard[] = [
  {
    num: '01',
    title: 'Sales & research',
    tag: 'SALES',
    summary:
      'Before each call, your team gets a short brief on the person and their company, without anyone having to research it.',
    examples: [
      'New leads are researched, scored and added to your CRM',
      'Follow-up emails are drafted and ready to check',
      'Competitor and market research arrives on a schedule',
    ],
  },
  {
    num: '02',
    title: 'Knowledge & reporting',
    tag: 'OPERATIONS',
    summary:
      'Your Monday report is waiting for you, with the numbers and decisions that were scattered across Slack, Notion and spreadsheets.',
    examples: [
      'Ask a question and get the answer from your own documents',
      'Leaders get a weekly summary without anyone writing it',
      'A person approves the important steps, and everything is logged',
    ],
  },
  {
    num: '03',
    title: 'Engineering speed',
    tag: 'PRODUCT & TECH',
    summary:
      'A small engineering team can ship like a much larger one, because AI takes the routine checks and first drafts.',
    examples: [
      'AI that knows your code helps write and review changes',
      'Every release is checked automatically for anything that broke',
      'Internal tools and dashboards get built in days',
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'yieldseeker',
    name: 'YieldSeeker',
    category: 'AI & Agents',
    role: 'Co-founder & CEO',
    metric: '280,000+ transactions made by AI agents',
    summary:
      'AI agents that manage people’s yield and borrowing on Base, day and night, each in a wallet only its owner controls. It began as a prize winner at ETHGlobal’s Agentic Ethereum and is now part of the Circle Alliance.',
    tags: ['AI Agents', 'DeFi', 'Coinbase TEE', 'Base'],
    image: 'projects/yieldseeker.png',
    imageAlt: 'YieldSeeker live web application',
    url: 'https://yieldseeker.xyz',
  },
  {
    id: 'tokenpage',
    name: 'TokenPage',
    category: 'Product Studio',
    role: 'Co-founder',
    metric: '20+ shipped products · $10M+ from client launches',
    summary:
      'We design and build AI and crypto products for founders and brands, from first spec to launch day. Clients include Creepz, Sensay, Zen Academy, Cameo, Frontdoor and SwapShop.',
    tags: ['Product Studio', 'AI & Web3', 'Smart Contracts', 'Full-Stack'],
    image: 'projects/tokenpage.png',
    imageAlt: 'TokenPage product and engineering studio',
    url: 'https://tokenpage.xyz',
  },
  {
    id: 'teya',
    name: 'Teya',
    category: 'Fintech & Payments',
    role: 'Employee #8 · Engineering Leader',
    metric: 'Decacorn · Multi-billion dollar valuation',
    summary:
      'I joined the European payments company (then called SaltPay) as its eighth employee, built its first engineering team, and led the technical hiring as it expanded into new countries.',
    tags: ['Fintech', 'Payments & POS', '0 → 1 Team', 'Scale'],
    image: 'projects/teya.png',
    imageAlt: 'Teya logo and point-of-sale card terminal',
    url: 'https://www.teya.com',
  },
  {
    id: 'psvr-worlds',
    name: 'Sony PlayStation · VR Worlds',
    category: 'Games & VR',
    role: 'Software Engineer · Sony London Studio',
    metric: 'PS VR launch title · 4 shipped games',
    summary:
      'I worked on PlayStation VR Worlds from early concept to global launch, across The Deep, Street Luge, The London Heist and Scavengers Odyssey. Before that, I worked on Wonderbook: Book of Spells.',
    tags: ['C++', 'PlayStation VR', 'Real-Time Systems', 'Sony'],
    image: 'projects/psvr.png',
    imageAlt: 'Sony PlayStation VR Worlds official game artwork',
    url: 'https://www.playstation.com/en-gb/games/playstation-vr-worlds/',
  },
  {
    id: 'everything-timeline',
    name: 'The Everything Timeline',
    category: 'Interactive Web',
    role: 'Creator & Builder',
    metric: '50+ country packs · 125+ daily builds',
    summary:
      'Explore history from the Big Bang to the age of AI, on a timeline and a 3D globe. AI researches and builds the updates every day. I approve them before anything goes live.',
    tags: ['Vite', '3D Globe', 'Canvas', 'AI-Assisted Dev'],
    image: 'projects/everything-timeline-1700.jpg',
    imageAlt: 'The Everything Timeline’s 3D globe showing the empires of 1700, from the Ottomans to the Safavids',
    url: 'https://theeverythingtimeline.com',
  },
  {
    id: 'sensay',
    name: 'Sensay ($SNSY)',
    category: 'Web3 & Token Launch',
    role: 'Lead Delivery via TokenPage',
    metric: '$3M+ raised · 3 chains',
    summary:
      'We worked with Sensay from before the token existed to launch day, then took it from Ethereum to Base and Arbitrum. You only get one go at a launch like this, and it raised over $3M.',
    tags: ['Cross-Chain', 'LayerZero', 'Token Launch', 'Smart Contracts'],
    image: 'projects/sensay.jpg',
    imageAlt: 'Sensay cross-chain token launch',
    imagePosition: 'left top',
    url: 'https://snsy.ai',
  },
];

export const LEDGER_PROJECTS: SecondaryProject[] = [
  {
    name: 'Zen Swap',
    outcome: 'Shipped in weeks · Zen Academy',
    description: 'Bespoke onchain swap platform for the Zen Academy community, built with Zeneca.',
    image: 'projects/zenswap.jpg',
    url: 'https://swap.zenacademy.com/',
  },
  {
    name: 'SwapShop',
    outcome: 'MVP in a weekend · full launch in weeks',
    description: 'Peer-to-peer NFT trading app built from concept to launch, now rolled into Wolf Game.',
    image: 'projects/swapshop.jpg',
    url: 'https://wolf.game/',
  },
  {
    name: 'Sprite Club',
    outcome: '$1.5M+ ETH raised',
    description: 'Interactive choose-your-own-adventure onchain minting experience.',
    image: 'projects/sprite-club.jpg',
    url: 'https://opensea.io/collection/spriteclub',
  },
  {
    name: 'Cold Blooded Creepz',
    outcome: '5 high-traffic launches',
    description: 'Multi-drop smart contracts and web apps for a major Web3 gaming brand.',
    image: 'projects/creepz-site.jpg',
    url: 'https://creepz.co/',
  },
  {
    name: 'Rude Boys',
    outcome: 'Multi-drop delivery',
    description: 'Custom mint site, collector experience, and smart-contract releases.',
    image: 'projects/rudeboys.jpg',
    url: 'https://rudeboys.io/',
  },
  {
    name: 'Mint Media',
    outcome: 'End-to-end Web3 build',
    description: 'Custom web application and token infrastructure for a digital media studio.',
    image: 'projects/mintmedia.jpg',
    url: 'https://opensea.io/collection/mint-media-pass',
  },
  {
    name: 'Cameo Pass',
    outcome: 'Smart-contract audit review',
    description: 'Independent security review and second pair of eyes for Cameo’s Web3 team.',
    image: 'projects/cameo.jpg',
    url: 'https://www.cameo.com',
  },
  {
    name: 'Frontdoor',
    outcome: '$1M-backed MVP launch',
    description: 'Zero-to-one product build to get a newly funded startup to market quickly.',
    image: 'projects/frontdoor-site.jpg',
    url: 'https://frontdoor.xyz',
  },
  {
    name: 'Fishy Fam',
    outcome: 'Full-stack Web3 launch',
    description: 'Custom smart contracts and community web app for an NFT collection.',
    image: 'projects/fishyfam.jpg',
    url: 'https://opensea.io/collection/fishyfam',
  },
  {
    name: 'Elixir',
    outcome: 'Product design & development',
    description: 'Took a startup’s idea to a fully designed product, with hands-on development along the way.',
    image: 'projects/elixir-app.jpg',
    url: 'https://tokenpage.xyz',
  },
  {
    name: 'MillionDollarTokenPage',
    outcome: 'Origin of TokenPage (2021)',
    description: 'Viral onchain pixel-grid experiment that grew into the TokenPage studio.',
    image: 'projects/mdtp.png',
    url: 'https://milliondollartokenpage.com',
  },
  {
    name: 'PFP Kit',
    outcome: 'NFT community tooling',
    description: 'Web tool letting collectors customise and download token-gated profile art.',
    image: 'projects/pfpkit.jpg',
    url: 'https://pfpkit.xyz',
  },
  {
    name: 'Community Hub',
    outcome: 'TokenPage in-house product',
    description: 'Branded, customisable hubs for NFT communities, with galleries, member tools, and rankings.',
    image: 'projects/community-hub.png',
    url: 'https://www.tokenpage.xyz/hub',
  },
  {
    name: '30 Days of NFT Tech',
    outcome: 'Zen Academy collaboration',
    description: 'Free 30-day email course I wrote on smart contracts, blockchains, and consensus.',
    image: 'projects/nft-tech-30.jpg',
    url: 'https://courses.tokenpage.xyz/30daysofnfttech',
  },
  {
    name: 'VReel',
    outcome: 'Co-founder & CTO (2016–2019)',
    description: '360° virtual-reality video platform built from prototype to live product.',
    image: 'projects/vreel.png',
    url: 'https://www.meta.com/en-gb/experiences/vreel/1313032878744430/',
  },
  {
    name: 'Wonderbook: Book of Spells',
    outcome: 'Sony London Studio · 2012',
    description: 'Augmented-reality storybook game for PlayStation 3, the launch title for Sony’s Wonderbook.',
    image: 'projects/wonderbook.jpg',
    url: 'https://blog.playstation.com/archive/2012/09/06/the-making-of-wonderbook-book-of-spells',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'First call',
    detail: 'In 30 minutes we work out the goal, the limits and what’s getting in the way.',
  },
  {
    num: '02',
    title: 'Plan',
    detail: 'You get a written plan: the milestones, the main technical choices, and what we’ll leave out.',
  },
  {
    num: '03',
    title: 'Build',
    detail: 'You see working software every week, and tell me what to change while it’s still easy to change.',
  },
  {
    num: '04',
    title: 'Handover',
    detail: 'Your team gets the code, clear documentation and a walkthrough, and can carry on without me.',
  },
];

export const ENGAGEMENT_FORMATS: EngagementFormat[] = [
  {
    num: '01',
    tag: 'Project build',
    title: 'Hands-on Build Sprint',
    headline: 'A 0 → 1 product or internal AI system, live in weeks, not quarters.',
    fit: 'Focused delivery',
    description: 'I scope it, build it and get it into production, and your team owns it from day one.',
    highlights: [
      'New products, MVPs and high-stakes launches',
      'AI agents and automations that run inside your business',
      'Working software in front of you every week',
      'Launch support, documentation and full handover',
    ],
    ctaLabel: 'Discuss a build sprint',
  },
  {
    num: '02',
    tag: 'Ongoing partner',
    title: 'Fractional CTO & Ongoing Partner',
    headline: 'A technical leader who’s been a founder, inside your team.',
    fit: 'Typically 1–2 days / week',
    description: 'I own the architecture, unblock your engineers, help you hire, and roll out AI across the business.',
    highlights: [
      'A direct partner on product, hiring and founder decisions',
      'Hands-on architecture and code reviews',
      'New AI systems added and improved as you grow',
      'More or less of my time as your plans change',
    ],
    ctaLabel: 'Explore an ongoing partnership',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Arthur was meticulous in his planning making sure there was no margin for error and in the end we raised over $3m from the token sale. I’d highly recommend him and his team to anyone else looking to release their own token.',
    author: 'Dan Thomson',
    role: 'Founder, Sensay',
    context: 'TokenPage · $SNSY Launch',
    avatar: 'clients/av-dan-thomson.jpg',
    featured: true,
    url: 'https://twitter.com/vagrantcrypto',
  },
  {
    quote:
      'The Token Page team designed and developed the app in a matter of weeks creating something that both I and the community were really impressed with. I would highly recommend Arthur and his team to other entrepreneurs in the space.',
    author: 'Zeneca',
    role: 'Founder, Zen Academy',
    context: 'TokenPage · Zen Swap',
    avatar: 'clients/av-zeneca.jpg',
    featured: true,
    url: 'https://twitter.com/Zeneca',
  },
  {
    quote:
      "YieldSeeker has already made it super easy for me to earn great yields on autopilot, and having worked with A Fox and Krishan before, I'm confident that it'll just keep getting better and better.",
    author: 'Seedphrase',
    role: 'Collector & Founder',
    context: 'YieldSeeker · SwapShop',
    avatar: 'clients/av-seedphrase.jpg',
    url: 'https://yieldseeker.xyz',
  },
  {
    quote:
      "I'm using YieldSeeker and it's already been great! I trust A Fox is building something safe and for the long term, that will help me generate yield in the best way possible.",
    author: 'Condz',
    role: 'Marketer & Founder',
    context: 'YieldSeeker',
    avatar: 'clients/av-condz.jpg',
    url: 'https://yieldseeker.xyz',
  },
  {
    quote:
      'We worked with the Token Page team to create the token-gating for our community. We had the whole thing deployed in a couple of weeks. We would happily work with them again!',
    author: 'Wilson (@mintcalwilson)',
    role: 'Founder, Mint Media',
    context: 'TokenPage · Token-Gating',
    avatar: 'clients/av-mintmedia-wilson.jpg',
    url: 'https://twitter.com/mintcalwilson',
  },
  {
    quote:
      "We'd raised $1m and needed an MVP to bring to market quick. They had a great understanding of the product and a high bar for delivery.",
    author: 'Ash',
    role: 'Founder, Frontdoor',
    context: 'TokenPage · MVP Build',
    avatar: 'clients/av-ashfrontdoor.jpg',
    url: 'https://twitter.com/ashprabaker',
  },
  {
    quote:
      "The team at Token Page were essential in helping us build a minting experience that had never been seen before… They've always been a huge help toward Sprite Club, and they will always be the first team we approach when exploring future developments of the project.",
    author: 'Don (@NonFungibleDon)',
    role: 'Founder, Sprite Club',
    context: 'TokenPage · $1.5M+ Mint',
    avatar: 'clients/av-spriteclub-don.jpg',
    url: 'https://twitter.com/NonFungibleDon',
  },
  {
    quote:
      'The team got together an MVP in a weekend so we could start iterating on it. We worked on it together and got SwapShop from just an idea to high-quality launchable product within a few weeks.',
    author: 'GoldenPalm',
    role: 'SwapShop by Seedphrase',
    context: 'TokenPage · Weekend MVP',
    avatar: 'clients/av-goldenpalm.jpg',
    url: 'https://twitter.com/GoldenPalm__',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    name: 'A Fox in Web3',
    subscribers: '~20,000 subscribers',
    cadence: 'Essays',
    description:
      'Plain-English essays on Web3, startups and new technology, read by founders, engineers and investors.',
    image: 'projects/substack-web3.png',
    url: 'https://afoxinweb3.tokenpage.xyz',
  },
  {
    name: 'A Fox\'s DeFi Daily',
    subscribers: '~20,000 subscribers',
    cadence: 'Five days a week',
    description:
      'A short round-up of DeFi markets and stablecoin yields. It runs itself: AI researches and writes it with no human input.',
    image: 'projects/substack-defi.png',
    url: 'https://afoxsdefidaily.substack.com',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will I work with you, or be handed to someone junior?',
    answer:
      'You work with me from the first call to the last. On bigger builds I may bring in my co-founder or senior people I trust from TokenPage. I’ll always tell you first, and I stay responsible for the result.',
  },
  {
    question: 'What does “internal AI transformation” mean in practice?',
    answer:
      'We look at where your team loses the most hours, in sales, research, operations, reporting or engineering. I build agents for those jobs inside the tools you already use, and train your team to run them. Some can run alone, like my DeFi newsletter. Others should wait for a person: The Everything Timeline updates itself, but I approve every change before it goes live.',
  },
  {
    question: 'Do you only work with crypto companies?',
    answer:
      'No. I’ve worked in games at Sony PlayStation, payments at Teya, consumer software and AI, as well as Web3. I’m happy in any industry where good software or AI would make a clear difference.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'Yes, most of my work is alongside a team. I join your engineers as a fractional CTO, build a first version with a non-technical founder, or help department leads bring in AI without disrupting their week.',
  },
  {
    question: 'How is the work scoped and priced?',
    answer:
      'We start with a call. After that it’s either a build sprint or an ongoing fractional CTO role, usually one or two days a week. We agree what you’ll get, by when, before I write any code.',
  },
  {
    question: 'How soon can we start?',
    answer:
      'I take on a few projects at a time alongside YieldSeeker. Book a 30-minute call, or email arthur@tokenpage.xyz with a few lines about what you’re building. I’ll tell you straight away whether it’s a good fit and when we’d start.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'X / Twitter', handle: '@afoxinweb3', url: 'https://x.com/afoxinweb3' },
  { label: 'LinkedIn', handle: '/in/arthur-fox', url: 'https://www.linkedin.com/in/arthur-fox/' },
  { label: 'A Fox in Web3', handle: '~20k subscribers', url: 'https://afoxinweb3.tokenpage.xyz' },
  { label: "A Fox's DeFi Daily", handle: '~20k subscribers', url: 'https://afoxsdefidaily.substack.com' },
];
