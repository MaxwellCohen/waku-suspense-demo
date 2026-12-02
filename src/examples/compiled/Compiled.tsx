'use client';
import { Suspense, use } from 'react';
import { createFakeApi } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const api = createFakeApi();
const { fetchThing } = api;

// No useMemo here. React Compiler memoizes the fetchThing() call.
function Profile() {
  const data = use(fetchThing(1));
  return <p data-testid="result">✅ {data.text}</p>;
}

export default function Compiled() {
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
