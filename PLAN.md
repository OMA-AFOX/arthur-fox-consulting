# Arthur Fox Consulting — Site Plan & Implementation Blueprint

Status: **Checkpoint / Rough Start** (paused intentionally before full visual polish & QA so weekly usage headroom is preserved; ready to complete immediately after reset on Mon Dec 21, 23:23 UTC-3).

## 1. Confirmed Requirements & Guardrails
- **Owner:** Arthur Fox — Software Development Consulting & Internal AI Transformation.
- **Visual Direction:** Light canvas with deep dark contrast bands — YieldSeeker's calm botanical-tech palette & typography paired with TokenPage's structural craft (hairline 1px grid cells, subtle corner brackets, numbered steps, plain-English copy backed by real numbers).
- **No public pricing:** Enquire / book a call only. Engagement formats (focused audits, hands-on build sprints, ongoing advisory/retainers) may be described without rates.
- **Confidentiality:** Do **NOT** mention BrokerPilot or any mortgage-broker project anywhere.
- **CTAs:**
  - Primary: `https://calendly.com/arthur-fox`
  - Quiet secondary email (closing CTA / footer): `arthur@yieldseeker.xyz`
- **Repo & Hosting:**
  - Public GitHub repo: `https://github.com/alfred-agent-a/arthur-fox-consulting`
  - Collaborator: `arthur-fox`
  - Hosting: GitHub Actions -> GitHub Pages (`https://alfred-agent-a.github.io/arthur-fox-consulting/`, Vite `base: '/arthur-fox-consulting/'`).
- **Headshot asset:** `public/arthur-headshot.png` (copied from `/workspace/shared/arthur-headshot.png`, 800×800).

## 2. Design System
### Palette
- **Light canvas:** `#FCFDFC` with faint architectural grid (`rgba(0, 19, 1, 0.045)`, 56px), secondary surface `#F2F5F2`, hairline borders `rgba(0, 19, 1, 0.10)`.
- **Dark contrast bands:** `#001301` (YieldSeeker deep botanical forest-black), dark surface `#061E08`, dark hairline borders `rgba(255, 255, 255, 0.10)`, off-white headings `#F5F8F5`, muted sage body `rgba(236, 242, 237, 0.72)`.
- **Accents:** `#40ED82` (mint-emerald) on dark surfaces; `#127A40` / `#0E6334` (accessible deep emerald) on light surfaces for WCAG AA contrast.
- **Text on light:** `#0B1A0D` primary, `#4B5E50` muted.

### Typography
- **Display & Body:** `Host Grotesk` (400, 500, 600, 700) — clean sans, tight display tracking (`-0.03em` to `-0.035em`), no serifs.
- **Labels, Eyebrows, Step Numbers, Metrics:** `DM Mono` (400, 500), uppercase with wide tracking (`0.10em`–`0.12em`).
- **Layout:** Max content width `1200px`–`1240px`, hairline 1px grid cells, subtle corner-bracket frames (`.brk`), generous vertical rhythm.

### Anti-Slop Rules
- No purple-blue gradients, no generic SaaS blobs, no emojis in UI badges, no Lucide-icon-in-a-circle 3-col cards.
- Custom architectural SVG schematics (e.g., Internal AI Transformation Before -> After workflow diagram), subtle scroll reveals with `prefers-reduced-motion`, interactive category filter tabs on Selected Work, accessible FAQ accordion, sticky minimal nav with mobile menu.

## 3. Section-by-Section Blueprint
1. **Sticky Minimal Nav:** `Arthur Fox` wordmark, links (`Services`, `Work`, `Background`, `Testimonials`, `FAQ`), primary `Book a call` button.
2. **Hero (Light architectural grid):**
   - Eyebrow: `SOFTWARE ENGINEERING · INTERNAL AI TRANSFORMATION`
   - Plain-English headline + concise subheadline (Imperial CS, PlayStation VR Worlds, early Teya builder, co-founder of TokenPage & YieldSeeker).
   - Primary CTA (`Book a discovery call`) + secondary (`Selected work`).
   - Framed headshot (`arthur-headshot.png`) with corner brackets + compact proof ledger: `13+ yrs shipping software`, `$470M+ agentic volume at YieldSeeker`, `Employee #8 at Teya (5 -> 500+)`, `MEng CS, 1st Class · Imperial`.
3. **Pedigree Strip:** Clean typographic row (`Sony PlayStation`, `Teya`, `YieldSeeker`, `TokenPage`, `Imperial College London`, `ETHGlobal Winner`, `Circle Alliance`, `Nethermind Audited`).
4. **Two Core Practices (Dark `#001301` Band):**
   - `01 / Software Development Consulting` — 0->1 product builds, architecture & technical diligence, full-stack & high-stakes systems, unblocking teams.
   - `02 / Internal AI Transformation` — practical AI workflow audits, custom internal agents & automations (ops/sales/research), LLM/agent architecture & guardrails, hands-on executive & engineering enablement.
   - Include bespoke SVG architectural schematic ("Before -> After" internal AI workflow).
5. **Selected Work & Proof (Light Band + Filter: All / AI & Agents / Software & Web3 / Ventures):**
   - **Flagship Case Studies:**
     - **YieldSeeker** (`https://yieldseeker.xyz`) — Co-founder & CEO; AI agents for onchain yield & borrowing; ETHGlobal AgentKit prize winner, Circle Alliance, Nethermind audited, $470M+ agent-led volume across 280k+ transactions.
     - **Sensay** (via TokenPage) — Cross-chain `$SNSY` token infrastructure across Ethereum, Base & Arbitrum via LayerZero; helped raise $3M+.
     - **The Everything Timeline** (`https://theeverythingtimeline.com`) — Interactive visual history explorer from Big Bang to AI (Vite + canvas timeline + 3D historical globe, 50+ country packs, 114+ daily AI-assisted builds).
     - **Teya** — Employee #8; built the first engineering team as the payments fintech scaled from 5 to 500+ people.
     - **PlayStation VR Worlds (Sony London Studio)** — Software engineer from concept to launch on *The Deep*, *Street Luge*, *London Heist*, *Scavengers Odyssey*, plus *Wonderbook: Book of Spells*.
     - **Zen Swap & 30 Days of NFT Tech** — Custom swap platform and technical education programme with Zeneca / Zen Academy.
   - **Additional Shipped Work (hairline ledger):** SwapShop (MVP in a weekend), Sprite Club ($1.5M+ ETH, first choose-your-own-adventure mint), Cold Blooded Creepz (5 launches), Rude Boys, Mint Media, Cameo Pass (audit review), Frontdoor, Fishy Fam, Elixir, MillionDollarTokenPage, PFP Kit, YieldSeeker Butler (`https://github.com/alfred-agent-a/butler-skill-yieldseeker`), A Fox in Web3 Substack (`https://afoxinweb3.tokenpage.xyz`, 19k+ subscribers), A Fox's DeFi Daily (`https://afoxsdefidaily.substack.com`), VReel, coinnodes.io.
6. **How I Work (Light Band — 01–04 hairline grid):** Discovery -> Scope & Architecture -> Build & Ship -> Handover & Leverage. Note engagement formats (focused audit, build sprint, ongoing advisory/retainer — no prices).
7. **Testimonials (Dark `#001301` Band — verbatim quotes only):**
   - **Dan Thomson (Founder, Sensay):** "Arthur was meticulous in his planning making sure there was no margin for error and in the end we raised over $3m from the token sale. I’d highly recommend him and his team to anyone else looking to release their own token."
   - **Zeneca (Founder, Zen Academy — YieldSeeker):** "I love YieldSeeker and I'm excited for the future of it - A Fox is one of the smartest and hardest working people I've met in crypto"
   - **Zeneca (Founder, Zen Academy — TokenPage):** "The Token Page team designed and developed the app in a matter of weeks creating something that both I and the community were really impressed with. I would highly recommend Arthur and his team."
   - **Seedphrase (YieldSeeker):** "YieldSeeker has already made it super easy for me to earn great yields on autopilot, and having worked with A Fox and Krishan before, I'm confident that it'll just keep getting better and better."
   - **Condz (YieldSeeker):** "I'm using YieldSeeker and it's already been great! I trust A Fox is building something safe and for the long term, that will help me generate yield in the best way possible."
   - **@ashprabaker (Founder, Frontdoor — TokenPage):** "We’d raised $1m and needed an MVP to bring to market quick. They had a great understanding of the product and a high bar for delivery."
   - **@backuardo (Cameo web3 team — TokenPage):** "We worked with the talented engineers at Token Page to get an extra pair of eyes during our contract audits. They were quick and easy to work with."
   - **@GoldenPalm (SwapShop by Seedphrase — TokenPage):** "The team got together an MVP in a weekend so we could start iterating on it. We got SwapShop from just an idea to high-quality launchable product within a few weeks."
8. **Background & Career Ledger (Light Band):**
   - 2009–2013: Imperial College London — MEng Computer Science (1st Class Honours)
   - 2012 & 2013–2016: Sony Interactive Entertainment (London Studio) — Wonderbook: Book of Spells; PlayStation VR Worlds
   - 2016–2019: Co-founder, VReel & Founder, coinnodes.io
   - 2019–2020: Employee #8, Teya (payments fintech; built first tech team, 5 -> 500+)
   - 2020–2021: Entrepreneur, Doutore
   - 2021–Present: Co-founder, TokenPage
   - 2024–Present: Co-founder & CEO, YieldSeeker
   - Social links: X (`https://x.com/afoxinweb3`), LinkedIn (`https://www.linkedin.com/in/arthur-fox/`), GitHub (`https://github.com/arthur-fox`), Substack (`https://afoxinweb3.tokenpage.xyz`).
9. **FAQ (Light Band — smooth accordion):** 5–6 practical questions (working with Arthur directly vs agency, what internal AI transformation looks like in practice, typical timelines, working alongside in-house engineers, non-crypto/traditional businesses, how to start).
10. **Closing CTA & Footer (Dark `#001301`):** Bold CTA to `https://calendly.com/arthur-fox`, quiet secondary `arthur@yieldseeker.xyz`, restrained oversized `ARTHUR FOX` architectural wordmark.

## 4. Next Steps After Usage Reset
1. Build out all 10 sections with full design polish, hairline 1px grid cells, corner brackets, custom SVG workflow schematic, interactive project filters, scroll reveals, and accessible FAQ accordion.
2. Run `npm run build` and deploy via GitHub Actions to GitHub Pages.
3. Run Playwright visual QA across desktop (1440×900 fold, full-page, dark bands) and mobile (390×844), inspect every screenshot, fix any contrast/spacing/overflow issues, and save final screenshots to `/workspace/arthur-fox-consulting-screenshots/`.
