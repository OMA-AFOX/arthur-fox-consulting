export type WorkCategory = 'All' | 'AI & Agents' | 'Software & Web3' | 'Ventures';

export interface ProofStat {
  value: string;
  label: string;
  detail: string;
}

export interface Practice {
  num: string;
  eyebrow: string;
  title: string;
  summary: string;
  capabilities: {
    heading: string;
    detail: string;
  }[];
}

export interface FlagshipProject {
  id: string;
  name: string;
  role: string;
  category: Exclude<WorkCategory, 'All'>;
  metric: string;
  summary: string;
  tags: string[];
  url?: string;
}

export interface LedgerProject {
  name: string;
  category: Exclude<WorkCategory, 'All'>;
  outcome: string;
  context: string;
  url?: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  detail: string;
}

export interface EngagementFormat {
  code: string;
  title: string;
  fit: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  context: string;
  featured?: boolean;
  url?: string;
}

export interface CareerEntry {
  period: string;
  role: string;
  org: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CALENDLY_URL = 'https://calendly.com/arthur-fox';
export const CONTACT_EMAIL = 'arthur@yieldseeker.xyz';

export const SOCIAL_LINKS = [
  { label: 'X / Twitter', handle: '@afoxinweb3', url: 'https://x.com/afoxinweb3' },
  { label: 'LinkedIn', handle: 'in/arthur-fox', url: 'https://www.linkedin.com/in/arthur-fox/' },
  { label: 'GitHub', handle: 'arthur-fox', url: 'https://github.com/arthur-fox' },
  { label: 'Substack', handle: 'A Fox in Web3', url: 'https://afoxinweb3.tokenpage.xyz' },
] as const;

export const HERO_LEDGER: ProofStat[] = [
  {
    value: '13+ yrs',
    label: 'Production software',
    detail: 'Games, payments, DeFi & AI',
  },
  {
    value: '$470M+',
    label: 'Agentic volume',
    detail: '280k+ autonomous txs at YieldSeeker',
  },
  {
    value: 'Employee #8',
    label: 'Teya (5 → 500+)',
    detail: 'Built the first engineering team',
  },
  {
    value: 'MEng CS',
    label: '1st Class Honours',
    detail: 'Imperial College London',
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
  'Nethermind Audited',
];

export const PRACTICES: Practice[] = [
  {
    num: '01',
    eyebrow: 'PRACTICE 01 · ENGINEERING',
    title: 'Software Development Consulting',
    summary:
      'Hands-on product engineering and technical leadership for founders and teams who need to move from idea to production without accumulating fragile shortcuts.',
    capabilities: [
      {
        heading: '0→1 product builds & MVPs',
        detail:
          'Scoping, questioning assumptions, designing clean architecture, and shipping working software in days or weeks rather than quarters.',
      },
      {
        heading: 'High-stakes systems & Web3',
        detail:
          'Full-stack web apps, smart contracts, cross-chain launches, and security-first execution paths where mistakes are expensive.',
      },
      {
        heading: 'Architecture & technical diligence',
        detail:
          'Independent review of existing codebases, contract audits, vendor evaluations, and pragmatic roadmaps to pay down bottlenecks.',
      },
      {
        heading: 'Unblocking engineering teams',
        detail:
          'Embedding directly with founders or in-house developers to ship stalled milestones and raise delivery velocity.',
      },
    ],
  },
  {
    num: '02',
    eyebrow: 'PRACTICE 02 · AI OPERATIONS',
    title: 'Internal AI Transformation',
    summary:
      'Turning scattered AI experiments into reliable, team-owned internal systems — built around real operational bottlenecks rather than slide decks.',
    capabilities: [
      {
        heading: 'Practical AI workflow audits',
        detail:
          'Mapping where your team actually loses hours across ops, sales, research, and reporting, then ranking high-ROI automations.',
      },
      {
        heading: 'Custom internal agents & automations',
        detail:
          'Production agents wired into your real tools, CRMs, docs, and data pipelines — with human-in-the-loop checkpoints where judgement matters.',
      },
      {
        heading: 'Agent architecture & guardrails',
        detail:
          'Drawing on lessons from running autonomous financial agents 24/7: constrained permissions, audit trails, evals, and safe failure modes.',
      },
      {
        heading: 'Executive & engineering enablement',
        detail:
          'Hands-on workshops, internal playbooks, and modern AI-assisted development practices so your team owns the leverage after handover.',
      },
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'yieldseeker',
    name: 'YieldSeeker',
    role: 'Co-founder & CEO',
    category: 'AI & Agents',
    metric: '$470M+ agent-led volume · 280k+ txs',
    summary:
      'Autonomous AI agents that manage onchain yield and borrowing on Base inside isolated, non-custodial smart wallets. Started as an ETHGlobal Agentic Ethereum prize winner (Coinbase Developer Platform AgentKit), audited by Nethermind Security, and accepted into the Circle Alliance.',
    tags: ['AI Agents', 'DeFi', 'Coinbase TEE', 'Nethermind Audited'],
    url: 'https://yieldseeker.xyz',
  },
  {
    id: 'sensay',
    name: 'Sensay ($SNSY)',
    role: 'Lead Delivery via TokenPage',
    category: 'Software & Web3',
    metric: '$3M+ raised · 3 chains',
    summary:
      'Partnered from pre-conception through launch to design, build, and deploy Sensay’s ecosystem token and extend it cross-chain across Ethereum, Base, and Arbitrum using LayerZero — with zero margin for error on launch day.',
    tags: ['Cross-Chain', 'LayerZero', 'Token Launch', 'Smart Contracts'],
    url: 'https://www.snsy.ai/',
  },
  {
    id: 'everything-timeline',
    name: 'The Everything Timeline',
    role: 'Creator & Architect',
    category: 'Ventures',
    metric: '50+ country packs · 114+ daily AI-assisted builds',
    summary:
      'Interactive visual history explorer spanning the Big Bang to modern AI, pairing a custom Vite + canvas timeline with a 3D historical globe. Built and iterated continuously using structured AI-assisted engineering workflows.',
    tags: ['Vite + Canvas', '3D Globe', 'AI-Assisted Dev', 'Data Viz'],
    url: 'https://theeverythingtimeline.com/',
  },
  {
    id: 'teya',
    name: 'Teya',
    role: 'Employee #8 · First Tech Team',
    category: 'Ventures',
    metric: 'Scaled 5 → 500+ employees · $1B+ raised',
    summary:
      'Joined the European payments and fintech company at its earliest stage, building the initial engineering team and foundational product systems during hyper-growth from a handful of people into a global organisation.',
    tags: ['FinTech', 'Payments', 'Team Building', '0→Scale'],
    url: 'https://teya.com/',
  },
  {
    id: 'playstation',
    name: 'PlayStation VR Worlds',
    role: 'Software Engineer · Sony London Studio',
    category: 'Software & Web3',
    metric: 'Shipped launch title · PS4 / PSVR',
    summary:
      'Engineered PlayStation VR Worlds from early concept through global release across The Deep, Street Luge, London Heist, and Scavengers Odyssey — following earlier work on Wonderbook: Book of Spells.',
    tags: ['C++ / Real-Time', 'VR', 'AAA Launch', 'Sony London Studio'],
  },
  {
    id: 'zen-swap',
    name: 'Zen Swap & 30 Days of NFT Tech',
    role: 'Co-creator via TokenPage',
    category: 'Software & Web3',
    metric: 'Shipped in weeks · Zen Academy',
    summary:
      'Designed and built the Denizen NFT swapping platform for Zeneca’s community in a matter of weeks, alongside co-authoring the 30 Days of NFT Tech educational programme for non-technical builders.',
    tags: ['Full-Stack App', 'Smart Contracts', 'Technical Education'],
    url: 'https://swap.zenacademy.com/',
  },
];

export const LEDGER_PROJECTS: LedgerProject[] = [
  {
    name: 'SwapShop',
    category: 'Software & Web3',
    outcome: 'MVP shipped in a weekend',
    context: 'GameFi app for Seedphrase; iterated to full launch within weeks',
    url: 'https://swapshop.pro/',
  },
  {
    name: 'Sprite Club',
    category: 'Software & Web3',
    outcome: 'Sold out · $1.5M+ in ETH',
    context: 'First onchain choose-your-own-adventure quiz mint, gas-optimised contract',
  },
  {
    name: 'Cold Blooded Creepz',
    category: 'Software & Web3',
    outcome: '5 successful launches',
    context: 'Smart contracts, back end, and web experiences via TokenPage',
    url: 'https://creepz.co/',
  },
  {
    name: 'Rude Boys',
    category: 'Software & Web3',
    outcome: 'Fully self-owned collection',
    context: 'Custom minting, collector hub, and holder rewards for Trym Ruud',
    url: 'https://rudeboys.io/',
  },
  {
    name: 'Cameo Pass',
    category: 'Software & Web3',
    outcome: 'Contract audit review',
    context: 'Independent engineering review for Cameo’s web3 team',
  },
  {
    name: 'Frontdoor',
    category: 'Software & Web3',
    outcome: 'MVP after $1M raise',
    context: 'Rapid v1 build and extension delivered in weeks',
  },
  {
    name: 'Fishy Fam',
    category: 'Software & Web3',
    outcome: 'Prototype in days',
    context: 'Claimable holder token smart contract on a tight deadline',
  },
  {
    name: 'Elixir',
    category: 'Software & Web3',
    outcome: 'Full product design & spec',
    context: 'Took an early concept to a battle-tested MVP specification',
  },
  {
    name: 'Mint Media',
    category: 'Software & Web3',
    outcome: 'Deployed in two weeks',
    context: 'Custom contract and Discord token-gated community platform',
  },
  {
    name: 'YieldSeeker Butler Skill',
    category: 'AI & Agents',
    outcome: 'Open-source agent skill',
    context: 'Wallet-signed CLI & agent integration for YieldSeeker on Base',
    url: 'https://github.com/alfred-agent-a/butler-skill-yieldseeker',
  },
  {
    name: 'MillionDollarTokenPage',
    category: 'Ventures',
    outcome: 'In-house flagship build',
    context: 'Crypto-native reimagining of the Million Dollar Homepage',
    url: 'https://milliondollartokenpage.com/',
  },
  {
    name: 'PFP Kit',
    category: 'Ventures',
    outcome: 'In-house creator tool',
    context: 'Manage NFT profile pictures & community frames across X, Discord, ENS',
    url: 'https://pfpkit.xyz/',
  },
  {
    name: 'A Fox in Web3',
    category: 'Ventures',
    outcome: '19,000+ subscribers',
    context: 'Weekly Substack breaking down Web3 and AI for non-technical readers',
    url: 'https://afoxinweb3.tokenpage.xyz/',
  },
  {
    name: 'A Fox’s DeFi Daily',
    category: 'AI & Agents',
    outcome: 'Daily market briefing',
    context: 'AI-assisted DeFi research & daily Substack publication',
    url: 'https://afoxsdefidaily.substack.com/',
  },
  {
    name: 'VReel',
    category: 'Ventures',
    outcome: 'Co-founder (2016–2019)',
    context: 'Social mobile-VR startup connecting users worldwide',
  },
  {
    name: 'coinnodes.io',
    category: 'Software & Web3',
    outcome: 'Founder (2018–2019)',
    context: 'Consensus & validator infrastructure across multiple crypto networks',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    detail:
      'We start with a direct conversation about what you are trying to ship or automate, where the real bottlenecks sit, and what a good outcome looks like.',
  },
  {
    num: '02',
    title: 'Scope & Architecture',
    detail:
      'Before writing code, I challenge assumptions, cut unnecessary complexity, and lay out a concrete technical plan with clear deliverables and guardrails.',
  },
  {
    num: '03',
    title: 'Build & Ship',
    detail:
      'Hands-on execution. Whether it is a production web app, smart contract, or internal AI workflow, you get working software early so we iterate on reality.',
  },
  {
    num: '04',
    title: 'Handover & Leverage',
    detail:
      'Clean code, clear documentation, and practical training so your team owns what we built — with optional ongoing advisory as your systems evolve.',
  },
];

export const ENGAGEMENT_FORMATS: EngagementFormat[] = [
  {
    code: 'FORMAT A',
    title: 'Focused Audit & Roadmap',
    fit: '1–2 weeks · Clarity first',
    description:
      'Deep-dive review of your internal workflows, codebase, or AI readiness. You leave with a prioritized action plan and concrete technical specs.',
  },
  {
    code: 'FORMAT B',
    title: 'Hands-On Build Sprint',
    fit: 'Defined scope · Idea to production',
    description:
      'End-to-end delivery of a 0→1 product, critical feature, or internal AI agent system — built, tested, and launched with your team.',
  },
  {
    code: 'FORMAT C',
    title: 'Ongoing Advisory / Retainer',
    fit: 'Embedded partner · Fractional cadence',
    description:
      'Direct senior engineering and AI transformation support alongside your leadership and in-house developers as priorities evolve.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Arthur was meticulous in his planning making sure there was no margin for error and in the end we raised over $3m from the token sale. I’d highly recommend him and his team to anyone else looking to release their own token.',
    author: 'Dan Thomson',
    role: 'Founder, Sensay',
    context: 'TokenPage · $SNSY Launch',
    featured: true,
    url: 'https://twitter.com/vagrantcrypto',
  },
  {
    quote:
      "I love YieldSeeker and I'm excited for the future of it - A Fox is one of the smartest and hardest working people I've met in crypto",
    author: 'Zeneca',
    role: 'Founder, Zen Academy',
    context: 'YieldSeeker',
    featured: true,
    url: 'https://twitter.com/Zeneca',
  },
  {
    quote:
      "YieldSeeker has already made it super easy for me to earn great yields on autopilot, and having worked with A Fox and Krishan before, I'm confident that it'll just keep getting better and better.",
    author: 'Seedphrase',
    role: 'Collector & Founder',
    context: 'YieldSeeker · SwapShop',
  },
  {
    quote:
      "I'm using YieldSeeker and it's already been great! I trust A Fox is building something safe and for the long term, that will help me generate yield in the best way possible.",
    author: 'Condz',
    role: 'DeFi User & Investor',
    context: 'YieldSeeker',
  },
  {
    quote:
      'The Token Page team designed and developed the app in a matter of weeks creating something that both I and the community were really impressed with. I would highly recommend Arthur and his team.',
    author: 'Zeneca',
    role: 'Founder, Zen Academy',
    context: 'TokenPage · Zen Swap',
    url: 'https://twitter.com/Zeneca',
  },
  {
    quote:
      'We’d raised $1m and needed an MVP to bring to market quick. They had a great understanding of the product and a high bar for delivery.',
    author: '@ashprabaker',
    role: 'Founder, Frontdoor',
    context: 'TokenPage · MVP Build',
    url: 'https://twitter.com/ashprabaker',
  },
  {
    quote:
      'We worked with the talented engineers at Token Page to get an extra pair of eyes during our contract audits. They were quick and easy to work with.',
    author: '@backuardo',
    role: 'Cameo web3 team',
    context: 'TokenPage · Audit Review',
    url: 'https://twitter.com/backuardo',
  },
  {
    quote:
      'The team got together an MVP in a weekend so we could start iterating on it. We got SwapShop from just an idea to high-quality launchable product within a few weeks.',
    author: '@GoldenPalm',
    role: 'SwapShop by Seedphrase',
    context: 'TokenPage · Rapid MVP',
    url: 'https://twitter.com/GoldenPalm__',
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    period: '2024 – Present',
    role: 'Co-founder & CEO',
    org: 'YieldSeeker',
    detail:
      'Building autonomous AI agents for onchain finance on Base. ETHGlobal AgentKit prize winner, Circle Alliance member, Nethermind audited, $470M+ in agent-led volume.',
  },
  {
    period: '2021 – Present',
    role: 'Co-founder',
    org: 'TokenPage',
    detail:
      'Senior product and engineering studio shipping AI agents, web apps, smart contracts, and token launches for founders, global brands, and large communities.',
  },
  {
    period: '2020 – 2021',
    role: 'Entrepreneur',
    org: 'Doutore',
    detail:
      'Built digital products and workflow solutions for medical professionals.',
  },
  {
    period: '2019 – 2020',
    role: 'Employee #8 · Early Engineering',
    org: 'Teya',
    detail:
      'Built the first technology team at the European payments fintech during rapid growth from 5 to 500+ employees (subsequently raised over $1bn).',
  },
  {
    period: '2016 – 2019',
    role: 'Co-founder & Founder',
    org: 'VReel · coinnodes.io',
    detail:
      'Co-founded VReel (social mobile-VR app) and founded coinnodes.io to run consensus infrastructure across multiple cryptocurrency networks.',
  },
  {
    period: '2012 · 2013 – 2016',
    role: 'Software Developer',
    org: 'Sony Interactive Entertainment (London Studio)',
    detail:
      'Engineered PlayStation VR Worlds from concept to launch (The Deep, Street Luge, London Heist, Scavengers Odyssey), following Wonderbook: Book of Spells.',
  },
  {
    period: '2009 – 2013',
    role: 'MEng Computer Science (1st Class Honours)',
    org: 'Imperial College London',
    detail:
      'Four-year Master of Engineering degree in Computer Science; met future co-founder Krishan Patel.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I work with you directly, or get handed off to junior contractors?',
    answer:
      'You work directly with me from the first call through delivery. On larger full-stack or smart-contract builds where extra engineering bandwidth makes sense, I can also bring in my co-founder and trusted senior collaborators through TokenPage — always transparently and with me accountable for the outcome.',
  },
  {
    question: 'What does “internal AI transformation” look like in practice?',
    answer:
      'No hype decks. We audit where your team spends repetitive hours across operations, sales, research, or engineering, then build practical workflows and internal agents connected to your existing tools — complete with permissions, guardrails, and clear playbooks so your team can run and extend them independently.',
  },
  {
    question: 'Do you only work with crypto or Web3 companies?',
    answer:
      'No. My background spans AAA games at Sony PlayStation, payments fintech at Teya, healthtech, and production AI agents. I work with traditional businesses, B2B startups, and crypto-native teams alike — anywhere senior engineering judgement and practical AI leverage matter.',
  },
  {
    question: 'Can you work alongside our existing engineering or ops team?',
    answer:
      'Yes — that is often the best setup. I regularly embed alongside in-house developers and operators to unblock architectural decisions, ship a high-leverage vertical fast, or introduce AI-assisted workflows without disrupting day-to-day delivery.',
  },
  {
    question: 'How are engagements scoped and structured?',
    answer:
      'Every engagement is scoped after an initial discovery call — typically as a focused 1–2 week audit, a defined hands-on build sprint, or an ongoing advisory retainer. I don’t publish generic day rates because scope and leverage vary widely; book a call and we’ll agree on a clear structure upfront.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'Book a 30-minute discovery call via Calendly (or send a short note to arthur@yieldseeker.xyz). We’ll walk through what you’re trying to build or automate, and if it’s a strong fit I’ll follow up with a concrete scope within a couple of days.',
  },
];
