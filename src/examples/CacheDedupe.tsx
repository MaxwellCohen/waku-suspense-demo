'use client';
import { Suspense, cache, use } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

// cache() on the client: calls with the same arguments during a render share
// one result. Neither component memoizes anything itself.
const getThing = cache((id: number) => api.fetchThing(id));

function Title() {
  const data = use(getThing(1));
  return <h3 data-testid="result">✅ {data.text}</h3>;
}

function Details() {
  const data = use(getThing(1)); // same id, same promise
  return <p data-testid="result">Also read here: {data.text}</p>;
}

export default function CacheDedupe() {
  return (
    <Harness api={api}>
      {(run) => (
        <Suspense key={run} fallback={<Loading />}>
          <Title />
          <Details />
        </Suspense>
      )}
    </Harness>
  );
}
