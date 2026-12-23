import { draft } from './draft';
import type { Content } from '../useContent';

/**
 * The fourth version of the wording ("Latest" on /compare/): the shorter version, with the
 * stronger lines from the current page put back and proof added to the AI half.
 * The rule: plain words, but every section carries a number, a name or Arthur's experience as a
 * founder and CEO. $470M+ is already in the intro, the strip
 * under it, the work intro and the story, so don't add it anywhere else.
 * To use it, copy these values over the ones in src/data/content.ts and delete src/compare,
 * compare/ and their lines in vite.config.ts.
 */
const reword = <T extends object>(items: T[], changes: (Partial<T> | null)[]): T[] => items.map((item, i) => ({ ...item, ...changes[i] }));

const summaries: Partial<Record<string, string>> = {
  yieldseeker:
    'AI agents that manage people’s yield and borrowing on Base, day and night, each in a wallet only its owner controls. It began as a prize winner at ETHGlobal’s Agentic Ethereum and is now part of the Circle Alliance.',
  teya:
    'I joined the European payments company (then called SaltPay) as its eighth employee, built its first engineering team, and led the technical hiring as it expanded into new countries.',
  'everything-timeline':
    'Explore history from the Big Bang to the age of AI, on a timeline and a 3D globe. AI researches and builds the updates every day. I approve them before anything goes live.',
  sensay:
    'We worked with Sensay from before the token existed to launch day, then took it from Ethereum to Base and Arbitrum. You only get one go at a launch like this, and it raised over $3M.',
};

export const latest: Content = {
  ...draft,
  COPY: {
    ...draft.COPY,
    heroTitle: 'Fractional CTO & practical internal AI transformation.',
    heroLead:
      'I’m Arthur Fox, a founder and CEO with an engineer’s background. I built Teya’s first engineering team, then co-founded TokenPage and YieldSeeker, whose AI agents have moved $470M+. I’ve hired the team, found the customers and shipped the product, so I can help you do the same.',
    heroNote: 'Founder to founder: you work directly with me, from the first call to launch.',
    servicesTitle: 'Two practices, one hands-on builder.',
    servicesLead: 'I can lead your engineering, build your product, or put AI to work inside your business. Either way, you work with me directly.',
    aiTitle: 'What internal AI actually looks like inside a team.',
    aiLead:
      'It works inside the tools your team already uses, so there’s no new app to remember to open. My own DeFi newsletter already works this way, running itself five days a week with no human input.',
    workLead: 'Over a decade of live launches: a PlayStation VR launch title, the first engineering team at Teya (now valued at $9B+), and AI agents that have moved $470M+ onchain.',
    processTitle: 'Direct, fast, and easy to work with.',
    processLead: 'No account managers and no vague roadmaps. You deal with me, you see working software every week, and your team owns everything at the end.',
    engagementLead: 'We’ll work out which one fits on the first call.',
    testimonialsTitle: 'From founders and teams I’ve built with.',
    testimonialsLead:
      'From multi-million dollar token launches to weekend MVPs and first-of-their-kind mints, for clients and partners of TokenPage and YieldSeeker.',
    writingLead: 'I explain technical and financial ideas in plain English. It’s the same skill I bring when a founder has a technical decision to make.',
    aboutTitle: 'A founder and CEO who still writes the code.',
    approach:
      'Most technical consultants know the code or the commercial side, but rarely both. I’ve built engineering teams from scratch and had to find the customers too, so I start with what will move your business forward.',
    story: [
      draft.COPY.story[0],
      'Then I moved into startups. I co-founded VReel, a 360° VR video platform, and built coinnodes.io during the 2018 crypto cycle. I joined **Teya** as employee number eight and built its first engineering team. It’s now a decacorn.',
      'In 2021 I co-founded **TokenPage**, which has shipped more than 20 products, for clients including Sensay, Cameo and Zen Academy. Today I also run **YieldSeeker**, whose AI agents have moved over $470M across more than 280,000 transactions, all on their own.',
      'Running my own companies means I’ve spent as much time with customers and day-to-day operations as I have with code. I bring both to every project.',
    ],
    closingTitle: 'Something to build, or work you’d rather hand to AI?',
    closingLead: 'Book 30 minutes with me. We’ll talk about what you’re building, where your team is losing time, and whether I’m the right person to help.',
  },
  PRACTICES: [
    {
      ...draft.PRACTICES[0],
      summary: 'For founders who need to launch something important, or get a stuck product moving again. I’ve been in that seat myself.',
      capabilities: [
        { heading: 'Fractional CTO & technical direction', detail: 'I own your architecture, engineering priorities and hiring standards, so technical decisions serve the business.' },
        { heading: '0 → 1 products & MVPs', detail: 'We agree on the smallest version worth launching, then get it in front of real customers.' },
        { heading: 'High-stakes systems & Web3', detail: 'Web apps and smart contracts, including launches across several chains, where a mistake is expensive.' },
        { heading: 'Unblocking engineering teams', detail: 'I get into the code with your engineers, find what’s slowing them down, and fix it.' },
      ],
    },
    {
      ...draft.PRACTICES[1],
      summary: 'I’ve run product, sales, marketing and operations as a CEO, so I know where teams lose hours. I build AI that takes on that work reliably, and I already run parts of my own businesses this way.',
      capabilities: [
        { heading: 'Finding what’s worth automating', detail: 'We list where the hours go, then start with the tasks that will pay back fastest.' },
        { heading: 'Custom agents & automations', detail: 'AI agents connected to your CRM, documents, Slack and data, with a person approving anything that needs judgement.' },
        { heading: 'Safety from the start', detail: 'My own agents handle real money around the clock. Yours get the same tight permissions, logs and testing.' },
        { heading: 'Training & handover', detail: 'I teach your team to run the system and add to it, so you don’t depend on me.' },
      ],
    },
  ],
  AI_IN_PRACTICE: reword(draft.AI_IN_PRACTICE, [
    {
      summary: 'Before each call, your team gets a short brief on the person and their company, without anyone having to research it.',
      examples: ['New leads are researched, scored and added to your CRM', 'Follow-up emails are drafted and ready to check', 'Competitor and market research arrives on a schedule'],
    },
    {
      summary: 'Your Monday report is waiting for you, with the numbers and decisions that were scattered across Slack, Notion and spreadsheets.',
    },
    {
      summary: 'A small engineering team can ship like a much larger one, because AI takes the routine checks and first drafts.',
    },
  ]),
  FLAGSHIP_PROJECTS: draft.FLAGSHIP_PROJECTS.map((p) => ({
    ...p,
    summary: summaries[p.id] ?? p.summary,
    metric: p.id === 'yieldseeker' ? '280,000+ transactions made by AI agents' : p.metric, // $470M+ is in the line just above the cards
  })),
  PROCESS_STEPS: reword(draft.PROCESS_STEPS, [
    null,
    { detail: 'You get a written plan: the milestones, the main technical choices, and what we’ll leave out.' },
    { detail: 'You see working software every week, and tell me what to change while it’s still easy to change.' },
    { detail: 'Your team gets the code, clear documentation and a walkthrough, and can carry on without me.' },
  ]),
  ENGAGEMENT_FORMATS: reword(draft.ENGAGEMENT_FORMATS, [
    {
      title: 'Hands-on Build Sprint',
      headline: 'A 0 → 1 product or internal AI system, live in weeks, not quarters.',
      description: 'I scope it, build it and get it into production, and your team owns it from day one.',
      highlights: ['New products, MVPs and high-stakes launches', 'AI agents and automations that run inside your business', 'Working software in front of you every week', 'Launch support, documentation and full handover'],
    },
    {
      title: 'Fractional CTO & Ongoing Partner',
      headline: 'A founder-level technical leader inside your team.',
      description: 'I own the architecture, unblock your engineers, help you hire, and roll out AI across the business.',
      highlights: ['A direct partner on product, hiring and founder decisions', 'Hands-on architecture and code reviews', 'New AI systems added and improved as you grow', 'More or less of my time as your plans change'],
    },
  ]),
  PUBLICATIONS: reword(draft.PUBLICATIONS, [
    null,
    {
      cadence: 'Five days a week',
      description: 'A short round-up of DeFi markets and stablecoin yields. It runs itself: AI researches and writes it with no human input.',
    },
  ]),
  FAQ_ITEMS: reword(draft.FAQ_ITEMS, [
    null,
    {
      answer:
        'We look at where your team loses the most hours, in sales, research, operations, reporting or engineering. I build agents for those jobs inside the tools you already use, and train your team to run them. Some can run alone, like my DeFi newsletter. Others should wait for a person: The Everything Timeline updates itself, but I approve every change before it goes live.',
    },
    null,
    null,
    {
      answer:
        'We start with a call. After that it’s either a build sprint or an ongoing fractional CTO role, usually one or two days a week. We agree what you’ll get, by when, before I write any code.',
    },
    null,
  ]),
};
