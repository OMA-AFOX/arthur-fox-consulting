import type { CSSProperties } from 'react';

/** Small diagrams for the two services: idea to live product, and tools to agent to approval */
export function PracticeVisual({ kind }: { kind: 'software' | 'ai' }) {
  return <div className="practice-visual">{kind === 'software' ? <Software /> : <Ai />}</div>;
}

const NAVY = '#142c63';
const BLUE = '#2563eb';
const MID = '#9dbcf8';
const PALE = '#dbe7fd';

function Label({ x, children }: { x: number; children: string }) {
  return (
    <text x={x} y={170} textAnchor="middle" fontSize={18} fontWeight={600} fill={NAVY}>
      {children}
    </text>
  );
}

function Arrow({ x, late = false }: { x: number; late?: boolean }) {
  return (
    <g>
      <path d={`M${x} 80h28m-8-7 8 7-8 7`} fill="none" stroke={BLUE} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle className={`pv-dot ${late ? 'pv-dot-late' : ''}`} cx={x} cy={80} r={4.5} fill={BLUE} opacity={0} />
    </g>
  );
}

function Tick({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={16} fill={BLUE} stroke="#fff" strokeWidth={3.5} />
      <path d="M-6 .5l4 4.5 8-9" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Software() {
  return (
    <svg viewBox="0 0 520 184" role="img" aria-label="From an idea, to building it, to a live product">
      {/* Idea: a rough sketch */}
      <g fill="none" stroke="#7da3ee" strokeWidth={2.2} strokeDasharray="6 5" strokeLinecap="round">
        <rect x={12} y={24} width={132} height={112} rx={5} fill="#f6f9ff" />
        <rect x={26} y={40} width={44} height={36} rx={3} />
        <path d="M82 46h46M82 60h32M26 94h102M26 108h78M26 122h52" />
      </g>
      <Arrow x={155} />
      {/* Build: code */}
      <rect x={194} y={24} width={132} height={112} rx={5} fill={NAVY} />
      <g fill="#5f7fc4">
        <circle cx={207} cy={36} r={3} />
        <circle cx={218} cy={36} r={3} />
        <circle cx={229} cy={36} r={3} />
      </g>
      <g strokeWidth={5} strokeLinecap="round" fill="none">
        <path d="M208 56h28" stroke={MID} />
        <path d="M246 56h40" stroke="#fff" />
        <path d="M220 72h46" stroke="#5b8df5" />
        <path d="M276 72h22" stroke={MID} />
        <path d="M232 88h34" stroke="#fff" />
        <path d="M276 88h34" stroke="#5b8df5" />
        <path d="M220 104h58" stroke={MID} />
        <path d="M208 120h22" stroke="#5b8df5" />
      </g>
      <Arrow x={337} late />
      {/* Live: the finished product */}
      <rect x={376} y={24} width={132} height={112} rx={5} fill="#fff" stroke={MID} strokeWidth={1.5} />
      <path d="M376 44V29a5 5 0 0 1 5-5h122a5 5 0 0 1 5 5v15z" fill={BLUE} />
      <rect x={388} y={31} width={26} height={6} rx={3} fill="#fff" />
      <rect x={388} y={55} width={48} height={8} rx={4} fill={NAVY} />
      <rect x={388} y={69} width={40} height={6} rx={3} fill={PALE} />
      <rect x={388} y={81} width={34} height={13} rx={3} fill={BLUE} />
      <g fill={MID}>
        <rect x={448} y={78} width={10} height={16} />
        <rect x={463} y={66} width={10} height={28} />
        <rect x={478} y={54} width={10} height={40} fill={BLUE} />
      </g>
      <rect x={388} y={106} width={102} height={18} rx={3} fill={PALE} />
      <Tick x={502} y={132} />
      <Label x={78}>Idea</Label>
      <Label x={260}>Build</Label>
      <Label x={442}>Live</Label>
    </svg>
  );
}

function Ai() {
  const tools = ['Email', 'CRM', 'Docs'];
  return (
    <svg viewBox="0 0 520 184" role="img" aria-label="Your tools feed an AI agent, and you approve the result">
      {/* Your tools */}
      {tools.map((t, i) => (
        <g key={t} transform={`translate(12 ${24 + i * 39})`}>
          <rect width={122} height={34} rx={5} fill="#fff" stroke={MID} strokeWidth={1.5} />
          <g transform="translate(12 9)" fill="none" stroke={BLUE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
            {i === 0 && <path d="M0 2h20v13H0zM0 3l10 7 10-7" />}
            {i === 1 && <path d="M10 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 16c1-4 4-5.500 8-5.500s7 1.500 8 5.500z" />}
            {i === 2 && <path d="M3 0h9l5 5v11H3zM7 8h6M7 12h6" />}
          </g>
          <text x={42} y={23} fontSize={16} fontWeight={500} fill={NAVY}>
            {t}
          </text>
        </g>
      ))}
      <g fill="none" stroke={MID} strokeWidth={2.2} strokeLinecap="round">
        <path d="M140 41c36 0 32 39 70 39M140 80h70M140 119c36 0 32-39 70-39" />
      </g>
      <circle className="pv-dot" style={{ '--pv-x': '62px' } as CSSProperties} cx={144} cy={80} r={4.5} fill={BLUE} opacity={0} />
      {/* AI agent */}
      <circle cx={260} cy={80} r={50} fill={PALE} />
      <circle cx={260} cy={80} r={39} fill={BLUE} />
      <path d="M257 57l5.500 16.500L279 79l-16.500 5.500L257 101l-5.500-16.500L235 79l16.500-5.500z" fill="#fff" />
      <path d="M279 57l2.300 6.200 6.200 2.300-6.200 2.300L279 74l-2.300-6.200-6.200-2.300 6.200-2.300z" fill="#fff" />
      <Arrow x={326} late />
      {/* You approve */}
      <rect x={376} y={24} width={132} height={112} rx={5} fill="#fff" stroke={MID} strokeWidth={1.5} />
      <rect x={390} y={38} width={62} height={8} rx={4} fill={NAVY} />
      <g fill={PALE}>
        <rect x={390} y={54} width={104} height={6} rx={3} />
        <rect x={390} y={66} width={92} height={6} rx={3} />
        <rect x={390} y={78} width={100} height={6} rx={3} />
      </g>
      <rect x={390} y={97} width={92} height={27} rx={4} fill={BLUE} />
      <text x={436} y={116} textAnchor="middle" fontSize={15} fontWeight={600} fill="#fff">
        Approve
      </text>
      <Tick x={502} y={132} />
      <Label x={73}>Your tools</Label>
      <Label x={260}>AI agent</Label>
      <Label x={442}>You approve</Label>
    </svg>
  );
}
