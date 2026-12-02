'use client';
import { Suspense, use, useMemo } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Item({ id }: { id: number }) {
  const promise = useMemo(() => api.fetchThing(id, 500 * id), [id]);
  const data = use(promise);
  return <li data-testid="result">✅ {data.text}</li>;
}

export default function Siblings() {
  return (
    <Harness api={api}>
      {(run) => (
        <ul key={run} className="list">
          {[1, 2, 3, 4, 5].map((id) => (
            <Suspense key={id} fallback={<li><Loading label={`Item ${id}…`} /></li>}>
              <Item id={id} />
            </Suspense>
          ))}
        </ul>
      )}
    </Harness>
  );
}
