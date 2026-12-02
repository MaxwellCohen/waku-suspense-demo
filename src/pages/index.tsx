import { Link } from 'waku';
import { examples } from '../lib/examples';

export default function Home() {
  return (
    <>
      <h1>Suspended memo reuse</h1>
      <p>
        A demo of <a href="https://github.com/MaxwellCohen/react/pull/33">React fork PR #33</a>{' '}
        (flag <code>enableSuspendedMemoReuse</code>, on in the experimental channel).
      </p>
      <h2>The problem</h2>
      <pre><code>{`const p = useMemo(() => fetchThing(id), [id]);
const data = use(p);`}</code></pre>
      <p>
        When a component suspends, React throws away its hooks. On the next try{' '}
        <code>useMemo</code> runs again and makes a new promise, which suspends again. On mount
        this loops forever.
      </p>
      <h2>The change</h2>
      <p>
        React now keeps the hooks of the render that suspended and reuses them on the retry:{' '}
        <code>useMemo</code> / <code>useCallback</code> values (when deps are equal),{' '}
        <code>useId</code>, <code>useState</code> / <code>useReducer</code> queues,{' '}
        <code>useRef</code>, and the React Compiler memo cache. It also works when a parent makes
        the promise and a child reads it, in Transitions with no boundary, and on updates into a
        fallback.
      </p>
      <h2>What to look for</h2>
      <p>
        Every example has a <strong>fetch calls</strong> counter. With the PR it ends at 1 per id, on the server and in the browser.
        The left column is a simulation of stock React: the count keeps climbing until you press Stop.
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
        <li><Link to="/limitations"><strong>Limitations</strong></Link><span>What is left: hydration makes one client request.</span></li>
      </ul>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
