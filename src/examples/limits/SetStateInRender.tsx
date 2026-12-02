'use client';
import { Suspense, use, useState } from 'react';
import { createFakeApi, useThing, type Mode } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const apis = { stock: createFakeApi({ delayMs: 20, limit: 1000 }), pr: createFakeApi({ delayMs: 500, limit: 1000 }) };

function Profile({ id, mode }: { id: number; mode: Mode }) {
  // "reset state when a prop changes", and the reset changes the memo's deps
  const [seen, setSeen] = useState(id);
  const [gen, setGen] = useState(0);
  if (seen !== id) {
    setSeen(id);
    setGen((g) => g + 1);
  }
  const data = use(useThing(apis[mode], id, mode, [gen]));
  return <p>✅ {data.text}</p>;
}

function Demo({ mode }: { mode: Mode }) {
  const [id, setId] = useState(1);
  return (
    <>
      <button onClick={() => setId((n) => n + 1)}>Next id (currently {id})</button>
        <Suspense fallback={<Loading />}>
          <Profile id={id} mode={mode} />
        </Suspense>
    </>
  );
}

export default function SetStateInRender({ mode }: { mode: Mode }) {
  return <Harness api={apis[mode]}>{(run) => <Demo key={run} mode={mode} />}</Harness>;
}
