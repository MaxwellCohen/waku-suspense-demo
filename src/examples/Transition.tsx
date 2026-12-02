'use client';
import { Suspense, use, useMemo, useState, useTransition } from 'react';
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
  const [pending, startTransition] = useTransition();
  return (
    <>
      <div className="row">
        {[1, 2, 3].map((n) => (
          <button key={n} disabled={n === id} onClick={() => startTransition(() => setId(n))}>
            Load #{n}
          </button>
        ))}
        <span className="muted" data-testid="pending">{pending ? 'transition pending (old content stays)…' : ''}</span>
      </div>
      <Suspense fallback={<Loading />}>
        <Profile id={id} />
      </Suspense>
    </>
  );
}

export default function Transition() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
