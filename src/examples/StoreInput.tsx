'use client';
import { Suspense, unstable_createStore as createStore, use, useMemo, useState, type ReactStore } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();

type Stores = { id: ReactStore<number>; theme: ReactStore<'light' | 'dark'> };

// The id comes from a store. The memoized fetch depends on it, and the theme
// store is read too but has nothing to do with the request.
function Profile({ stores }: { stores: Stores }) {
  const theme = use(stores.theme);
  const id = use(stores.id);
  const promise = useMemo(() => api.fetchThing(id), [id]);
  const data = use(promise);
  return (
    <p data-testid="result">
      ✅ {data.text} <span className="muted">(theme: {theme})</span>
    </p>
  );
}

function Demo() {
  // One pair of stores per run, so Run again starts from id 1.
  const [stores] = useState<Stores>(() => ({ id: createStore(1), theme: createStore<'light' | 'dark'>('light') }));
  const id = use(stores.id);
  const theme = use(stores.theme);
  return (
    <>
      <div className="row">
        {/* store.update is a Transition by default */}
        {[1, 2, 3].map((n) => (
          <button key={n} disabled={n === id} onClick={() => stores.id.update(n)}>
            id store → {n}
          </button>
        ))}
        <button onClick={() => stores.theme.update(theme === 'light' ? 'dark' : 'light')}>
          Toggle theme store (unrelated)
        </button>
      </div>
      <Suspense fallback={<Loading />}>
        <Profile stores={stores} />
      </Suspense>
    </>
  );
}

export default function StoreInput() {
  return <Harness api={api}>{(run) => <Demo key={run} />}</Harness>;
}
