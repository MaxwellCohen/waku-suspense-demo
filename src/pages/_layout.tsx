import type { ReactNode } from 'react';
import { Link } from 'waku';
import '../styles.css';
import { examples } from '../lib/examples';

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <title>Suspended memo reuse demo</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <nav>
        <Link to="/" className="brand">Suspended memo reuse</Link>
        {examples.map((e) => (
          <Link key={e.slug} to={`/examples/${e.slug}` as '/'}>{e.title}</Link>
        ))}
        <hr />
        <Link to="/without-the-pr">Without the PR</Link>
        <Link to="/limitations">Limitations</Link>
        <Link to="/results">Results</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
