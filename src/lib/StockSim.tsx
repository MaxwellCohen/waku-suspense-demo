'use client';
import { Suspense, use } from 'react';
import { createFakeApi } from './fake-api';
import { Harness, Loading } from './Harness';

// Stock React throws the hooks away when a component suspends, so a useMemo'd promise is
// recreated on every retry. That is the same as making the request directly in render.
// After 1000 calls per id (or Stop) fetchThing returns one rejected promise, so the demo ends in an error box.
const mk = () => createFakeApi({ delayMs: 20, limit: 1000 });
const apis = { basic: mk(), parentChild: mk(), siblings: mk() };

function Basic() {
  const data = use(apis.basic.fetchThing(1)); // new promise on every retry
  return <p>✅ {data.text}</p>;
}
function Child({ load }: { load: () => ReturnType<typeof apis.parentChild.fetchThing> }) {
  const data = use(load());
  return <p>✅ {data.text}</p>;
}
function Parent() {
  // Stock React re-runs the parent on every retry, so each attempt gets a new promise.
  // The PR build resumes at the child, so the parent passes the request down to keep that.
  return <Child load={() => apis.parentChild.fetchThing(1)} />;
}
function Item({ id }: { id: number }) {
  const data = use(apis.siblings.fetchThing(id));
  return <li>✅ {data.text}</li>;
}

export default function StockSim({ variant }: { variant: 'basic' | 'parent-child' | 'siblings' }) {
  if (variant === 'siblings')
    return (
      <Harness api={apis.siblings}>
        {(run) => (
          <ul key={run} className="list">
            {[1, 2].map((id) => (
              <Suspense key={id} fallback={<li><Loading label={`Item ${id}…`} /></li>}>
                  <Item id={id} />
              </Suspense>
            ))}
          </ul>
        )}
      </Harness>
    );
  const api = variant === 'basic' ? apis.basic : apis.parentChild;
  return (
    <Harness api={api}>
      {(run) => (
          <Suspense fallback={<Loading />}>{variant === 'basic' ? <Basic /> : <Parent />}</Suspense>
      )}
    </Harness>
  );
}
