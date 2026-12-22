// 2x2 positioning map for /migrate-to-aws/compare: who the customers are (x) and how dynamic the workload is (y).
// Each platform is a circle placed where it fits best. Hover shows what it suits.
export const PlatformMapDiagram = () => {
  const [hover, setHover] = useState(null);
  const platforms = [
    {
      name: 'Vercel',
      x: 0.28,
      y: 0.3,
      color: 2,
      fit: 'Front ends, with functions for the dynamic parts',
      side: 'right',
    },
    {
      name: 'Cloudflare',
      x: 0.24,
      y: 0.56,
      color: 4,
      fit: 'Edge apps on Workers, Durable Objects and Containers',
      side: 'right',
    },
    { name: 'Railway', x: 0.34, y: 0.8, color: 3, fit: 'Long-running servers and databases', side: 'right' },
    { name: 'Fly.io', x: 0.16, y: 0.9, color: 5, fit: 'Long-running containers close to users', side: 'right' },
    { name: 'LocalOps + AWS/GCP', x: 0.8, y: 0.8, color: 1, fit: 'B2B apps that pass security reviews', side: 'left' },
  ];
  const quadrants = [
    { label: 'Consumer apps', x: 0, y: 1 },
    { label: 'B2B apps', x: 1, y: 1 },
    { label: 'Consumer sites', x: 0, y: 0 },
    { label: 'Business sites', x: 1, y: 0 },
  ];
  const W = 600,
    H = 400,
    L = 36,
    R = 12,
    T = 12,
    B = 36,
    r = 12;
  const pw = W - L - R,
    ph = H - T - B;
  const px = (v) => L + v * pw;
  const py = (v) => T + (1 - v) * ph;

  return (
    <div className="lo-map">
      <style>{`
        .lo-map { --surface: #ffffff; --ink: #191919; --ink-2: #666666; --grid: #d9d9d9; --tint: #f6f7f9;
          --s1: #257de0; --s2: #f47230; --s3: #00b894; --s4: #f2a600; --s5: #ee7fac;
          position: relative; margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
        .dark .lo-map { --surface: #0f1117; --ink: #efefef; --ink-2: #9c9c9c; --grid: #3a3d45; --tint: #161922;
          --s1: #338ced; --s2: #e76624; --s3: #00a888; --s4: #d28e05; --s5: #e24d8b; }
        .lo-map > svg { width: 100%; height: auto; display: block; overflow: visible; }
        .lo-map .tip { position: absolute; pointer-events: none; background: var(--surface); color: var(--ink);
          border: 1px solid var(--grid); border-radius: 6px; padding: 6px 10px; box-shadow: 0 4px 16px rgba(0,0,0,.12);
          white-space: nowrap; z-index: 5; transform: translate(-50%, calc(-100% - 18px)); }
        .lo-map .tip b { display: block; }
      `}</style>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Platforms placed by customer type and how dynamic the app is"
      >
        <rect x={px(0.5)} y={py(1)} width={pw / 2} height={ph / 2} fill="var(--tint)" />
        <rect x={L} y={T} width={pw} height={ph} fill="none" stroke="var(--grid)" />
        <line x1={px(0.5)} x2={px(0.5)} y1={T} y2={T + ph} stroke="var(--grid)" strokeDasharray="4 4" />
        <line x1={L} x2={L + pw} y1={py(0.5)} y2={py(0.5)} stroke="var(--grid)" strokeDasharray="4 4" />
        {quadrants.map((q) => (
          <text
            key={q.label}
            x={q.x ? L + pw - 10 : L + 10}
            y={q.y ? T + 20 : T + ph - 10}
            textAnchor={q.x ? 'end' : 'start'}
            fill="var(--ink-2)"
            fontSize="13"
            fontWeight="600"
          >
            {q.label}
          </text>
        ))}
        <text x={L} y={H - 10} fill="var(--ink-2)">
          Consumer
        </text>
        <text x={L + pw / 2} y={H - 10} textAnchor="middle" fill="var(--ink)" fontWeight="600">
          Who your customers are →
        </text>
        <text x={L + pw} y={H - 10} textAnchor="end" fill="var(--ink-2)">
          Business
        </text>
        <g transform={`translate(${L - 14}, ${T + ph}) rotate(-90)`}>
          <text x={0} y={0} fill="var(--ink-2)">
            Static
          </text>
          <text x={ph / 2} y={0} textAnchor="middle" fill="var(--ink)" fontWeight="600">
            How dynamic the app is →
          </text>
          <text x={ph} y={0} textAnchor="end" fill="var(--ink-2)">
            Dynamic
          </text>
        </g>
        {platforms.map((p, i) => {
          const cx = px(p.x),
            cy = py(p.y);
          const right = p.side === 'right';
          return (
            <g
              key={p.name}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: 'default' }}
            >
              <circle cx={cx} cy={cy} r={r + 10} fill="transparent" />
              <circle cx={cx} cy={cy} r={r} fill={`var(--s${p.color})`} stroke="var(--surface)" strokeWidth="2" />
              <text
                x={right ? cx + r + 8 : cx - r - 8}
                y={cy + 4}
                textAnchor={right ? 'start' : 'end'}
                fill="var(--ink)"
                fontSize="13"
                fontWeight={hover === i ? 700 : 500}
              >
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="tip"
          style={{
            left: `${(px(platforms[hover].x) / W) * 100}%`,
            top: `${(py(platforms[hover].y) / H) * 100}%`,
          }}
        >
          <b>{platforms[hover].name}</b>
          {platforms[hover].fit}
        </div>
      )}
    </div>
  );
};
