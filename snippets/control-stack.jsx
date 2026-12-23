// Two-stack diagram for /compare: who controls each layer, LocalOps + AWS vs the PaaS options.
export const ControlStackDiagram = () => {
  const layers = [
    'App code and config',
    'Runtime and limits',
    'Databases and data',
    'Network (VPC)',
    'IAM, keys, audit',
    'Cloud account',
  ];
  const stacks = [
    {
      name: 'LocalOps + your AWS/GCP account',
      owner: (i) => (i >= 1 ? 'Managed' : 'You'),
      caption: 'All 6 layers in your cloud account',
    },
    {
      name: 'Vercel, Railway, Cloudflare, Fly.io',
      owner: (i) => (i === 0 ? 'You' : 'Vendor'),
      caption: 'Only your code is yours',
    },
  ];
  const W = 600,
    colW = 280,
    gap = 40,
    top = 30,
    rowH = 32,
    rowGap = 4;
  const H = top + layers.length * (rowH + rowGap) + 24;

  return (
    <div className="lo-cake">
      <style>{`
        .lo-cake { --ink: #191919; --ink-2: #666666; --you: #257de0; --vendor: #ededed; }
        .dark .lo-cake { --ink: #efefef; --ink-2: #9c9c9c; --you: #338ced; --vendor: #23262e; }
        .lo-cake { margin: 1.25rem 0; font-size: 12px; color: var(--ink); }
        .lo-cake svg { width: 100%; height: auto; display: block; }
      `}</style>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Who controls each layer of the stack">
        {stacks.map((st, ci) => {
          const x = ci * (colW + gap);
          return (
            <g key={st.name}>
              <text x={x + colW / 2} y={16} textAnchor="middle" fill="var(--ink)" fontSize="13" fontWeight="600">
                {st.name}
              </text>
              {layers.map((name, li) => {
                const y = top + li * (rowH + rowGap);
                const who = st.owner(li);
                const yours = who !== 'Vendor';
                const managed = who === 'Managed';
                return (
                  <g key={name}>
                    <rect
                      x={x}
                      y={y}
                      width={colW}
                      height={rowH}
                      rx="4"
                      fill={yours && !managed ? 'var(--you)' : 'var(--vendor)'}
                      fillOpacity={yours && !managed ? 0.3 : 1}
                    />
                    {yours && <rect x={x} y={y} width="4" height={rowH} rx="1" fill="var(--you)" />}
                    <text x={x + 14} y={y + rowH / 2 + 4} fill={yours ? 'var(--ink)' : 'var(--ink-2)'}>
                      {name}
                    </text>
                    <text
                      x={x + colW - 12}
                      y={y + rowH / 2 + 4}
                      textAnchor="end"
                      fill={yours ? 'var(--ink)' : 'var(--ink-2)'}
                      fontWeight={yours ? '600' : '400'}
                    >
                      {who}
                    </text>
                  </g>
                );
              })}
              <text x={x + colW / 2} y={H - 4} textAnchor="middle" fill="var(--ink-2)">
                {st.caption}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
