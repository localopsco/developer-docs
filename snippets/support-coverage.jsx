// Support matrix for /migrate-to-aws/compare: one row per option, a dot per channel and a bar for the fastest
// published response. Dots are 'full' (every plan), 'partial' (paid or Enterprise only) or 'none' (not offered).
export const SupportCoverageDiagram = () => {
  const channels = ['Email', 'Chat', 'Slack', 'Teams'];
  const options = [
    { name: 'LocalOps + AWS/GCP', c: 1, cover: ['full', 'full', 'partial', 'partial'], min: 15, cost: '$899/mo' },
    {
      name: 'Fly.io',
      c: 5,
      cover: ['partial', 'none', 'partial', 'none'],
      min: 15,
      cost: '$2,500+/mo',
      tag: 'emergencies',
    },
    { name: 'Railway', c: 3, cover: ['full', 'none', 'partial', 'none'], min: 60, cost: '$2,000+/mo' },
    { name: 'Cloudflare', c: 4, cover: ['full', 'partial', 'none', 'none'], min: 120, cost: 'Enterprise' },
    { name: 'Vercel', c: 2, cover: ['full', 'none', 'partial', 'none'], min: null, cost: 'Enterprise' },
  ];
  const word = { full: 'every plan', partial: 'paid or Enterprise plan', none: 'not offered' };
  const fmtMin = (m) => (m < 60 ? `${m} min` : `${m / 60} hour${m > 60 ? 's' : ''}`);
  const W = 600,
    L = 140,
    colW = 46,
    top = 30,
    rowH = 38,
    r = 8;
  const barX = L + channels.length * colW + 20,
    barMax = 110;
  // Log scale so 15 minutes and 2 hours both stay readable.
  const barW = (m) => 12 + (Math.log(m / 15) / Math.log(120 / 15)) * (barMax - 12);
  const H = top + options.length * rowH;

  return (
    <div className="lo-support">
      <style>{`
        .lo-support { --ink: #191919; --ink-2: #666666; --ink-3: #b3b3b3; --line: #e6e6e6; --surface: #ffffff;
          --s1: #257de0; --s2: #f47230; --s3: #00b894; --s4: #f2a600; --s5: #ee7fac; }
        .dark .lo-support { --ink: #efefef; --ink-2: #9c9c9c; --ink-3: #555a63; --line: #2a2d35; --surface: #0f1117;
          --s1: #338ced; --s2: #e76624; --s3: #00a888; --s4: #d28e05; --s5: #e24d8b; }
        .lo-support { margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
        .lo-support > svg { width: 100%; height: auto; display: block; }
        .lo-support .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin: 0 0 10px; color: var(--ink-2); font-size: 12px; line-height: 16px; }
        .lo-support .legend > span { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
        .lo-support .legend svg { display: block; flex: none; margin: 0 !important; }
      `}</style>
      <div className="legend">
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6" fill="var(--ink-2)" />
          </svg>
          Every plan
        </span>
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <path d="M7 1 A6 6 0 0 0 7 13 Z" fill="var(--ink-2)" />
            <circle cx="7" cy="7" r="6" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
          </svg>
          Paid or Enterprise plan
        </span>
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6" fill="none" stroke="var(--ink-3)" strokeWidth="1.5" strokeDasharray="2 2" />
          </svg>
          Not offered
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Support channels and fastest published response per platform"
      >
        {channels.map((ch, i) => (
          <text key={ch} x={L + i * colW + colW / 2} y={16} textAnchor="middle" fill="var(--ink-2)">
            {ch}
          </text>
        ))}
        <text x={barX} y={16} fill="var(--ink-2)">
          Fastest published response and price
        </text>
        {options.map((o, ri) => {
          const y = top + ri * rowH;
          const cy = y + rowH / 2;
          const col = `var(--s${o.c})`;
          return (
            <g key={o.name}>
              <line x1={0} x2={W} y1={y} y2={y} stroke="var(--line)" />
              <text x={0} y={cy + 4} fill="var(--ink)" fontWeight="600">
                {o.name}
              </text>
              {o.cover.map((st, i) => {
                const cx = L + i * colW + colW / 2;
                return (
                  <g key={i}>
                    <title>{`${o.name}, ${channels[i]}: ${word[st]}`}</title>
                    {st === 'full' && <circle cx={cx} cy={cy} r={r} fill={col} />}
                    {st === 'partial' && <path d={`M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z`} fill={col} />}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={st === 'none' ? 'var(--ink-3)' : col}
                      strokeWidth="1.5"
                      strokeDasharray={st === 'none' ? '2 2' : undefined}
                    />
                  </g>
                );
              })}
              {o.min ? (
                <g>
                  <title>{`${o.name}: ${fmtMin(o.min)}${o.tag ? ' for ' + o.tag : ''}, ${o.cost}`}</title>
                  <rect x={barX} y={cy - 7} width={barW(o.min)} height={14} rx="4" fill={col} />
                  <text x={barX + barW(o.min) + 8} y={cy + 4} fill="var(--ink)">
                    <tspan fontWeight="600">{fmtMin(o.min)}</tspan>
                    <tspan fill="var(--ink-2)">{`${o.tag ? ' for ' + o.tag : ''}, ${o.cost}`}</tspan>
                  </text>
                </g>
              ) : (
                <text x={barX} y={cy + 4} fill="var(--ink-2)">
                  Not published. Enterprise SLA only
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
