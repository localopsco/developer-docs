// Observability coverage for /migrate-to-aws/compare: one bar per option, one segment per signal.
// A segment is 'free' (solid), 'paid' (striped: add-on or usage-billed), 'preview' (dashed) or 'none' (gray outline).
export const ObservabilityCoverageDiagram = () => {
  const signals = ['Metrics', 'Logs', 'Traces', 'Dashboards'];
  const options = [
    { name: 'LocalOps + AWS/GCP', c: 1, s: ['free', 'free', 'free', 'free'], where: 'Your VPC', yours: true },
    { name: 'Vercel', c: 2, s: ['free', 'paid', 'paid', 'free'], where: "Vercel's cloud" },
    { name: 'Railway', c: 3, s: ['free', 'free', 'preview', 'free'], where: "Railway's cloud" },
    { name: 'Cloudflare', c: 4, s: ['free', 'paid', 'paid', 'free'], where: "Cloudflare's cloud" },
    { name: 'Fly.io', c: 5, s: ['free', 'free', 'none', 'free'], where: "Fly.io's cloud" },
  ];
  const W = 600,
    L = 136,
    segW = 72,
    segGap = 3,
    top = 22,
    rowH = 26,
    rowGap = 10;
  const barEnd = L + signals.length * (segW + segGap) - segGap;
  const H = top + options.length * (rowH + rowGap);

  return (
    <div className="lo-obs">
      <style>{`
        .lo-obs { --ink: #191919; --ink-2: #666666; --surface: #ffffff;
          --s1: #257de0; --s2: #f47230; --s3: #00b894; --s4: #f2a600; --s5: #ee7fac; --ink-3: #c4c4c4; }
        .dark .lo-obs { --ink: #efefef; --ink-2: #9c9c9c; --surface: #0f1117;
          --s1: #338ced; --s2: #e76624; --s3: #00a888; --s4: #d28e05; --s5: #e24d8b; --ink-3: #4a4e57; }
        .lo-obs { margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
        .lo-obs > svg { width: 100%; height: auto; display: block; }
        .lo-obs .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin: 0 0 10px; color: var(--ink-2); font-size: 12px; line-height: 16px; }
        .lo-obs .legend > span { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
        .lo-obs .legend svg, .lo-obs .legend .sw { display: block; flex: none; margin: 0 !important; }
      `}</style>
      <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          {[1, 2, 3, 4, 5, 0].map((i) => (
            <pattern
              key={i}
              id={`lo-obs-stripe-${i}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill={i ? `var(--s${i})` : 'var(--ink-2)'} fillOpacity="0.15" />
              <line x1="0" y1="0" x2="0" y2="6" stroke={i ? `var(--s${i})` : 'var(--ink-2)'} strokeWidth="3" />
            </pattern>
          ))}
        </defs>
      </svg>
      <div className="legend">
        <span>
          <svg width="22" height="12">
            <rect width="22" height="12" rx="3" fill="var(--ink-2)" />
          </svg>
          Included
        </span>
        <span>
          <svg width="22" height="12">
            <rect width="22" height="12" rx="3" fill="url(#lo-obs-stripe-0)" />
          </svg>
          Paid add-on or usage-billed
        </span>
        <span>
          <svg width="22" height="12">
            <rect x="1" y="1" width="20" height="10" rx="3" fill="none" stroke="var(--ink-2)" strokeDasharray="3 2" />
          </svg>
          In preview
        </span>
        <span>
          <svg width="22" height="12">
            <rect x="1" y="1" width="20" height="10" rx="3" fill="none" stroke="var(--ink-3)" strokeDasharray="2 2" />
          </svg>
          Not available
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Observability coverage per platform">
        {signals.map((sig, i) => (
          <text key={sig} x={L + i * (segW + segGap) + segW / 2} y={12} textAnchor="middle" fill="var(--ink-2)">
            {sig}
          </text>
        ))}
        <text x={barEnd + 14} y={12} fill="var(--ink-2)">
          Data lives in
        </text>
        {options.map((o, r) => {
          const y = top + r * (rowH + rowGap);
          const col = `var(--s${o.c})`;
          return (
            <g key={o.name}>
              <text x={L - 10} y={y + rowH / 2 + 4} textAnchor="end" fill="var(--ink)" fontWeight="600">
                {o.name}
              </text>
              {o.s.map((st, i) => {
                const x = L + i * (segW + segGap);
                return (
                  <g key={i}>
                    <title>{`${o.name}, ${signals[i]}: ${
                      st === 'free'
                        ? 'included'
                        : st === 'paid'
                          ? 'paid add-on or usage-billed'
                          : st === 'preview'
                            ? 'in preview'
                            : 'not available'
                    }`}</title>
                    {st === 'free' && <rect x={x} y={y} width={segW} height={rowH} rx="4" fill={col} />}
                    {st === 'paid' && (
                      <rect x={x} y={y} width={segW} height={rowH} rx="4" fill={`url(#lo-obs-stripe-${o.c})`} />
                    )}
                    {st === 'none' && (
                      <rect
                        x={x + 0.75}
                        y={y + 0.75}
                        width={segW - 1.5}
                        height={rowH - 1.5}
                        rx="4"
                        fill="none"
                        stroke="var(--ink-3)"
                        strokeWidth="1.5"
                        strokeDasharray="2 2"
                      />
                    )}
                    {st === 'preview' && (
                      <rect
                        x={x + 0.75}
                        y={y + 0.75}
                        width={segW - 1.5}
                        height={rowH - 1.5}
                        rx="4"
                        fill="none"
                        stroke={col}
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                    )}
                  </g>
                );
              })}
              <text
                x={barEnd + 14}
                y={y + rowH / 2 + 4}
                fill={o.yours ? 'var(--ink)' : 'var(--ink-2)'}
                fontWeight={o.yours ? '600' : '400'}
              >
                {o.where}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
