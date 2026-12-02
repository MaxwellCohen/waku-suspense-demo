import Compiled from '../../examples/compiled/Compiled';
import source from '../../examples/compiled/Compiled.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

const compiled = `function Profile() {
  const $ = _c(4);
  let t0;
  if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
    t0 = fetchThing(1);
    $[1] = t0;
  } else {
    t0 = $[1];
  }
  const data = use(t0);
  ...
}`;

export default function Page() {
  return (
    <>
    <ExampleFrame slug="compiler" source={source} stock="basic" note="Stock React with the compiler loops too, because the compiler cache is also discarded.">
      <Compiled />
    </ExampleFrame>
    <h2>What the compiler makes of it</h2>
    <p>Output of babel-plugin-react-compiler for <code>Profile</code> (trimmed). The fetch call is cached in the memo cache, with the sentinel check from the PR description. Only files in <code>src/examples/compiled/</code> are compiled.</p>
    <pre><code>{compiled}</code></pre>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
