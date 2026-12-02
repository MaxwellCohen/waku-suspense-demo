import type { ReactNode } from 'react';
import { Compare } from './Compare';
import StockSim from './StockSim';
import { examples } from './examples';

export function ExampleFrame({
  slug,
  source,
  stock,
  left,
  note,
  children,
}: {
  slug: (typeof examples)[number]['slug'];
  source: string;
  stock?: 'basic' | 'parent-child' | 'siblings';
  left?: ReactNode;
  note?: string;
  children: ReactNode;
}) {
  const ex = examples.find((e) => e.slug === slug)!;
  return (
    <>
      <h1>{ex.title}</h1>
      <p>{ex.blurb}</p>
      <Compare left={left ?? <StockSim variant={stock ?? 'basic'} />} right={children} />
      <p className="muted small">
        Left: simulated. Stock React throws the hooks away on each retry, so the request is remade
        every time; each retry waits a few ms so the page stays responsive. Press Stop, or wait for 1000 calls: then fetchThing rejects on purpose and the demo shows an error box.
        {note ? ` ${note}` : ''}
      </p>
      <p className="muted small">
        Counters: <em>client</em> counts calls in the browser. <em>server</em> counts calls made while
        server-rendering this page (in the production build that happens at build time). The
        stock side is browser only.
      </p>
      <h2>Source</h2>
      <pre><code>{source}</code></pre>
    </>
  );
}
