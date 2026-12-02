'use client';
import { Activity, Suspense, use, useState } from 'react';
import { createFakeApi, useThing, type Mode } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const apis = { stock: createFakeApi({ delayMs: 20, limit: 1000 }), pr: createFakeApi({ delayMs: 500, limit: 1000 }) };

function Profile({ mode }: { mode: Mode }) {
  const data = use(useThing(apis[mode], 1, mode));
  return <p>✅ {data.text}</p>;
}

function Demo({ mode }: { mode: Mode }) {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'}</button>
        {/* the boundary is outside the Activity, none inside it */}
        <Suspense fallback={<Loading />}>
          <Activity mode={show ? 'visible' : 'hidden'}>
            <Profile mode={mode} />
          </Activity>
        </Suspense>
    </>
  );
}

export default function HiddenActivity({ mode }: { mode: Mode }) {
  return <Harness api={apis[mode]}>{(run) => <Demo key={run} mode={mode} />}</Harness>;
}
