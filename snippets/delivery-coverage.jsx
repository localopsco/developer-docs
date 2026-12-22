// Delivery coverage for /migrate-to-aws/compare: one card per option, one circle per delivery path.
// A path is 'full' (filled), 'partial' (half filled) or 'none' (outline only).
export const DeliveryCoverageDiagram = () => {
  const paths = [
    { name: 'Multi-tenant SaaS', short: 'SaaS' },
    { name: 'Single tenant', short: 'Single tenant' },
    { name: 'BYOC distr.', short: 'BYOC distr.' },
    { name: 'Self-hosted distr.', short: 'Self-hosted distr.' },
  ];
  const options = [
    {
      key: 'localops',
      name: 'LocalOps + AWS/GCP',
      cover: ['full', 'full', 'full', 'full'],
      note: 'Every path, from one codebase',
    },
    {
      key: 'vercel',
      name: 'Vercel',
      cover: ['full', 'partial', 'none', 'none'],
      note: 'Single tenant is a separate project on shared infra',
    },
    {
      key: 'railway',
      name: 'Railway',
      cover: ['full', 'partial', 'none', 'none'],
      note: 'Single tenant is a separate project on shared infra',
    },
    {
      key: 'cloudflare',
      name: 'Cloudflare',
      cover: ['full', 'partial', 'none', 'none'],
      note: 'Single tenant is a separate Worker on shared infra',
    },
    {
      key: 'fly',
      name: 'Fly.io',
      cover: ['full', 'partial', 'none', 'none'],
      note: 'Single tenant is a separate app on shared infra',
    },
  ];
  const count = (c) => c.filter((s) => s === 'full').length;
  const Dot = ({ state, i }) => {
    const c = `var(--p${i + 1})`;
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        {state === 'full' && <circle cx="18" cy="18" r="15" fill={c} />}
        {state === 'partial' && <path d="M18 3 A15 15 0 0 0 18 33 Z" fill={c} />}
        <circle
          cx="18"
          cy="18"
          r="15"
          fill="none"
          stroke={state === 'none' ? 'var(--ink-3)' : c}
          strokeWidth="2"
          strokeDasharray={state === 'none' ? '3 3' : undefined}
        />
      </svg>
    );
  };
  const word = { full: 'Yes', partial: 'Partial', none: 'No' };

  return (
    <div className="lo-cover">
      <style>{`
        .lo-cover { --ink: #191919; --ink-2: #666666; --ink-3: #b3b3b3; --line: #e6e6e6;
          --p1: #257de0; --p2: #f47230; --p3: #00b894; --p4: #f2a600; }
        .dark .lo-cover { --ink: #efefef; --ink-2: #9c9c9c; --ink-3: #555a63; --line: #2a2d35;
          --p1: #338ced; --p2: #e76624; --p3: #00a888; --p4: #d28e05; }
        .lo-cover { margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
        .lo-cover .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
        .lo-cover .card { border: 1px solid var(--line); border-radius: 8px; padding: 12px;
          transition: background 160ms ease, border-color 160ms ease; }
        .lo-cover .card.v-localops:hover { background: linear-gradient(135deg, rgba(22,163,74,.20), rgba(7,201,131,.05)); border-color: rgba(22,163,74,.55); }
        .lo-cover .card.v-vercel:hover { background: linear-gradient(135deg, rgba(0,0,0,.12), rgba(0,0,0,.02)); border-color: rgba(0,0,0,.4); }
        .dark .lo-cover .card.v-vercel:hover { background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.03)); border-color: rgba(255,255,255,.45); }
        .lo-cover .card.v-railway:hover { background: linear-gradient(135deg, rgba(133,59,206,.20), rgba(192,73,200,.05)); border-color: rgba(133,59,206,.55); }
        .lo-cover .card.v-fly:hover { background: linear-gradient(135deg, rgba(124,58,237,.20), rgba(217,70,239,.05)); border-color: rgba(124,58,237,.55); }
        .lo-cover .card.v-cloudflare:hover { background: linear-gradient(135deg, rgba(243,128,32,.22), rgba(251,173,65,.06)); border-color: rgba(243,128,32,.6); }
        .lo-cover .top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
        .lo-cover .top b { font-size: 13px; }
        .lo-cover .top span { color: var(--ink-2); font-variant-numeric: tabular-nums; }
        .lo-cover .dots { display: grid; grid-template-columns: repeat(4, 1fr); text-align: center; }
        .lo-cover .dots div { display: flex; flex-direction: column; align-items: center; gap: 4px; line-height: 1.2; }
        .lo-cover .dots small { color: var(--ink-2); font-size: 11px; }
        .lo-cover .note { margin-top: 10px; color: var(--ink-2); }
        .lo-cover .legend { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin: 0 0 10px; color: var(--ink-2); font-size: 12px; line-height: 16px; }
        .lo-cover .legend > span { display: inline-flex; align-items: center; gap: 6px; margin: 0; }
        .lo-cover .legend svg, .lo-cover .legend .sw { display: block; flex: none; margin: 0 !important; }
      `}</style>
      <div className="legend">
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6" fill="var(--ink-2)" />
          </svg>
          Available
        </span>
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <path d="M7 1 A6 6 0 0 0 7 13 Z" fill="var(--ink-2)" />
            <circle cx="7" cy="7" r="6" fill="none" stroke="var(--ink-2)" strokeWidth="1.5" />
          </svg>
          Partial
        </span>
        <span>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6" fill="none" stroke="var(--ink-3)" strokeWidth="1.5" strokeDasharray="2 2" />
          </svg>
          Not available
        </span>
      </div>
      <div className="cards">
        {options.map((o) => (
          <div className={`card v-${o.key}`} key={o.name}>
            <div className="top">
              <b>{o.name}</b>
              <span>
                {count(o.cover)} of {paths.length} paths
              </span>
            </div>
            <div className="dots">
              {paths.map((p, i) => (
                <div key={p.name} title={`${p.name}: ${word[o.cover[i]]}`}>
                  <Dot state={o.cover[i]} i={i} />
                  {p.short}
                  <small>{word[o.cover[i]]}</small>
                </div>
              ))}
            </div>
            <div className="note">{o.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
