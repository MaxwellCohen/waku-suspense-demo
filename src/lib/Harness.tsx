'use client';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { FakeApi } from './fake-api';

const noop = () => () => {};
// Fizz (SSR) cannot reuse hooks across suspended attempts, so examples only render in the browser.
function ClientOnly({ children }: { children: ReactNode }) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  return mounted ? children : <p className="muted">Loading demo in the browser…</p>;
}

// Updates the DOM directly, not through React state: a React update on every fetch call would
// re-render the root while a component is suspended and distort what the demo measures.
function Counter({ api }: { api: FakeApi }) {
  const counts = useRef<HTMLSpanElement>(null);
  const stop = useRef<HTMLButtonElement>(null);
  const note = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const paint = () => {
      const { counts: c, stopped, capped } = api.getStatus();
      const entries = Object.entries(c);
      counts.current!.textContent = entries.length ? entries.map(([id, n]) => `id ${id}: ${n}`).join(' · ') : 'none yet';
      if (stop.current) stop.current.disabled = stopped || capped;
      const settled = stopped || capped;
      note.current!.hidden = !settled;
      note.current!.textContent =
        stopped && !capped
          ? 'Stopped: fetchThing now returns a cached promise, so the demo settles.'
          : `Settled only because fetchThing started returning a cached promise after ${api.limit} calls. Stock React would keep going.`;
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
      <p className="loop" data-testid="settled" ref={note} hidden />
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
      <div className="stage">{children(run)}</div>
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
