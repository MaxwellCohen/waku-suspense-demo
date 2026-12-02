'use client';
import { Suspense, use, useId, useMemo } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi();
const idsSeen = new Set<string>(); // every id this component got, including suspended attempts

function Field() {
  const id = useId();
  idsSeen.add(id);
  const promise = useMemo(() => api.fetchThing(1), []);
  const data = use(promise);
  return (
    <div>
      <label htmlFor={id}>{data.text}</label>{' '}
      <input id={id} placeholder="label points here" />
      <p data-testid="result">
        useId: <code>{id}</code> · distinct ids across all attempts: {idsSeen.size}
      </p>
    </div>
  );
}

export default function UseId() {
  return (
    <Harness api={api}>
      {(run) => {
        idsSeen.clear();
        return (
          <Suspense key={run} fallback={<Loading />}>
            <Field />
          </Suspense>
        );
      }}
    </Harness>
  );
}
