// Cost charts for /migrate-to-aws/compare. 40 vCPU and 80 GB running 24/7 for 30 days, December 2026 list prices.
// `grows` scales 30% a year with compute (compute, memory, LocalOps platform fee).
// `flat` stays fixed (enterprise support, plan fees, minus the LocalOps free tier).

// Cumulative spend over 36 months, workload growing 30% a year. Hover shows every option at that month.
export const CostOverTimeChart = () => {
  const [hover, setHover] = useState(null);
  // Mintlify snippets cannot share helpers between exports, so each chart carries its own data and styles.
  const COST_OPTIONS = [
    { key: 'localops', name: 'LocalOps + AWS/GCP', grows: 1496, flat: 637, color: 1 },
    { key: 'vercel', name: 'Vercel', grows: 4297, flat: 4099, color: 2 },
    { key: 'railway', name: 'Railway', grows: 1600, flat: 6799, color: 3 },
    { key: 'cloudflare', name: 'Cloudflare (without support)', grows: 2887, flat: 5, color: 4 },
    { key: 'fly', name: 'Fly.io', grows: 1320, flat: 2500, color: 5 },
  ];
  const fmtK = (v) => '$' + Math.round(v / 1000) + 'k';
  const fmtUsd = (v) => '$' + Math.round(v).toLocaleString('en-US');
  const styles = (
    <style>{`
    .lo-viz { --surface: #ffffff; --ink: #191919; --ink-2: #666666; --grid: #e6e6e6;
      --s1: #257de0; --s2: #f47230; --s3: #00b894; --s4: #f2a600; --s5: #ee7fac; }
    .dark .lo-viz { --surface: #0f1117; --ink: #efefef; --ink-2: #9c9c9c; --grid: #2a2d35;
      --s1: #338ced; --s2: #e76624; --s3: #00a888; --s4: #d28e05; --s5: #e24d8b; }
    .lo-viz { position: relative; margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
    .lo-viz svg { width: 100%; height: auto; display: block; overflow: visible; }
    .lo-viz .tip { position: absolute; pointer-events: none; background: var(--surface); color: var(--ink);
      border: 1px solid var(--grid); border-radius: 6px; padding: 8px 10px; box-shadow: 0 4px 16px rgba(0,0,0,.12);
      white-space: nowrap; z-index: 5; }
    .lo-viz .tip-row { display: flex; align-items: center; gap: 6px; line-height: 1.6; }
    .lo-viz .tip-row b { margin-left: auto; padding-left: 12px; font-variant-numeric: tabular-nums; }
    .lo-viz .sw { width: 10px; height: 10px; border-radius: 2px; flex: none; }
    .lo-viz .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin: 0 0 10px; color: var(--ink-2); font-size: 12px; line-height: 16px; }
    .lo-viz .legend > span { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
    .lo-viz .legend svg, .lo-viz .legend .sw { display: block; flex: none; margin: 0 !important; }
    .lo-viz .legend .sw { width: 22px; height: 12px; border-radius: 3px; }
  `}</style>
  );
  const W = 600,
    H = 320,
    L = 48,
    R = 196,
    T = 12,
    B = 36;
  const pw = W - L - R,
    ph = H - T - B,
    months = 36,
    yMax = 400000;
  const g = Math.pow(1.3, 1 / 12);
  const cum = (grows, flat) => {
    const out = [0];
    let s = 0;
    for (let m = 0; m < months; m++) {
      s += grows * Math.pow(g, m) + flat;
      out.push(s);
    }
    return out;
  };
  const series = COST_OPTIONS.map((o) => ({
    ...o,
    low: cum(o.grows, o.flat),
    high: o.growsHigh ? cum(o.growsHigh, o.flat) : null,
  }));
  const x = (m) => L + (m / months) * pw;
  const y = (v) => T + ph - (v / yMax) * ph;
  const path = (pts) => pts.map((v, m) => (m ? 'L' : 'M') + x(m).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const band = (lo, hi) =>
    path(hi) +
    ' ' +
    lo
      .slice()
      .reverse()
      .map((v, i) => 'L' + x(months - i).toFixed(1) + ' ' + y(v).toFixed(1))
      .join(' ') +
    ' Z';

  const labels = [];
  series.forEach((s) => {
    if (s.high) {
      labels.push({ v: s.high[months], text: s.name + ', CPUs busy', c: s.color });
      labels.push({ v: s.low[months], text: s.name + ', 25% busy', c: s.color });
    } else labels.push({ v: s.low[months], text: s.name, c: s.color });
  });

  // Nudge end labels apart so close totals stay readable.
  labels.forEach((l) => (l.ly = y(l.v)));
  labels.sort((p, q) => p.ly - q.ly);
  labels.forEach((l, i) => {
    if (i && l.ly - labels[i - 1].ly < 14) l.ly = labels[i - 1].ly + 14;
  });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const m = Math.max(0, Math.min(months, Math.round(((px - L) / pw) * months)));
    setHover({ m, left: (x(m) / W) * 100 });
  };

  return (
    <div className="lo-viz">
      {styles}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Total spend over 36 months for each option">
        {[0, 100000, 200000, 300000, 400000].map((v) => (
          <g key={v}>
            <line x1={L} x2={L + pw} y1={y(v)} y2={y(v)} stroke="var(--grid)" strokeWidth="1" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fill="var(--ink-2)">
              {fmtK(v)}
            </text>
          </g>
        ))}
        {[0, 12, 24, 36].map((m) => (
          <text key={m} x={x(m)} y={H - 12} textAnchor="middle" fill="var(--ink-2)">
            {m ? 'Year ' + m / 12 : 'Start'}
          </text>
        ))}
        {series.map(
          (s) =>
            s.high && <path key={s.key + 'band'} d={band(s.low, s.high)} fill={`var(--s${s.color})`} opacity="0.18" />,
        )}
        {series.map((s) => (
          <g key={s.key}>
            <path d={path(s.low)} fill="none" stroke={`var(--s${s.color})`} strokeWidth="2" strokeLinejoin="round" />
            {s.high && (
              <path d={path(s.high)} fill="none" stroke={`var(--s${s.color})`} strokeWidth="2" strokeLinejoin="round" />
            )}
          </g>
        ))}
        {labels.map((l) => (
          <g key={l.text}>
            <circle cx={x(months)} cy={y(l.v)} r="4" fill={`var(--s${l.c})`} stroke="var(--surface)" strokeWidth="2" />
            <text x={x(months) + 10} y={l.ly + 4} fill="var(--ink)">
              {l.text}
            </text>
          </g>
        ))}
        {hover && (
          <line
            x1={x(hover.m)}
            x2={x(hover.m)}
            y1={T}
            y2={T + ph}
            stroke="var(--ink-2)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}
        <rect
          x={L}
          y={T}
          width={pw}
          height={ph}
          fill="transparent"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
        />
      </svg>
      {hover && (
        <div
          className="tip"
          style={{
            top: 8,
            left: hover.left > 50 ? 'auto' : `calc(${hover.left}% + 12px)`,
            right: hover.left > 50 ? `calc(${100 - hover.left}% + 12px)` : 'auto',
          }}
        >
          <div style={{ color: 'var(--ink-2)', marginBottom: 4 }}>Total after {hover.m} months</div>
          {series
            .slice()
            .sort((a, b) => (b.high || b.low)[hover.m] - (a.high || a.low)[hover.m])
            .map((s) => (
              <div className="tip-row" key={s.key}>
                <span className="sw" style={{ background: `var(--s${s.color})` }} />
                {s.name}
                <b>{s.high ? fmtUsd(s.low[hover.m]) + ' to ' + fmtUsd(s.high[hover.m]) : fmtUsd(s.low[hover.m])}</b>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

// This month's bill per option, split into what grows with compute and what is support and people.
export const MonthlyBreakdownChart = () => {
  const [hover, setHover] = useState(null);
  // Mintlify snippets cannot share helpers between exports, so each chart carries its own data and styles.
  const COST_OPTIONS = [
    { key: 'localops', name: 'LocalOps + AWS/GCP', grows: 1496, flat: 637, color: 1 },
    { key: 'vercel', name: 'Vercel', grows: 4297, flat: 4099, color: 2 },
    { key: 'railway', name: 'Railway', grows: 1600, flat: 6799, color: 3 },
    { key: 'cloudflare', name: 'Cloudflare', grows: 2887, flat: 5, color: 4 },
    { key: 'fly', name: 'Fly.io', grows: 1320, flat: 2500, color: 5 },
  ];
  const fmtK = (v) => '$' + Math.round(v / 1000) + 'k';
  const fmtUsd = (v) => '$' + Math.round(v).toLocaleString('en-US');
  const styles = (
    <style>{`
    .lo-viz { --surface: #ffffff; --ink: #191919; --ink-2: #666666; --grid: #e6e6e6;
      --s1: #257de0; --s2: #f47230; --s3: #00b894; --s4: #f2a600; --s5: #ee7fac; }
    .dark .lo-viz { --surface: #0f1117; --ink: #efefef; --ink-2: #9c9c9c; --grid: #2a2d35;
      --s1: #338ced; --s2: #e76624; --s3: #00a888; --s4: #d28e05; --s5: #e24d8b; }
    .lo-viz { position: relative; margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
    .lo-viz svg { width: 100%; height: auto; display: block; overflow: visible; }
    .lo-viz .tip { position: absolute; pointer-events: none; background: var(--surface); color: var(--ink);
      border: 1px solid var(--grid); border-radius: 6px; padding: 8px 10px; box-shadow: 0 4px 16px rgba(0,0,0,.12);
      white-space: nowrap; z-index: 5; }
    .lo-viz .tip-row { display: flex; align-items: center; gap: 6px; line-height: 1.6; }
    .lo-viz .tip-row b { margin-left: auto; padding-left: 12px; font-variant-numeric: tabular-nums; }
    .lo-viz .sw { width: 10px; height: 10px; border-radius: 2px; flex: none; }
    .lo-viz .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin: 0 0 10px; color: var(--ink-2); font-size: 12px; line-height: 16px; }
    .lo-viz .legend > span { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
    .lo-viz .legend svg, .lo-viz .legend .sw { display: block; flex: none; margin: 0 !important; }
    .lo-viz .legend .sw { width: 22px; height: 12px; border-radius: 3px; }
  `}</style>
  );
  const rows = [
    { key: 'railway', parts: [1600, 6799] },
    { key: 'vercel', parts: [4297, 4099] },
    { key: 'fly', parts: [1320, 2500] },
    { key: 'cloudflare', parts: [2892, 0], est: [0.3, 0.35], note: 'Support has no published price' },
    { key: 'localops', parts: [1234, 899] },
  ].map((r) => ({ ...r, ...COST_OPTIONS.find((o) => o.key === r.key) }));
  const partNames = ['Compute, memory and platform fee', 'Enterprise support', 'Support, assumed 30 to 35%'];
  const W = 600,
    L = 130,
    R = 64,
    rowH = 34,
    barH = 18,
    T = 4;
  const H = T + rows.length * rowH,
    pw = W - L - R,
    max = 9000;
  const w = (v) => (v / max) * pw;

  return (
    <div className="lo-viz">
      {styles}
      <div className="legend">
        <span>
          <span className="sw" style={{ background: 'var(--ink-2)' }} />
          {partNames[0]}
        </span>
        <span>
          <span className="sw" style={{ background: 'var(--ink-2)', opacity: 0.35 }} />
          {partNames[1]}
        </span>
        <span>
          <span className="sw" style={{ background: 'transparent', border: '1.5px dashed var(--ink-2)' }} />
          {partNames[2]}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Monthly cost per option, split by cost type">
        {rows.map((r, i) => {
          const yy = T + i * rowH + (rowH - barH) / 2;
          const a = w(r.parts[0]),
            b = w(r.parts[1]);
          const total = r.parts[0] + r.parts[1];
          // Assumed support range for options with no published price: solid gray to the low end, dashed to the high end.
          const lo = r.est ? r.parts[0] * r.est[0] : 0,
            hi = r.est ? r.parts[0] * r.est[1] : 0;
          const end = L + a + (r.est ? w(hi) : b);
          return (
            <g key={r.key}>
              <text x={L - 10} y={yy + barH / 2 + 4} textAnchor="end" fill="var(--ink)">
                {r.name}
              </text>
              <rect
                x={L}
                y={yy}
                width={a}
                height={barH}
                fill={`var(--s${r.color})`}
                onMouseEnter={() => setHover({ i, p: 0 })}
                onMouseLeave={() => setHover(null)}
              />
              <rect
                x={L + a + 2}
                y={yy}
                width={Math.max(b - 2, 0)}
                height={barH}
                rx="4"
                fill={`var(--s${r.color})`}
                opacity="0.35"
                onMouseEnter={() => setHover({ i, p: 1 })}
                onMouseLeave={() => setHover(null)}
              />
              {r.est && (
                <g onMouseEnter={() => setHover({ i, p: 2 })} onMouseLeave={() => setHover(null)}>
                  <rect x={L + a + 2} y={yy} width={w(lo) - 2} height={barH} fill="var(--ink-2)" opacity="0.3" />
                  <rect
                    x={L + a + 2}
                    y={yy + 0.75}
                    width={w(hi) - 2.75}
                    height={barH - 1.5}
                    rx="4"
                    fill="none"
                    stroke="var(--ink-2)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </g>
              )}
              <text x={end + 8} y={yy + barH / 2 + 4} fill="var(--ink)" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {r.est ? `${fmtUsd(total + lo)} to ${fmtUsd(total + hi)}` : fmtUsd(total)}
                {r.note ? '*' : ''}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{ color: 'var(--ink-2)', marginTop: 6 }}>
        * Cloudflare support has no published price. The dashed gray bar assumes 30 to 35% of the compute bill.
      </div>
      {hover && (
        <div className="tip" style={{ top: T + hover.i * rowH + rowH + 4, left: (L / W) * 100 + '%' }}>
          <div className="tip-row">
            <span className="sw" style={{ background: `var(--s${rows[hover.i].color})` }} />
            {rows[hover.i].name}
          </div>
          <div className="tip-row">
            {partNames[hover.p]}
            <b>
              {hover.p === 2
                ? `${fmtUsd(rows[hover.i].parts[0] * rows[hover.i].est[0])} to ${fmtUsd(rows[hover.i].parts[0] * rows[hover.i].est[1])}`
                : fmtUsd(rows[hover.i].parts[hover.p])}
            </b>
          </div>
          {rows[hover.i].note && <div style={{ color: 'var(--ink-2)' }}>{rows[hover.i].note}</div>}
        </div>
      )}
    </div>
  );
};
