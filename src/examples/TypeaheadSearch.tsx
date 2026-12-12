'use client';
import { Suspense, use, useDeferredValue, useMemo, useState } from 'react';
import { createFakeApi } from '../lib/fake-api';
import { Harness, Loading } from '../lib/Harness';

const api = createFakeApi({ delayMs: 800 });
const FRUITS = ['apple', 'apricot', 'avocado', 'banana', 'blackberry', 'blueberry', 'cherry', 'grape', 'grapefruit', 'mango', 'melon', 'papaya', 'peach', 'pear', 'pineapple', 'plum'];

// Starting a search cancels the one still in flight, so only the latest
// response can arrive (like fetch with an AbortController).
let inFlight: AbortController | null = null;
function searchLatest(query: string) {
  inFlight?.abort();
  inFlight = new AbortController();
  return api.fetchThing(query, undefined, inFlight.signal);
}

function Results({ query }: { query: string }) {
  // One search per query. The retry after it resolves reuses this promise
  // instead of calling searchLatest again (which would cancel itself).
  const promise = useMemo(() => searchLatest(query), [query]);
  use(promise);
  const matches = FRUITS.filter((f) => f.includes(query.toLowerCase()));
  return (
    <ul className="list" data-testid="result" data-query={query}>
      {matches.length ? matches.map((f) => <li key={f}>{f}</li>) : <li className="muted">No match for “{query}”</li>}
    </ul>
  );
}

function Search() {
  const [text, setText] = useState('');
  // Typing renders right away; the results follow in a deferred render.
  const query = useDeferredValue(text);
  const stale = text !== query;
  return (
    <>
      <div className="row">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search fruit…" data-testid="search" />
        <span className="muted" data-testid="pending">{stale ? `searching “${text}”, showing “${query}”…` : ''}</span>
      </div>
      <Suspense fallback={<Loading label="Searching…" />}>
        <div style={{ opacity: stale ? 0.5 : 1 }}>
          {query ? <Results query={query} /> : <p className="muted">Type to search.</p>}
        </div>
      </Suspense>
    </>
  );
}

export default function TypeaheadSearch() {
  return <Harness api={api}>{(run) => <Search key={run} />}</Harness>;
}
