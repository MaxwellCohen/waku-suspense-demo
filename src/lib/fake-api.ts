import { useMemo } from 'react';

export class LoopLimitError extends Error {
  constructor(public calls: number, public reason: 'limit' | 'stop') {
    super(`fetchThing was called ${calls} times (${reason})`);
  }
}

export type Thing = { id: number | string; text: string };

export type Status = {
  counts: Record<string, number>;
  aborted: Record<string, number>; // calls cancelled through their AbortSignal
  stopped: boolean; // Stop was pressed
  capped: boolean; // some id reached `limit` calls
  stoppedAt: Record<string, number>; // counts at the moment Stop was pressed
};

// A fake async API that counts how often fetchThing() is called.
// The counter, the Stop flag and the cache live in this closure (module level), not in React,
// because React throws hooks and state away when a component suspends.
// Once an id has been called `limit` times, or after stop(), fetchThing returns ONE cached,
// already-rejected promise (a LoopLimitError) for that id. It must be the same object every time:
// a fresh rejected promise would suspend once more on each retry and loop in microtasks.
export function createFakeApi({ delayMs = 1500, limit = Infinity } = {}) {
  let status: Status = { counts: {}, aborted: {}, stopped: false, capped: false, stoppedAt: {} };
  let cache = new Map<number | string, Promise<Thing>>();
  const listeners = new Set<() => void>();
  // Listeners only touch the DOM (see Harness Counter). A React update here would re-render the
  // root while a component is suspended and distort the very thing the demos measure.
  const notify = () => queueMicrotask(() => listeners.forEach((l) => l()));
  let lastCall = 0;
  let idle: Promise<void> | null = null;
  // Server only: resolves once fetchThing has been quiet for longer than the delay, so the
  // "server: N" count is final. Cached, so every retry gets the same promise.
  function whenIdle(): Promise<void> {
    lastCall = Math.max(lastCall, Date.now());
    return (idle ??= new Promise((resolve) => {
      const tick = () => (Date.now() - lastCall > delayMs * 5 + 300 ? resolve() : void setTimeout(tick, 50));
      tick();
    }));
  }
  const make = (id: number | string, delay: number) => ({ id, text: `Thing #${id} loaded after ${delay}ms` });

  function fetchThing(id: number | string, delay = delayMs, signal?: AbortSignal): Promise<Thing> {
    lastCall = Date.now();
    const n = (status.counts[id] ?? 0) + 1;
    const capped = n >= limit;
    status = { ...status, counts: { ...status.counts, [id]: n }, capped: status.capped || capped };
    notify();
    if (status.stopped || capped) {
      let p = cache.get(id);
      if (!p) {
        const reason = status.stopped && !capped ? 'stop' : 'limit';
        p = Promise.reject(new LoopLimitError(reason === 'stop' ? (status.stoppedAt[id] ?? n) : n, reason));
        p.catch(() => {}); // not an unhandled rejection
        cache.set(id, p);
      }
      return p;
    }
    if (!signal) return new Promise((resolve) => setTimeout(() => resolve(make(id, delay)), delay));
    // Like fetch(): aborting rejects with an AbortError and the response never arrives.
    const p = new Promise<Thing>((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(timer);
        status = { ...status, aborted: { ...status.aborted, [id]: (status.aborted[id] ?? 0) + 1 } };
        notify();
        reject(new DOMException(`request for ${id} aborted`, 'AbortError'));
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', onAbort); // aborting a finished request does nothing
        resolve(make(id, delay));
      }, delay);
      signal.addEventListener('abort', onAbort, { once: true });
    });
    p.catch(() => {}); // a cancelled request nobody reads is not an unhandled rejection
    return p;
  }
  function stop() {
    status = { ...status, stopped: true, stoppedAt: status.counts };
    notify();
  }
  function reset() {
    status = { counts: {}, aborted: {}, stopped: false, capped: false, stoppedAt: {} };
    cache = new Map();
    idle = null;
    notify();
  }
  function subscribe(l: () => void) {
    listeners.add(l);
    return () => void listeners.delete(l);
  }
  const getStatus = () => status;
  return { fetchThing, reset, stop, subscribe, getStatus, whenIdle, delayMs, limit };
}
export type FakeApi = ReturnType<typeof createFakeApi>;

// 'pr': the pattern from the docs (useMemo). 'stock': simulates stock React, where the
// memo is thrown away on every retry, by making a new request on every render.
export type Mode = 'stock' | 'pr';
export function useThing(api: FakeApi, id: number, mode: Mode, extraDeps: unknown[] = [], delay?: number) {
  if (mode === 'stock') return api.fetchThing(id, delay);
  // eslint-disable-next-line react-hooks/rules-of-hooks -- mode never changes for a mounted component
  return useMemo(() => api.fetchThing(id, delay), [id, delay, ...extraDeps]);
}
