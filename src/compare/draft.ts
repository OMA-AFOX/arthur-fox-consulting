import * as current from '../data/content';
import type { Content } from '../useContent';

/**
 * The third version of the wording: shorter and plainer, with the same sections and layout.
 * To use it, copy these values over the ones in src/data/content.ts and delete src/compare,
 * compare/ and their lines in vite.config.ts.
 */
type Words = Partial<Record<string, string>>;
/** Same item, new summary */
const reword = <T extends object>(items: T[], changes: Partial<T>[]): T[] => items.map((item, i) => ({ ...item, ...changes[i] }));
const summaries: Words = {
  yieldseeker: 'Our AI agents manage people’s yield and borrowing on Base, each in its own wallet that only the owner controls. It began as a prize winner at ETHGlobal’s Agentic Ethereum and is now part of the Circle Alliance.',
  tokenpage: 'We design and build AI and crypto products for founders and brands, from first spec to launch day. Clients include Sensay, Zen Academy, Cameo, Frontdoor and SwapShop.',
  teya: 'I joined the European payments company (then called SaltPay) as its eighth employee. I built its first engineering team and led the technical hiring while it expanded into new countries.',
  'psvr-worlds': 'I worked on PlayStation VR Worlds from early concept to global launch, across The Deep, Street Luge, The London Heist and Scavengers Odyssey. Before that, I worked on Wonderbook: Book of Spells.',
  'everything-timeline': 'An interactive timeline and 3D globe for exploring history, from the Big Bang to the age of AI. I built it myself and add to it daily with help from AI.',
  sensay: 'We worked with Sensay from before the token existed to launch day, then took it from Ethereum to Base and Arbitrum. A launch like this only gets one go, so we planned for no mistakes.',
};

export const draft: Content = {
  ...current,
  COPY: {
    ...current.COPY,
    heroTitle: 'Fractional CTO & internal AI transformation.',
    heroLead:
      'I’m Arthur Fox. I built Teya’s first engineering team and co-founded TokenPage and YieldSeeker, where I’ve run product, sales and marketing as well as the code. I help founders ship software and use AI to take repetitive work off their teams.',
    heroNote: 'You work directly with me, from the first call to launch.',
    servicesTitle: 'Two ways I can help.',
    servicesLead: 'I can lead your engineering, build a product with you, or put AI to work inside your business.',
    aiTitle: 'What AI could do in your team’s week.',
    aiLead: 'It works inside the tools your team already uses, so there’s no new app for anyone to remember to open.',
    workTitle: 'Real products shipped across AI, fintech, games and Web3.',
    workLead: 'From a PlayStation VR launch title to AI agents that have moved over $470M.',
    processTitle: 'From first call to handover.',
    processLead: 'You always deal with me, you see working software every week, and your team owns everything at the end.',
    engagementLead: 'We’ll work out which one fits on the first call.',
    testimonialsLead: 'Clients and partners from TokenPage and YieldSeeker.',
    writingLead: 'I explain technical and financial ideas in plain English. It’s the same skill I use when a founder needs to understand a technical decision.',
    aboutTitle: 'An engineer who has also run the business.',
    approach:
      'Most technical consultants know the code or the commercial side, but rarely both. I’ve built engineering teams from scratch and run product, sales and marketing as a CEO, so I start with what will move your business forward.',
    story: [
      'I studied Computing at **Imperial College London** and started out at **Sony PlayStation’s London Studio**. I worked on *Wonderbook: Book of Spells*, then spent three years taking *PlayStation VR Worlds* from early prototypes to a global launch. Console games taught me to care about performance and to finish what I start.',
      'Then I moved into startups. I co-founded VReel, a 360° VR video platform, and built coinnodes.io during the 2018 crypto cycle. I joined **Teya** as employee number eight and built its first engineering team. It’s now worth over $9 billion.',
      'In 2021 I co-founded **TokenPage**, which has shipped more than 20 products, for clients including Sensay, Cameo and Zen Academy. Today I also run **YieldSeeker**, whose AI agents have moved over $470M across more than 280,000 transactions.',
      'Running my own companies means I’ve spent as much time with customers, sales and day-to-day operations as I have with code. I bring both to every project.',
    ],
    faqLead: 'How I work, who you’ll work with, and how to get started.',
    closingTitle: 'What are you trying to build?',
    closingLead: 'Book 30 minutes with me. We’ll talk about your project, what’s slowing you down, and whether I’m the right person to help.',
  },
  PRACTICES: [
    {
      ...current.PRACTICES[0],
      summary: 'For founders who need to launch a product or get a stuck one moving again.',
      capabilities: [
        { heading: 'Fractional CTO & technical direction', detail: 'I help you decide what to build, who to hire and when to use outside help.' },
        { heading: 'New products & MVPs', detail: 'We agree on the smallest version worth launching, then get it live in weeks, not quarters.' },
        { heading: 'High-stakes systems & Web3', detail: 'I build web apps and smart contracts, including launches across several chains, where mistakes are expensive.' },
        { heading: 'Unblocking engineering teams', detail: 'I work in your code with your engineers to find what’s slowing them down, and fix it.' },
      ],
    },
    {
      ...current.PRACTICES[1],
      summary: 'I’ve run sales, marketing and operations myself, so I start with the work your team repeats every week.',
      capabilities: [
        { heading: 'Finding what’s worth automating', detail: 'We list where the hours go, then start with the tasks that will pay back fastest.' },
        { heading: 'Custom agents & automations', detail: 'I connect AI agents to your CRM, documents, Slack and data, and a person approves anything that needs judgement.' },
        { heading: 'Safety from the start', detail: 'My own agents handle real money around the clock. Yours get the same limited permissions, logs and testing.' },
        { heading: 'Training & handover', detail: 'I teach your team to run the system and add to it themselves.' },
      ],
    },
  ],
  AI_IN_PRACTICE: reword(current.AI_IN_PRACTICE, [
    {
      title: 'Sales & research',
      tag: 'SALES',
      summary: 'Before each call, your team gets a short brief on the person and their company.',
      examples: ['Your CRM fills itself in, with the best leads at the top', 'Follow-up emails are drafted and ready to check', 'Competitor and market research arrives on a schedule'],
    },
    {
      title: 'Knowledge & reporting',
      tag: 'OPERATIONS',
      summary: 'Your Monday report pulls together numbers and decisions scattered across Slack, Notion and spreadsheets.',
      examples: ['Ask a question and get the answer from your own documents', 'Leaders get a weekly summary without anyone writing it', 'A person approves the important steps, and everything is logged'],
    },
    {
      title: 'Engineering speed',
      tag: 'PRODUCT & TECH',
      summary: 'Your engineers catch bugs before a release and spend less time on routine checks.',
      examples: ['AI that knows your code helps write and review changes', 'Every release is checked automatically for anything that broke', 'Internal tools and dashboards get built in days'],
    },
  ]),
  FLAGSHIP_PROJECTS: current.FLAGSHIP_PROJECTS.map((p) => ({ ...p, summary: summaries[p.id] ?? p.summary })),
  PROCESS_STEPS: reword(current.PROCESS_STEPS, [
    { title: 'First call', detail: 'In 30 minutes we work out the goal, the limits and what’s getting in the way.' },
    { title: 'Plan', detail: 'I write down the milestones, the main technical choices and what we’ll leave out.' },
    { title: 'Build', detail: 'You see working software every week and tell me what to change.' },
    { title: 'Handover', detail: 'Your team gets the code, clear documentation and a walkthrough.' },
  ]),
  ENGAGEMENT_FORMATS: reword(current.ENGAGEMENT_FORMATS, [
    {
      title: 'Build sprint',
      headline: 'One product or internal AI system, from idea to live.',
      description: 'Best when you know what you need and want it built properly.',
      highlights: ['A new product, a first version or a big launch', 'AI agents and automations for your team', 'Something working to look at every week', 'Documentation and handover at the end'],
    },
    {
      title: 'Fractional CTO',
      headline: 'Senior technical leadership, part of the week.',
      description: 'Best when you need someone to own the technical side as you grow.',
      highlights: ['A technical partner for product and hiring decisions', 'Hands-on help with architecture and code reviews', 'AI rolled out across the business, a step at a time', 'More or less of my time as your plans change'],
    },
  ]),
  PUBLICATIONS: reword(current.PUBLICATIONS, [
    { cadence: 'Essays', description: 'Plain-English essays on Web3, startups and new technology, read by founders, engineers and investors.' },
    { cadence: 'Daily briefing', description: 'A short daily round-up of DeFi markets and stablecoin yields. I make it with the same kind of AI research tools I build for teams.' },
  ]),
  FAQ_ITEMS: [
    { question: 'Will I work with you, or be handed to someone junior?', answer: 'You work with me from the first call to the last. On bigger builds I may bring in my co-founder or senior people I trust from TokenPage. I’ll always tell you first, and I stay responsible for the result.' },
    { question: 'What does “internal AI transformation” mean in practice?', answer: 'We look at where your team loses the most hours, in sales, research, operations, reporting or engineering. I build agents and automations for those jobs inside the tools you already use, add approval steps and safety checks, and train your team to run them.' },
    { question: 'Do you only work with crypto companies?', answer: 'No. I’ve worked in games at Sony PlayStation, payments at Teya, consumer software and AI, as well as Web3. I’m happy in any industry where good software or AI would make a clear difference.' },
    { question: 'Can you work with our existing team?', answer: 'Yes, most of my work is alongside a team. I can join your engineers as a fractional CTO, build a first version with a non-technical founder, or help department leads bring in AI without disrupting their week.' },
    { question: 'How is the work scoped and priced?', answer: 'We start with a call. After that it’s either a build sprint or an ongoing fractional CTO role, usually one or two days a week. We agree what you’ll get, and by when, before I write any code.' },
    { question: 'How soon can we start?', answer: 'I take on a few projects at a time alongside YieldSeeker. Book a 30-minute call, or email arthur@tokenpage.xyz with a few lines about what you’re building. I’ll tell you straight away if I can help and when I could start.' },
  ],
};
