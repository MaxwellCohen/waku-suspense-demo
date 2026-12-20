import { Link } from 'waku';

export default function Limitations() {
  return (
    <>
      <h1>Limitations</h1>
      <p>Two limitations are left.</p>
      <h2>Hydration makes one client request</h2>
      <p>
        When a page is server-rendered, the server fetches once. The browser cannot reuse the
        server&apos;s promise without the framework passing the server&apos;s data down, so it makes one
        request of its own while hydrating. After that it fetches once per id.
      </p>
      <p>
        See the live demo with both counts: <Link to={'/examples/hydration' as '/'}>9. Hydration</Link>.
      </p>
      <h2>Context changes and the compiler cache</h2>
      <p>
        A context change does not by itself stop a saved compiler cache from being reused. Each
        cache slot is still guarded by its own deps.
      </p>
      <p className="muted small">
        Earlier versions of the PR also listed hidden Activity, keyed items that move, server
        rendering, <code>setState</code> during render, and compiled updates in different lanes. They
        now work and are examples.
      </p>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
