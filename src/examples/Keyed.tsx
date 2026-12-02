'use client';
import { Suspense, use, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

function Item({ id }: { id: number }) {
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  return <li data-testid="result">✅ {data.text}</li>;
}

function Demo() {
  const [order, setOrder] = useState([1]);
  return (
    <>
      {/* while #1 is still loading, a new item goes in front of it, so #1 moves to index 1 */}
      <button onClick={() => setOrder([2, 1])} disabled={order.length > 1}>
        Insert #2 before #1 (while #1 loads)
      </button>
      <Suspense fallback={<Loading />}>
        <ul className="list">
          {order.map((id) => <Item key={id} id={id} />)}
        </ul>
      </Suspense>
    </>
  );
}

export default function Keyed() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
