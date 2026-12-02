'use client';
import { Suspense, use, useState } from 'react';
import { createFakeApi, useThing, type Mode } from '../../lib/fake-api';
import { Harness, Loading } from '../../lib/Harness';

const apis = { stock: createFakeApi({ delayMs: 20, limit: 1000 }), pr: createFakeApi({ delayMs: 1500, limit: 1000 }) };

function Item({ id, mode }: { id: number; mode: Mode }) {
  const data = use(useThing(apis[mode], id, mode));
  return <li>✅ {data.text}</li>;
}

function Demo({ mode }: { mode: Mode }) {
  const [order, setOrder] = useState([1]);
  return (
    <>
      <button onClick={() => setOrder([2, 1])}>Insert #2 before #1 (while #1 loads)</button>
        <Suspense fallback={<Loading />}>
          <ul className="list">
            {order.map((id) => <Item key={id} id={id} mode={mode} />)}
          </ul>
        </Suspense>
    </>
  );
}

export default function Keyed({ mode }: { mode: Mode }) {
  return <Harness api={apis[mode]}>{(run) => <Demo key={run} mode={mode} />}</Harness>;
}
