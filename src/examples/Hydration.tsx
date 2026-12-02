'use client';
import { Suspense, use, useEffect, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Profile({ id }: { id: number }) {
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  const [clicks, setClicks] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (
    <div>
      <p data-testid="result">✅ {data.text}</p>
      <button onClick={() => setClicks((c) => c + 1)} data-testid="click">
        Clicked {clicks} times
      </button>{' '}
      <span className="muted" data-testid="hydrated">hydrated: {hydrated ? 'yes' : 'no'}</span>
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
