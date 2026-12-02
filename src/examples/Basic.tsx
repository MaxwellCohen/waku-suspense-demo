'use client';
import { Suspense, use, useMemo } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Profile({ id }: { id: number }) {
  // Without the PR this makes a new promise on every retry and never settles.
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  return <p data-testid="result">✅ {data.text}</p>;
}

export default function Basic() {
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
