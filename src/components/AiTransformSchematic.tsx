export function AiTransformSchematic() {
  return (
    <div className="schematic-panel brk brk-dark">
      <div className="schematic-header">
        <div>
          <div className="mono eyebrow">SYSTEM ARCHITECTURE · BEFORE → AFTER</div>
          <h3 className="schematic-title">
            How internal AI moves from ad-hoc chat to compounding team leverage.
          </h3>
        </div>
        <div className="mono schematic-badge">GUARDRAILED · TEAM-OWNED</div>
      </div>

      <div
        className="schematic-svg-wrap"
        role="img"
        aria-label="Architectural diagram showing transformation from fragmented manual prompts and siloed ops, through workflow audit, grounded agents and guardrails, to automated team-owned workflows and measurable leverage."
      >
        <svg
          viewBox="0 0 1120 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="schematic-svg"
        >
          <defs>
            <linearGradient id="mintBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#40ED82" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#40ED82" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#40ED82" stopOpacity="0.32" />
            </linearGradient>
            <pattern id="microGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="1120" height="340" fill="url(#microGrid)" />

          <text x="28" y="34" fill="rgba(236,242,237,0.56)" fontFamily="DM Mono, monospace" fontSize="11" letterSpacing="1.6">
            01 / BEFORE · FRAGMENTED OPS
          </text>
          <text x="410" y="34" fill="#40ED82" fontFamily="DM Mono, monospace" fontSize="11" letterSpacing="1.6">
            02 / TRANSFORMATION LAYER
          </text>
          <text x="808" y="34" fill="rgba(236,242,237,0.88)" fontFamily="DM Mono, monospace" fontSize="11" letterSpacing="1.6">
            03 / AFTER · COMPOUNDING LEVERAGE
          </text>

          {[
            { y: 58, label: 'Ad-hoc chat prompts', sub: 'No shared context or standards' },
            { y: 126, label: 'Manual copy-paste ops', sub: 'Hours lost moving data across tools' },
            { y: 194, label: 'Siloed team knowledge', sub: 'Trapped in docs, Slack & heads' },
            { y: 262, label: 'Unverified outputs', sub: 'No guardrails or audit trail' },
          ].map((item, idx) => (
            <g key={idx}>
              <rect
                x="28"
                y={item.y}
                width="284"
                height="52"
                fill="#061E08"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <circle cx="46" cy={item.y + 26} r="3.5" fill="rgba(236,242,237,0.38)" />
              <text x="62" y={item.y + 23} fill="#F5F8F5" fontFamily="Host Grotesk, sans-serif" fontSize="13.5" fontWeight="500">
                {item.label}
              </text>
              <text x="62" y={item.y + 40} fill="rgba(236,242,237,0.54)" fontFamily="DM Mono, monospace" fontSize="10.5">
                {item.sub}
              </text>
              <path
                d={`M 312 ${item.y + 26} C 354 ${item.y + 26}, 362 186, 408 186`}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                className="svg-flow"
              />
            </g>
          ))}

          <rect
            x="408"
            y="58"
            width="304"
            height="256"
            fill="#041906"
            stroke="#40ED82"
            strokeWidth="1.2"
          />
          <path d="M408 72V58H422 M698 58H712V72 M712 300V314H698 M422 314H408V300" stroke="#40ED82" strokeWidth="2.5" />

          {[
            { y: 78, code: 'A', title: 'Workflow & Bottleneck Audit', sub: 'Rank highest-ROI ops, sales & eng tasks' },
            { y: 154, code: 'B', title: 'Grounded Agents + Guardrails', sub: 'Tool access, permissions, evals, logs' },
            { y: 230, code: 'C', title: 'Playbooks & Team Handover', sub: 'Runbooks, workshops, internal ownership' },
          ].map((step) => (
            <g key={step.code}>
              <rect
                x="426"
                y={step.y}
                width="268"
                height="62"
                fill="rgba(64,237,130,0.06)"
                stroke="rgba(64,237,130,0.34)"
                strokeWidth="1"
              />
              <rect x="438" y={step.y + 14} width="24" height="24" fill="#40ED82" />
              <text
                x="450"
                y={step.y + 30}
                textAnchor="middle"
                fill="#001301"
                fontFamily="DM Mono, monospace"
                fontSize="12"
                fontWeight="500"
              >
                {step.code}
              </text>
              <text x="474" y={step.y + 27} fill="#F5F8F5" fontFamily="Host Grotesk, sans-serif" fontSize="14" fontWeight="600">
                {step.title}
              </text>
              <text x="474" y={step.y + 45} fill="rgba(236,242,237,0.72)" fontFamily="DM Mono, monospace" fontSize="10">
                {step.sub}
              </text>
            </g>
          ))}

          {[
            { y: 58, label: 'Tool-connected agents', sub: 'CRM, docs, code & reporting wired in' },
            { y: 126, label: 'Automated daily workflows', sub: 'Repeatable pipelines running 24/7' },
            { y: 194, label: 'Human-in-the-loop safety', sub: 'Explicit approvals & clear audit logs' },
            { y: 262, label: 'Team-owned leverage', sub: 'Faster shipping without extra headcount' },
          ].map((item, idx) => (
            <g key={idx}>
              <path
                d={`M 712 186 C 758 186, 766 ${item.y + 26}, 808 ${item.y + 26}`}
                stroke="url(#mintBeam)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                className="svg-flow"
              />
              <rect
                x="808"
                y={item.y}
                width="284"
                height="52"
                fill="#061E08"
                stroke="rgba(64,237,130,0.36)"
                strokeWidth="1"
              />
              <circle cx="826" cy={item.y + 26} r="3.5" fill="#40ED82" />
              <text x="842" y={item.y + 23} fill="#F5F8F5" fontFamily="Host Grotesk, sans-serif" fontSize="13.5" fontWeight="600">
                {item.label}
              </text>
              <text x="842" y={item.y + 40} fill="rgba(236,242,237,0.68)" fontFamily="DM Mono, monospace" fontSize="10.5">
                {item.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Compact mobile architectural stack */}
      <div className="schematic-mobile">
        <div className="sm-stage">
          <div className="mono sm-label">01 / BEFORE · FRAGMENTED OPS</div>
          <p>Ad-hoc prompts, manual copy-paste ops, siloed knowledge, and unverified outputs.</p>
        </div>
        <div className="sm-arrow" aria-hidden="true">↓</div>
        <div className="sm-stage sm-stage-core">
          <div className="mono sm-label sm-label-mint">02 / TRANSFORMATION LAYER</div>
          <p>Workflow &amp; bottleneck audit → Grounded agents with guardrails → Playbooks &amp; handover.</p>
        </div>
        <div className="sm-arrow" aria-hidden="true">↓</div>
        <div className="sm-stage">
          <div className="mono sm-label">03 / AFTER · COMPOUNDING LEVERAGE</div>
          <p>Tool-connected internal agents, repeatable automated pipelines, and team-owned speed.</p>
        </div>
      </div>
    </div>
  );
}
