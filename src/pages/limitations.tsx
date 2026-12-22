import { Link } from 'waku';

export default function Limitations() {
  return (
    <>
      <h1>Limitations</h1>
      <p>Three limitations are left.</p>
      <h2>Hydration makes one client request</h2>
      <p>
        When a page is server-rendered, the server fetches once. The browser cannot reuse the
        server&apos;s promise without the framework passing the server&apos;s data down, so it makes one
        request of its own while hydrating. After that it fetches once per id.
      </p>
      <p>
        See the live demo with both counts: <Link to={'/examples/hydration' as '/'}>9. Hydration</Link>.
      </p>
      <h2>Throwing a promise does not reuse values</h2>
      <p>
        Values are reused only for components that suspend by calling <code>use</code>. A component
        that throws a promise directly starts from scratch on retry, as it does today.
      </p>
      <h2>Compiled code can make a few more requests when updates overlap</h2>
      <p>
        With several updates in flight at once, React Compiler output can make slightly more
        requests than the same code written with <code>useMemo</code>: about 4% more in a stress
        test. The compiler&apos;s cache is restored from the attempt whose props and state match
        best, and each slot still checks its own deps.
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
