'use client';
import { Suspense, use, useCallback, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();
const callbacksSeen = new Set<unknown>(); // every callback identity created, incl. suspended attempts

function Counter() {
  const [count, setCount] = useState(0);
  // created in the attempt that suspends; reused after commit
  const inc = useCallback(() => setCount((c) => c + 1), []);
  callbacksSeen.add(inc);
  const promise = useMemo(() => api.fetchThing(1), []);
  const data = use(promise);
  return (
    <div>
      <p>{data.text}</p>
      <button onClick={inc} data-testid="inc">Clicked {count} times</button>
      <p className="muted" data-testid="result">distinct callbacks across all attempts: {callbacksSeen.size}</p>
    </div>
  );
}

export default function StateCallback() {
  return (
    <Harness api={api}>
      {(run) => {
        callbacksSeen.clear();
        return (
          <Suspense key={run} fallback={<Loading />}>
            <Counter />
          </Suspense>
        );
      }}
    </Harness>
  );
}
