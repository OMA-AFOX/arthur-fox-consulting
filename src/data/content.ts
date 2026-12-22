export const CALENDLY_URL = 'https://calendly.com/arthur-fox';
export const CONTACT_EMAIL = 'arthur@yieldseeker.xyz';

export type WorkCategory = 'All' | 'AI & Agents' | 'Software & Web3' | 'Ventures';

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
  category: Exclude<WorkCategory, 'All'>;
  /** Other filters this project also belongs under */
  alsoIn?: Exclude<WorkCategory, 'All'>[];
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
  category: Exclude<WorkCategory, 'All'>;
  outcome: string;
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
      'Hands-on technical leadership and full-stack engineering for founders who need critical products built properly, from early launches to unblocking stalled roadmaps.',
    capabilities: [
      {
        heading: 'Fractional CTO & technical direction',
        detail:
          'Owning architecture, hiring standards, vendor calls, and engineering priorities alongside founders so technical decisions match commercial goals.',
      },
      {
        heading: '0 → 1 product builds & MVPs',
        detail:
          'Scoping carefully, cutting unnecessary complexity, and shipping working production software in weeks rather than quarters.',
      },
      {
        heading: 'High-stakes systems & Web3',
        detail:
          'Full-stack web apps, smart contracts, cross-chain launches, and security-first execution paths where mistakes are expensive.',
      },
      {
        heading: 'Unblocking engineering teams',
        detail:
          'Stepping directly into existing codebases, auditing bottlenecks, and raising delivery speed alongside your in-house developers.',
      },
    ],
  },
  {
    num: '02',
    visual: 'ai',
    title: 'Internal AI Transformation',
    summary:
      'Because I have run product, sales, marketing, and operations as a startup CEO myself, I know first-hand where teams lose hours and build practical AI workflows that fit how they actually work.',
    capabilities: [
      {
        heading: 'Workflow audits rooted in real ops',
        detail:
          'Finding where sales, research, marketing, and ops teams burn time on manual work, then prioritising the automations with the clearest payback.',
      },
      {
        heading: 'Custom internal agents & automations',
        detail:
          'Reliable agents connected to your CRM, docs, Slack, and data, with clear human approval steps wherever judgement matters.',
      },
      {
        heading: 'Production guardrails & safety',
        detail:
          'Drawing on lessons from running autonomous financial agents 24/7: scoped permissions, audit logs, evals, and predictable failure modes.',
      },
      {
        heading: 'Team enablement & handover',
        detail:
          'Hands-on workshops, internal playbooks, and AI-assisted development practices so your team owns and extends everything after handover.',
      },
    ],
  },
];

export const AI_IN_PRACTICE: AiPracticeCard[] = [
  {
    num: '01',
    title: 'Sales & Research Ops',
    tag: 'COMMERCIAL WORKFLOWS',
    summary:
      'Cut hours of manual prep before every call and campaign. Agents research accounts, enrich your CRM, and surface the right context before your team opens their laptop.',
    examples: [
      'Automated prospect & account briefs before sales calls',
      'CRM enrichment, lead scoring, and clean follow-up drafts',
      'Competitor, market, and customer research compiled on a schedule',
    ],
  },
  {
    num: '02',
    title: 'Internal Knowledge & Reporting',
    tag: 'OPS & LEADERSHIP',
    summary:
      'Stop hunting through Slack threads, spreadsheets, and scattered Notion pages. Connect your internal tools so answers and weekly updates arrive automatically.',
    examples: [
      'Internal agents wired into Notion, Slack, email, and core metrics',
      'Automated weekly leadership digests and KPI summaries',
      'Structured approval checkpoints and full audit logs built in',
    ],
  },
  {
    num: '03',
    title: 'Engineering Velocity',
    tag: 'PRODUCT & TECH',
    summary:
      'Equip a small engineering team to ship like a much larger one, using modern AI-assisted coding workflows, automated QA, and bespoke internal tools.',
    examples: [
      'Repo-aware AI coding standards, review checks, and test generation',
      'Automated Playwright visual & regression checks on every release',
      'Fast internal dashboards and ops tools built in days, not sprints',
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'yieldseeker',
    name: 'YieldSeeker',
    category: 'AI & Agents',
    alsoIn: ['Ventures'],
    role: 'Co-founder & CEO',
    metric: '$470M+ agent-led volume · 280k+ txs',
    summary:
      'Autonomous AI agents managing onchain yield and borrowing on Base inside isolated, non-custodial smart wallets. Started as an ETHGlobal Agentic Ethereum prize winner (Coinbase Developer Platform AgentKit) and accepted into the Circle Alliance.',
    tags: ['AI Agents', 'DeFi', 'Coinbase TEE', 'Base'],
    image: 'projects/yieldseeker.png',
    imageAlt: 'YieldSeeker live web application',
    url: 'https://yieldseeker.xyz',
  },
  {
    id: 'tokenpage',
    name: 'TokenPage',
    category: 'Ventures',
    alsoIn: ['AI & Agents', 'Software & Web3'],
    role: 'Co-founder',
    metric: '20+ shipped products · Studio behind YieldSeeker',
    summary:
      'Senior product and engineering studio building AI and crypto software for founders, brands, and institutions. Partnered with teams including Sensay, Zen Academy, Cameo, Frontdoor, and SwapShop from spec through launch day.',
    tags: ['Product Studio', 'AI & Web3', 'Smart Contracts', 'Full-Stack'],
    image: 'projects/tokenpage.png',
    imageAlt: 'TokenPage product and engineering studio',
    url: 'https://tokenpage.xyz',
  },
  {
    id: 'teya',
    name: 'Teya',
    category: 'Software & Web3',
    role: 'Employee #8 · Engineering Leader',
    metric: 'Decacorn · Multi-billion dollar valuation',
    summary:
      'Joined at the ground floor of the European payments and point-of-sale fintech (formerly SaltPay) and built the company’s first engineering team across core product delivery and technical hiring during rapid international growth.',
    tags: ['Fintech', 'Payments & POS', '0 → 1 Team', 'Scale'],
    image: 'projects/teya.png',
    imageAlt: 'Teya logo and point-of-sale card terminal',
    url: 'https://www.teya.com',
  },
  {
    id: 'psvr-worlds',
    name: 'Sony PlayStation · VR Worlds',
    category: 'Software & Web3',
    role: 'Software Engineer · Sony London Studio',
    metric: 'PS VR launch title · 4 shipped games',
    summary:
      'Engineered PlayStation VR Worlds from early concept through global launch, contributing across The Deep, Street Luge, The London Heist, and Scavengers Odyssey, following earlier work on Wonderbook: Book of Spells.',
    tags: ['C++', 'PlayStation VR', 'Real-Time Systems', 'Sony'],
    image: 'projects/psvr.png',
    imageAlt: 'Sony PlayStation VR Worlds official game artwork',
    url: 'https://www.playstation.com/en-gb/games/playstation-vr-worlds/',
  },
  {
    id: 'everything-timeline',
    name: 'The Everything Timeline',
    category: 'Ventures',
    alsoIn: ['AI & Agents'],
    role: 'Creator & Builder',
    metric: '50+ country packs · 114+ daily builds',
    summary:
      'Interactive visual history explorer spanning the Big Bang to the age of AI. Built with Vite, a custom high-performance HTML5 canvas timeline, an interactive 3D historical globe, and an AI-assisted daily build loop.',
    tags: ['Vite', '3D Globe', 'Canvas', 'AI-Assisted Dev'],
    image: 'projects/everything-timeline-globe.png',
    imageAlt: 'The Everything Timeline 3D historical globe view',
    url: 'https://theeverythingtimeline.com',
  },
  {
    id: 'sensay',
    name: 'Sensay ($SNSY)',
    category: 'Software & Web3',
    role: 'Lead Delivery via TokenPage',
    metric: '$3M+ raised · 3 chains',
    summary:
      'Partnered from pre-conception through launch to design, build, and deploy Sensay’s ecosystem token and extend it cross-chain across Ethereum, Base, and Arbitrum via LayerZero, with zero margin for error on launch day.',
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
    category: 'Software & Web3',
    outcome: 'Shipped in weeks · Zen Academy',
    description: 'Bespoke onchain swap platform for the Zen Academy community, built with Zeneca.',
    image: 'projects/zenswap.jpg',
    url: 'https://swap.zenacademy.com/',
  },
  {
    name: 'SwapShop',
    category: 'Software & Web3',
    outcome: 'MVP in a weekend · full launch in weeks',
    description: 'Peer-to-peer NFT trading app built from concept to launch, now rolled into Wolf Game.',
    image: 'projects/swapshop.jpg',
    url: 'https://wolf.game/',
  },
  {
    name: 'Sprite Club',
    category: 'Software & Web3',
    outcome: '$1.5M+ ETH raised',
    description: 'Interactive choose-your-own-adventure onchain minting experience.',
    image: 'projects/sprite-club.jpg',
    url: 'https://opensea.io/collection/spriteclub',
  },
  {
    name: 'Cold Blooded Creepz',
    category: 'Software & Web3',
    outcome: '5 high-traffic launches',
    description: 'Multi-drop smart contracts and web apps for a major Web3 gaming brand.',
    image: 'projects/creepz-site.jpg',
    url: 'https://creepz.co/',
  },
  {
    name: 'Rude Boys',
    category: 'Software & Web3',
    outcome: 'Multi-drop delivery',
    description: 'Custom mint site, collector experience, and smart-contract releases.',
    image: 'projects/rudeboys.jpg',
    url: 'https://rudeboys.io/',
  },
  {
    name: 'Mint Media',
    category: 'Software & Web3',
    outcome: 'End-to-end Web3 build',
    description: 'Custom web application and token infrastructure for a digital media studio.',
    image: 'projects/mintmedia.jpg',
    url: 'https://opensea.io/collection/mint-media-pass',
  },
  {
    name: 'Cameo Pass',
    category: 'Software & Web3',
    outcome: 'Smart-contract audit review',
    description: 'Independent security review and second pair of eyes for Cameo’s Web3 team.',
    image: 'projects/cameo.jpg',
    url: 'https://www.cameo.com',
  },
  {
    name: 'Frontdoor',
    category: 'Software & Web3',
    outcome: '$1M-backed MVP launch',
    description: 'Zero-to-one product build to get a newly funded startup to market quickly.',
    image: 'projects/frontdoor-site.jpg',
    url: 'https://frontdoor.xyz',
  },
  {
    name: 'Fishy Fam',
    category: 'Software & Web3',
    outcome: 'Full-stack Web3 launch',
    description: 'Custom smart contracts and community web app for an NFT collection.',
    image: 'projects/fishyfam.jpg',
    url: 'https://opensea.io/collection/fishyfam',
  },
  {
    name: 'Elixir',
    category: 'Software & Web3',
    outcome: 'Product design & development',
    description: 'Took a startup’s idea to a fully designed product, with hands-on development along the way.',
    image: 'projects/elixir-app.jpg',
    url: 'https://tokenpage.xyz',
  },
  {
    name: 'MillionDollarTokenPage',
    category: 'Ventures',
    outcome: 'Origin of TokenPage (2021)',
    description: 'Viral onchain pixel-grid experiment that grew into the TokenPage studio.',
    image: 'projects/mdtp.png',
    url: 'https://milliondollartokenpage.com',
  },
  {
    name: 'PFP Kit',
    category: 'Software & Web3',
    outcome: 'NFT community tooling',
    description: 'Web tool letting collectors customise and download token-gated profile art.',
    image: 'projects/pfpkit.jpg',
    url: 'https://pfpkit.xyz',
  },
  {
    name: 'Community Hub',
    category: 'Software & Web3',
    outcome: 'TokenPage in-house product',
    description: 'Branded, customisable hubs for NFT communities, with galleries, member tools, and rankings.',
    image: 'projects/community-hub.png',
    url: 'https://www.tokenpage.xyz/hub',
  },
  {
    name: '30 Days of NFT Tech',
    category: 'Software & Web3',
    outcome: 'Zen Academy collaboration',
    description: 'Free 30-day email course I wrote on smart contracts, blockchains, and consensus.',
    image: 'projects/nft-tech-30.jpg',
    url: 'https://courses.tokenpage.xyz/30daysofnfttech',
  },
  {
    name: 'VReel',
    category: 'Ventures',
    outcome: 'Co-founder & CTO (2016–2019)',
    description: '360° virtual-reality video platform built from prototype to live product.',
    image: 'projects/vreel.png',
    url: 'https://www.meta.com/en-gb/experiences/vreel/1313032878744430/',
  },
  {
    name: 'Wonderbook: Book of Spells',
    category: 'Software & Web3',
    outcome: 'Sony London Studio · 2012',
    description: 'Augmented-reality storybook game for PlayStation 3, the launch title for Sony’s Wonderbook.',
    image: 'projects/wonderbook.jpg',
    url: 'https://blog.playstation.com/archive/2012/09/06/the-making-of-wonderbook-book-of-spells',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    detail:
      'A direct 30-minute call to understand the business goal, technical reality, and where time or delivery is getting stuck.',
  },
  {
    num: '02',
    title: 'Scope & Architecture',
    detail:
      'A clear written plan covering milestones, system design, trade-offs, and what we will deliberately leave out.',
  },
  {
    num: '03',
    title: 'Build & Ship',
    detail:
      'Short iterations with real working software in front of you every week, instead of black-box months or endless slide decks.',
  },
  {
    num: '04',
    title: 'Handover & Ownership',
    detail:
      'Clean repositories, plain documentation, and team walkthroughs so your people own and run everything independently.',
  },
];

export const ENGAGEMENT_FORMATS: EngagementFormat[] = [
  {
    num: '01',
    tag: 'Project build',
    title: 'Hands-on Build Sprint',
    headline: 'A defined product or internal AI system, from idea to live.',
    fit: 'Focused delivery',
    description:
      'We scope it tightly, build it properly, and get it running in production with clean handover so your team owns it from day one.',
    highlights: [
      '0 → 1 product builds, MVPs, or high-stakes launches',
      'End-to-end internal AI agents and automated team workflows',
      'Weekly working builds, clear milestones, and launch support',
      'Full documentation and handover to your team',
    ],
    ctaLabel: 'Discuss a build sprint',
  },
  {
    num: '02',
    tag: 'Ongoing partner',
    title: 'Fractional CTO & Ongoing Partner',
    headline: 'Embedded technical and AI leadership alongside your team.',
    fit: 'Typically 1–2 days / week',
    description:
      'I join your leadership rhythm to own architecture, unblock engineers, and steadily roll out internal AI workflows across the business.',
    highlights: [
      'Direct technical partner in founder, product, and hiring decisions',
      'Hands-on architecture, code review, and unblocking delivery',
      'Continuous rollout and tuning of internal AI systems as you grow',
      'Flexible cadence that scales with your roadmap',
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
      "I love YieldSeeker and I'm excited for the future of it – A Fox is one of the smartest and hardest working people I've met in crypto",
    author: 'Zeneca',
    role: 'Founder, Zen Academy',
    context: 'YieldSeeker · Zen Swap',
    avatar: 'clients/av-zeneca.jpg',
    featured: true,
    url: 'https://yieldseeker.xyz',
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
    cadence: 'Long-form essays & deep dives',
    description:
      'Plain-English writing on Web3 products, startup building, and emerging technology, read by founders, engineers, and investors across the space.',
    image: 'projects/substack-web3.png',
    url: 'https://afoxinweb3.tokenpage.xyz',
  },
  {
    name: "A Fox's DeFi Daily",
    subscribers: '~20,000 subscribers',
    cadence: 'Daily market & yield briefing',
    description:
      'A concise daily rundown of DeFi markets, protocols, and stablecoin yields, powered in part by the same AI-assisted research workflows I build for teams.',
    image: 'projects/substack-defi.png',
    url: 'https://afoxsdefidaily.substack.com',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I work with you directly, or get handed off to junior contractors?',
    answer:
      'You work directly with me from the first call through delivery. On larger full-stack or smart-contract builds where extra engineering bandwidth makes sense, I can also bring in my co-founder and trusted senior collaborators through TokenPage, always transparently and with me accountable for the outcome.',
  },
  {
    question: 'What does “internal AI transformation” look like in practice?',
    answer:
      'Usually we start by looking at where your team loses the most hours across sales, research, operations, reporting, or engineering. From there I build and wire up practical agents and automations inside the tools you already use (CRM, Notion, Slack, email, codebases), add clear approval steps and safety checks, and train your team to run and extend them.',
  },
  {
    question: 'Do you only work with crypto or Web3 companies?',
    answer:
      'No. My background spans Sony PlayStation, payments fintech at Teya, consumer software, and AI systems alongside Web3. I work with founders and teams in any sector where solid engineering and practical internal AI make a measurable difference.',
  },
  {
    question: 'Can you work alongside our existing engineering or ops team?',
    answer:
      'Yes, most engagements are collaborative. I am comfortable embedding with an in-house team as a Fractional CTO, partnering with a non-technical founder to build a v1, or working with department leads to roll out internal AI workflows without disrupting day-to-day operations.',
  },
  {
    question: 'How are engagements scoped and priced?',
    answer:
      'Every engagement is scoped after an initial discovery call, either as a focused Hands-on Build Sprint or a Fractional CTO & Ongoing Partner arrangement (typically 1–2 days per week). We agree clear deliverables and timelines upfront before writing a line of code.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'I take on a small number of engagements at a time alongside running YieldSeeker. Book a 30-minute discovery call via Calendly or email arthur@yieldseeker.xyz with a few lines on what you are building, and I will tell you straight away whether I can help and when I can start.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'X / Twitter', handle: '@afoxinweb3', url: 'https://x.com/afoxinweb3' },
  { label: 'LinkedIn', handle: '/in/arthur-fox', url: 'https://www.linkedin.com/in/arthur-fox/' },
  { label: 'A Fox in Web3', handle: '~20k subscribers', url: 'https://afoxinweb3.tokenpage.xyz' },
  { label: "A Fox's DeFi Daily", handle: '~20k subscribers', url: 'https://afoxsdefidaily.substack.com' },
];
