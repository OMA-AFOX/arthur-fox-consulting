import * as current from '../data/content';
import type { Content } from '../useContent';

/**
 * v1: the wording the main page had until 23 December 2026. Only the parts that changed are kept
 * here. Everything else (testimonials, links and so on) comes from the main page.
 */
export const v1: Content = {
  ...current,
  AI_IN_PRACTICE: [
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
  ],
  COPY: {
    heroTitle: 'Fractional CTO & practical internal AI transformation.',
    heroLead:
      'I’m Arthur Fox, a software engineer and multi-time startup CEO behind YieldSeeker, TokenPage, and Teya’s first engineering team. Having run product, sales, and marketing in my own businesses, I help founders ship hard software and build internal AI workflows around real commercial bottlenecks.',
    heroNote: 'Direct founder-to-founder engagements · Scoped on a first call',
    servicesTitle: 'Two practices, one hands-on builder.',
    servicesLead:
      'Whether you need a new product built from scratch or want your team getting real day-to-day value out of AI, I work directly alongside you to get it built and running.',
    aiTitle: 'What internal AI actually looks like inside a team.',
    aiLead:
      'Instead of another chat window nobody opens, we wire focused agents and automations into the tools your team already lives in every day.',
    workTitle: 'Real products shipped across AI, fintech, games, and Web3.',
    workLead:
      'Over a decade of live launches, from PlayStation launch titles and Teya’s early fintech scaling to autonomous financial agents moving $470M+ onchain.',
    experimentsLead: 'Games, apps, music and video I make for myself, outside client work.',
    processTitle: 'Direct, fast, and easy to work with.',
    processLead:
      'No layers of account managers and no vague roadmaps. Clear scope up front, weekly working builds, and clean handover so your team owns what we ship.',
    engagementLead: 'Every engagement is scoped directly with you on a first call.',
    testimonialsTitle: 'From founders and teams I’ve built with.',
    testimonialsLead:
      'Feedback from clients and partners across YieldSeeker and TokenPage, from multi-million token launches to weekend MVPs and first-of-their-kind mints.',
    writingTitle: '~40,000 readers across two newsletters.',
    writingLead:
      'I write regularly to explain complex technical and financial ideas clearly. Good technical leadership is as much about clear communication as it is about code.',
    aboutTitle: 'An engineer’s depth, with a founder’s view of the whole business.',
    approach:
      'Most technical consultants understand the code or understand the commercial pressure, rarely both. Having built engineering teams from scratch and run product, sales, and marketing as a CEO myself, I focus on shipping what actually moves the business forward.',
    story: [
      'I studied Computing at **Imperial College London** (Masters in Computer Science, First Class Honours) and started my career at **Sony PlayStation’s London Studio**. I worked on *Wonderbook: Book of Spells* and then spent three years helping take *PlayStation VR Worlds* from early prototypes to a global launch title. Working on real-time console games taught me to care deeply about reliability, performance, and finishing what you start.',
      'From Sony I moved into startups. I co-founded the 360° VR video platform VReel, built coinnodes.io during the 2018 crypto cycle, and joined **Teya** as Employee #8 to build its first engineering team as the payments company grew into a multi-billion dollar business.',
      'In 2021 I co-founded **TokenPage**, building web apps, smart contracts, and MVPs for teams including Sensay, Zen Academy, Cameo, Frontdoor, and SwapShop. Today I also run **YieldSeeker** as co-founder and CEO, where our autonomous AI agents have processed over $470M in onchain volume across 280,000+ transactions.',
      'Running my own companies has meant spending just as much time on the commercial side: talking to customers, running sales and marketing, and dealing with messy day-to-day operations. That mix is what I bring into every Fractional CTO and AI engagement: straight talk, practical systems, and software built to hold up.',
    ],
    faqLead: 'Straight answers on how engagements work, who you work with, and how we get started.',
    closingTitle: 'Building something important, or ready to put AI to work inside your team?',
    closingLead:
      'Book a 30-minute discovery call directly with me. We’ll talk through what you’re trying to ship, where your team is losing time, and whether I’m the right fit to help.',
  },
  ENGAGEMENT_FORMATS: [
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
  ],
  FAQ_ITEMS: [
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
        'I take on a small number of engagements at a time alongside running YieldSeeker. Book a 30-minute discovery call via Calendly or email arthur@tokenpage.xyz with a few lines on what you are building, and I will tell you straight away whether I can help and when I can start.',
    },
  ],
  FLAGSHIP_PROJECTS: [
    {
      id: 'yieldseeker',
      name: 'YieldSeeker',
      category: 'AI & Agents',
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
      category: 'Product Studio',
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
      category: 'Fintech & Payments',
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
      category: 'Games & VR',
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
      category: 'Interactive Web',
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
      category: 'Web3 & Token Launch',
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
  ],
  PRACTICES: [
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
  ],
  PROCESS_STEPS: [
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
  ],
  PUBLICATIONS: [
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
  ],
};
