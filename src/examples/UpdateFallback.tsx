'use client';
import { Suspense, use, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Profile({ id }: { id: number }) {
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  return <p data-testid="result">✅ {data.text}</p>;
}

function Demo() {
  const [id, setId] = useState(1);
  return (
    <>
      <div className="row">
        {[1, 2, 3].map((n) => (
          // plain setState: no transition, so the boundary shows its fallback
          <button key={n} disabled={n === id} onClick={() => setId(n)}>
            Load #{n}
          </button>
        ))}
      </div>
      <Suspense fallback={<Loading />}>
        <Profile id={id} />
      </Suspense>
    </>
  );
}

export default function UpdateFallback() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
