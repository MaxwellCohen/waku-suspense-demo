import StockSim from '../lib/StockSim';

const cases = [
  ['1. Basic', 'The component suspends on mount, so its hooks are dropped. Each retry runs useMemo again and makes a new promise. It never settles.'],
  ['2. Parent creates, child reads', 'The child suspends, but the retry re-renders the parent too. The parent makes a new promise every time.'],
  ['3. Transition', 'The same loop, only hidden: the old content stays on screen but the new id never commits.'],
  ['4. Update into a fallback', 'The fallback shows and the new id never resolves.'],
  ['5. useId', 'Every retry gets a different id, so ids from the suspended attempts are never the ones that commit.'],
  ['6. useState + useCallback', 'State and callbacks from the suspended attempt are dropped. Every retry makes new ones.'],
  ['7. React Compiler', 'The compiler memo cache is also dropped, so compiled code makes a new request on every retry.'],
  ['8. Sibling list', 'Each item loops on its own.'],
];

export default function WithoutThePr() {
  return (
    <>
      <h1>Without the PR</h1>
      <p>
        This page runs on the PR build, so it cannot show stock React for real. Instead it makes
        the request directly in render, which is what stock React ends up doing on every retry.
        The count climbs fast. Press Stop, or wait for 1000 calls per id: then fetchThing rejects on purpose and the demo shows an error box.
      </p>
      <h2>What stock React does in each case</h2>
      <dl>
        {cases.map(([t, d]) => (
          <div key={t}>
            <dt>{t}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      <h2>Capped demos</h2>
      <h3>Basic</h3>
      <StockSim variant="basic" />
      <h3>Parent creates, child reads</h3>
      <StockSim variant="parent-child" />
      <h3>Sibling list</h3>
      <StockSim variant="siblings" />
      <p className="muted small">To see the real thing, follow the README steps to switch to stock React.</p>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
