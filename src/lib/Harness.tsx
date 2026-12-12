'use client';
import { Component, Suspense, use, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { LoopLimitError, type FakeApi, type Status } from './fake-api';

// "id 1: 2" for numeric ids, '"ab": 1 (1 cancelled)' for string keys such as search queries.
function formatCounts({ counts, aborted }: Status) {
  return Object.entries(counts)
    .map(([id, n]) => `${/^\d+$/.test(id) ? `id ${id}` : `"${id}"`}: ${n}${aborted[id] ? ` (${aborted[id]} cancelled)` : ''}`)
    .join(' · ');
}

const noop = () => () => {};
// Used for the stock-React simulations: on the server they would loop (up to the 1000-call limit).
function ClientOnly({ children }: { children: ReactNode }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  return mounted ? children : <p className="muted">Loading demo in the browser…</p>;
}

// Updates the DOM directly, not through React state: a React update on every fetch call would
// re-render the root while a component is suspended and distort what the demo measures.
// Catches the LoopLimitError that a capped fake API throws; any other error shows its message.
class LimitBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <p className="loop" data-testid="gave-up">
        {error instanceof LoopLimitError
          ? error.reason === 'limit'
            ? `Gave up after ${error.calls} requests (rejected on purpose). Stock React would keep requesting forever.`
            : `Stopped after ${error.calls} requests. Stock React would keep requesting forever.`
          : `Error: ${error.message}`}
      </p>
    );
  }
}

// Server-rendered text with the number of fetch calls the server made. The client keeps the
// server's text as is (suppressHydrationWarning + empty innerHTML on the client).
function ServerCount({ api }: { api: FakeApi }) {
  if (typeof window !== 'undefined') return <span suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />;
  use(api.whenIdle());
  const text = formatCounts(api.getStatus()) || 'none (not rendered on the server)';
  return <span data-testid="server-counts" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: text }} />;
}

function Counter({ api, server }: { api: FakeApi; server: boolean }) {
  const counts = useRef<HTMLSpanElement>(null);
  const stop = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const paint = () => {
      const status = api.getStatus();
      const { stopped, capped } = status;
      counts.current!.textContent = formatCounts(status) || 'none yet';
      if (stop.current) stop.current.disabled = stopped || capped;
    };
    paint();
    return api.subscribe(paint);
  }, [api]);
  return (
    <div className="counter" data-testid="counter">
      <strong>fetch calls</strong> client: <span data-testid="counts" ref={counts}>none yet</span>
      {server && (
        <>
          {' '}· server:{' '}
          <Suspense fallback="…">
            <ServerCount api={api} />
          </Suspense>
        </>
      )}
      <span className="muted"> (fake delay {api.delayMs}ms)</span>
      {Number.isFinite(api.limit) && (
        <>
          {' '}
          <button ref={stop} onClick={api.stop} data-testid="stop">Stop</button>
        </>
      )}
    </div>
  );
}

export function Harness({
  api,
  children,
}: {
  api: FakeApi;
  children: (run: number) => ReactNode;
}) {
  const [run, setRun] = useState(0);
  // demos with a call limit are stock simulations: browser only
  const clientOnly = Number.isFinite(api.limit);
  if (typeof window === 'undefined' && !clientOnly) api.reset(); // fresh server count per render
  const body = (
    <>
      <Counter api={api} server={!clientOnly} />
      <div className="stage">
        <LimitBoundary key={run}>{children(run)}</LimitBoundary>
      </div>
      <button
        onClick={() => {
          api.reset();
          setRun((r) => r + 1);
        }}
      >
        Run again
      </button>
    </>
  );
  return clientOnly ? <ClientOnly>{body}</ClientOnly> : body;
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return <p className="loading" data-testid="fallback">⏳ {label}</p>;
}
