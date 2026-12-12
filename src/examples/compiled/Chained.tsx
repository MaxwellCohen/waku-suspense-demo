'use client';
import { Suspense, use } from 'react';
import { createFakeApi } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const api = createFakeApi();
const { fetchThing } = api;

// The second request depends on the result of the first. The retry after the
// first one resolves reuses the saved cache, then suspends on the second, and
// saves again. Each id is fetched once.
function Profile() {
  const first = use(fetchThing(1));
  const second = use(fetchThing(Number(first.id) + 10));
  return (
    <p data-testid="result">
      ✅ {first.text}, then {second.text}
    </p>
  );
}

export default function Chained() {
  return (
    <Harness api={api}>
      {(run) => (
        <Suspense key={run} fallback={<Loading />}>
          <Profile />
        </Suspense>
      )}
    </Harness>
  );
}
