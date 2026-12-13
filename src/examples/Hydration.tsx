'use client';
import { Suspense, use, useEffect, useId, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Profile({ id }: { id: number }) {
  const resultId = useId();
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  const buttonId = useId();
  const [clicks, setClicks] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <div>
      <p id={resultId} data-testid="result">✅ {data.text}</p>
      <button id={buttonId} aria-describedby={resultId} onClick={() => setClicks((c) => c + 1)} data-testid="click">
        Clicked {clicks} times
      </button>{' '}
      <span className="muted" data-testid="hydrated">hydrated: {hydrated ? 'yes' : 'no'}</span>
      <p className="muted" data-testid="ids">
        IDs before and after suspension: {resultId} and {buttonId}
        {resultId === buttonId ? ' (duplicate)' : ' (distinct)'}
      </p>
    </div>
  );
}

export default function Hydration() {
  return (
    <Harness api={api}>
      {(run) => (
        <Suspense key={run} fallback={<Loading />}>
          <Profile id={1} />
        </Suspense>
      )}
    </Harness>
  );
}
