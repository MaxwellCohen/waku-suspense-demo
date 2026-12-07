'use client';
import { Activity, Suspense, use, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Profile() {
  const promise = useMemo(() => api.fetchThing(1), []);
  const data = use(promise);
  return <p data-testid="result">✅ {data.text}</p>;
}

function Demo() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow((s) => !s)} data-testid="toggle">{show ? 'Hide' : 'Show'}</button>
      <p className="muted small">
        The fetch starts while the outer Activity is hidden. The inner one is always visible. Show reuses the fetch.
      </p>
      <Suspense fallback={<Loading />}>
        <Activity mode={show ? 'visible' : 'hidden'}>
          <Activity mode="visible">
            <Profile />
          </Activity>
        </Activity>
      </Suspense>
    </>
  );
}

export default function NestedActivity() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
