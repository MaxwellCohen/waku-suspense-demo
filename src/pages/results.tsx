const measured = [
  ['Interrupted Transition, last row suspends', '2 → 1', '65 → 64', '0.22 → 0.24'],
  ['Interrupted Transition, heavy rows', '2 → 1', '65 → 64', '0.58 → 0.57'],
  ['Every row suspends', '128 → 64', '128 → 64', '0.22 → 0.28'],
  ['Compiler-memoized rows', '64 → 64', '128 → 64', '0.22 → 0.29'],
  ['First mount, rows suspend', '129 → 64', '129 → 64', '0.38 → 0.50'],
  ['Plain update, nothing suspends', '–', '–', '0.12 → 0.13 (noise)'],
];

const cost = [
  ['None', '6% slower', '13% slower'],
  ['≈ 0.5 µs', '1% faster', '7% slower'],
  ['≈ 2 µs', '14% faster', '6% faster'],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="grid">
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Results() {
  return (
    <>
      <h1>Results</h1>
      <p className="lede">
        Measured with and without{' '}
        <a href="https://github.com/MaxwellCohen/react/pull/33">React fork PR #33</a>. The PR is
        built on Seb Markbåge&apos;s resumable renders draft, which keeps the work of interrupted
        renders. &ldquo;Without #33&rdquo; below means that base on its own.
      </p>
      <pre><code>{`function Profile({ id }) {
  const promise = useMemo(() => fetchThing(id), [id]);
  const data = use(promise);
  return <p>{data.name}</p>;
}`}</code></pre>
      <ul>
        <li><strong>Without #33:</strong> stuck on the fallback, 81 requests in 1.5 s and climbing.</li>
        <li><strong>With #33:</strong> shows the profile with 1 request and 3 renders.</li>
      </ul>
      <p className="muted small">
        <code>fetchThing</code> has no cache: each call returns a new promise that resolves after
        20 ms. <code>Profile</code> mounts inside <code>&lt;Suspense&gt;</code>, production builds.
      </p>

      <h2>64-row benchmark</h2>
      <p>
        Production builds, without → with #33. Times are median ms per cycle. Requests resolve
        instantly here, so the time column counts only CPU. In an app, each request removed is a
        real network or database round trip.
      </p>
      <Table head={['Workload', 'Requests', 'Memo computations', 'Time (ms)']} rows={measured} />

      <h2>Cost</h2>
      <p>
        Saving and finding a suspended row&apos;s state costs about 1 µs of CPU. In exchange, the
        row does not run its memos again on retry. That pays off once those memos do more than
        about 0.5–2 µs of work, which is less than sorting or filtering a few hundred items.
        Nothing is saved unless something suspends.
      </p>
      <Table head={['Memo work per row', 'Every row suspends', 'First mount']} rows={cost} />

      <p className="muted small">
        Tests pass: the full reconciler suite on experimental, plus the Suspense, hooks,
        Transition and Activity suites on experimental, prod, stable and www. The examples on this
        site run #33 at commit fea0e27.
      </p>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
