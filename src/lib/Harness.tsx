'use client';
import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { LoopLimitError, type FakeApi } from './fake-api';

const noop = () => () => {};
// Fizz (SSR) cannot reuse hooks across suspended attempts, so examples only render in the browser.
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

function Counter({ api }: { api: FakeApi }) {
  const counts = useRef<HTMLSpanElement>(null);
  const stop = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const paint = () => {
      const { counts: c, stopped, capped } = api.getStatus();
      const entries = Object.entries(c);
      counts.current!.textContent = entries.length ? entries.map(([id, n]) => `id ${id}: ${n}`).join(' · ') : 'none yet';
      if (stop.current) stop.current.disabled = stopped || capped;
    };
    paint();
    return api.subscribe(paint);
  }, [api]);
  return (
    <div className="counter" data-testid="counter">
      <strong>fetch calls:</strong> <span data-testid="counts" ref={counts}>none yet</span>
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
  return (
    <ClientOnly>
      <Counter api={api} />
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
    </ClientOnly>
  );
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return <p className="loading" data-testid="fallback">⏳ {label}</p>;
}
