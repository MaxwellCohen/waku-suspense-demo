'use client';
import { Suspense, use, useState, useTransition } from 'react';
import { createFakeApi } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const api = createFakeApi({ delayMs: 1000, limit: 1000 });
const { fetchThing } = api;

function Profile({ id, tick }: { id: number; tick: number }) {
  const data = use(fetchThing(id)); // compiler memoizes this call per id
  return <p>✅ {data.text} (tick {tick})</p>;
}

function Demo() {
  const [id, setId] = useState(1);
  const [tick, setTick] = useState(0);
  const [pending, start] = useTransition();
  return (
    <>
      <div className="row">
        <button onClick={() => start(() => setId(2))} disabled={id === 2}>Transition to #2</button>
        <button onClick={() => setTick((t) => t + 1)}>Urgent update ({tick})</button>
        <span className="muted">{pending ? 'pending…' : ''}</span>
      </div>
        <Suspense fallback={<Loading />}>
          <Profile id={id} tick={tick} />
        </Suspense>
    </>
  );
}

export default function CompiledLanes() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
