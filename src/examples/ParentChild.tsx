'use client';
import { Suspense, use, useMemo } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Child({ promise }: { promise: ReturnType<typeof api.fetchThing> }) {
  const data = use(promise); // the child suspends...
  return <p data-testid="result">✅ {data.text}</p>;
}

function Parent({ id }: { id: number }) {
  // ...but the parent made the promise. Its hooks are saved too.
  const promise = useMemo(() => api.fetchThing(id), [id]);
  return <Child promise={promise} />;
}

export default function ParentChild() {
  return (
    <Harness api={api}>
      {(run) => (
        <Suspense key={run} fallback={<Loading />}>
          <Parent id={1} />
        </Suspense>
      )}
    </Harness>
  );
}
