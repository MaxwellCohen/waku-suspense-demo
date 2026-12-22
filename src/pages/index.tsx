import { Link } from 'waku';
import { examples } from '../lib/examples';

export default function Home() {
  return (
    <>
      <h1>Suspended memo reuse</h1>
      <p className="lede">
        Creating a promise in <code>useMemo</code> and reading it with <code>use</code> looks like
        it should work. In React today it never settles. This demo shows why, and what{' '}
        <a href="https://github.com/MaxwellCohen/react/pull/33">React fork PR #33</a> changes
        (flag <code>enableSuspendedMemoReuse</code>, on in the experimental channel).
      </p>

      <h2>Code that looks like it should work</h2>
      <pre><code>{`function Profile({ id }) {
  const promise = useMemo(() => fetchThing(id), [id]);
  const data = use(promise);
  return <p>{data.name}</p>;
}`}</code></pre>
      <p>
        <code>useMemo</code> should make one request per <code>id</code>. That holds once the
        component is on screen. It breaks while the component is still loading.
      </p>

      <h2>What React does today</h2>
      <ol className="steps">
        <li>
          <strong>Render 1.</strong> <code>useMemo</code> calls <code>fetchThing(1)</code> and gets
          promise A. <code>use(A)</code> is still pending, so the component suspends.
        </li>
        <li>
          <strong>React throws the render away.</strong> Hooks live on the component&apos;s fiber.
          This fiber never committed, so React discards it, and the memoized promise A goes with
          it.
        </li>
        <li>
          <strong>A resolves, React tries again.</strong> The retry starts from nothing.{' '}
          <code>useMemo</code> has no saved value, so it calls <code>fetchThing(1)</code> again and
          gets promise B, a new request that is still pending.
        </li>
        <li>
          <strong>It suspends again, and the loop repeats.</strong> Every retry makes a new request,
          so the component never finishes loading.
        </li>
      </ol>
      <p>
        React warns about this in development: <em>&ldquo;A component was suspended by an uncached
        promise. Creating promises inside a Client Component or hook is not yet supported, except
        via a Suspense-compatible library or framework.&rdquo;</em> Today the fix is to move the
        promise out of the component, into a data library&apos;s cache or the framework.
      </p>

      <h2>The same bug in other shapes</h2>
      <table className="grid">
        <thead>
          <tr><th>Pattern</th><th>What you see today</th></tr>
        </thead>
        <tbody>
          <tr><td>A parent creates the promise, a child reads it</td><td>The retry renders the parent again, which makes a new promise each time</td></tr>
          <tr><td>The change happens in a Transition</td><td>The old screen stays up, so nothing looks broken, but the new screen never commits</td></tr>
          <tr><td>React Compiler instead of <code>useMemo</code></td><td>The compiler&apos;s memo cache is thrown away too, so the loop is the same</td></tr>
          <tr><td><code>useId</code>, <code>useState</code>, <code>useCallback</code> during loading</td><td>Each attempt gets new ones, so values from the attempt that suspended are lost</td></tr>
        </tbody>
      </table>

      <h2>The change</h2>
      <p>
        When a component suspends, React saves its state. The retry starts from it instead of from
        nothing:
      </p>
      <ul>
        <li><code>useMemo</code> and <code>useCallback</code> keep their values when the deps are equal, so promise A is reused and the retry reads its result.</li>
        <li>The React Compiler memo cache is kept too, and reused when the props and update lanes still match.</li>
        <li><code>useId</code> and <code>useState</code> carry over, so setters made during loading still work after the component appears.</li>
        <li>Promises created by a parent, hidden <code>&lt;Activity&gt;</code> prerenders and server rendering work the same way: one request.</li>
      </ul>
      <p>
        <strong>The guarantee:</strong> a reused value only appears where its own deps match, so a
        retry never shows a value it would not have computed itself. New deps, abandoned
        Transitions and removed content still make a new request. The PR is built on Seb
        Markbåge&apos;s resumable renders draft. The saved state stays usable while the lanes that
        rendered it, the Suspense boundary waiting on it, or a hidden Activity still hold it.{' '}
        <Link to="/results">See the results</Link>.
      </p>

      <h2>When the id comes from a store</h2>
      <p>
        The build also has an experimental store: <code>React.unstable_createStore(initial)</code>,
        read with <code>use(store)</code> and changed with <code>store.set(value)</code>, which is
        a Transition by default.
      </p>
      <pre><code>{`function Profile() {
  const id = use(idStore);
  const promise = useMemo(() => fetchThing(id), [id]);
  return <p>{use(promise).name}</p>;
}`}</code></pre>
      <ol className="steps">
        <li>
          <strong>Render 1.</strong> <code>use(idStore)</code> returns 1, <code>useMemo</code> calls{' '}
          <code>fetchThing(1)</code> and gets promise A, and the component suspends. React saves
          the render.
        </li>
        <li>
          <strong>The store changes while it loads.</strong> <code>idStore.set(2)</code> starts a
          retry. <code>use(idStore)</code> now returns 2, so the deps no longer match the saved
          memo. <code>useMemo</code> calls <code>fetchThing(2)</code> once, and promise A is never
          read, so Thing #1 never appears.
        </li>
        <li>
          <strong>An unrelated store changes instead.</strong> The retry reads the same id, the
          deps match, and promise A is reused. No new request.
        </li>
        <li>
          <strong>Already on screen.</strong> The update is a Transition, so the old content stays
          until the new id loads. The screen never shows an id that differs from the store.
        </li>
      </ol>
      <p>
        Example 16 shows this. Example 17 shows <code>cache()</code> on the client: two components
        call the same cached fetch in one render and share one request, without{' '}
        <code>useMemo</code>.
      </p>

      <h2>How to read each example</h2>
      <p>
        Each example has two columns, each with a <strong>fetch calls</strong> counter.
      </p>
      <ul>
        <li><strong>Left, stock React (simulated):</strong> a new request on every retry, so the count climbs until you press Stop.</li>
        <li><strong>Right, the PR build:</strong> the count stops at one request per id, on the server and in the browser.</li>
      </ul>
      <p>
        The example pages call out the cases that differ. Hydration (example 9) makes one request on
        the server and one in the browser. <code>setState</code> during render (example 13) makes
        two per new id, because the memo deps change between the two render passes.
      </p>

      <h2>Examples</h2>
      <ul className="cards">
        {examples.map((e) => (
          <li key={e.slug}>
            <Link to={`/examples/${e.slug}` as '/'}><strong>{e.title}</strong></Link>
            <span>{e.blurb}</span>
          </li>
        ))}
        <li><Link to="/without-the-pr"><strong>Without the PR</strong></Link><span>What stock React does in each case.</span></li>
        <li><Link to="/results"><strong>Results</strong></Link><span>#33 against the latest React: the Profile code goes from stuck with 73 requests to 1 request, and interrupted renders get up to 2.5× faster.</span></li>
        <li><Link to="/limitations"><strong>Limitations</strong></Link><span>Hydration still makes one client request, throwing a promise directly reuses nothing, and compiled code can make a few more requests when updates overlap.</span></li>
      </ul>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
