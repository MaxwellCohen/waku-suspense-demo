import type { ReactNode } from 'react';
import { Compare } from '../lib/Compare';
import Keyed from '../examples/limits/Keyed';
import SetStateInRender from '../examples/limits/SetStateInRender';
import HiddenActivity from '../examples/limits/HiddenActivity';
import LanesStock from '../examples/limits/LanesStock';
import CompiledLanes from '../examples/compiled/CompiledLanes';

function Card({ title, stock, pr, left, right }: { title: string; stock: string; pr: string; left?: ReactNode; right?: ReactNode }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <Compare
        leftTitle="Stock React (simulated)"
        rightTitle="With PR #33"
        left={<><p>{stock}</p>{left ?? <p className="muted">No demo.</p>}</>}
        right={<><p>{pr}</p>{right ?? <p className="muted">No demo.</p>}</>}
      />
    </article>
  );
}

export default function Limitations() {
  return (
    <>
      <h1>Limitations</h1>
      <p>
        What the PR does not cover. Left is a capped simulation of stock React (new request on every
        retry). Right runs on the PR build. Both sides reject on purpose after 1000 calls
        per id or when you press Stop, so a loop ends in an error box. Read the fetch counters.
      </p>
      <Card
        title="Keyed item that moves"
        stock="Every retry makes a new request, so it loops."
        pr="The PR lists this as a limitation: a keyed item that moves to another index while suspended makes a new request. In this demo (insert #2 before the loading #1) we saw no extra request: #1 stayed at 1 call. Press the button while #1 loads."
        left={<Keyed mode="stock" />}
        right={<Keyed mode="pr" />}
      />
      <Card
        title="setState during render that changes the memo deps"
        stock="Loops."
        pr="The “reset state when a prop changes” pattern does not settle. Observed: after “Next id”, id 2 gets a new request on every retry and the count keeps climbing (9 calls in about 4 s) until the 1000-call limit or Stop. It does not settle today either."
        left={<SetStateInRender mode="stock" />}
        right={<SetStateInRender mode="pr" />}
      />
      <Card
        title="Hidden Activity with no Suspense inside"
        stock="Loops."
        pr="Behaves as it does today: nothing is saved for the hidden tree, so it keeps making new requests. Observed: 24 calls in about 5 s after pressing Show, then it climbs until the limit or Stop."
        left={<HiddenActivity mode="stock" />}
        right={<HiddenActivity mode="pr" />}
      />
      <Card
        title="Compiled component, update, different lanes"
        stock="Loops."
        pr="Start a Transition to #2, then press the urgent update while it is pending. The urgent render does not take over the saved memo cache, so #2 is requested one extra time. It then settles."
        left={<LanesStock />}
        right={<CompiledLanes />}
      />
      <Card
        title="Hydration"
        stock="A dehydrated Suspense boundary behaves as it does today."
        pr="Hydration of a dehydrated boundary is not covered. That is why the demos here render only in the browser: server rendering (Fizz) does not reuse hooks."
      />
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
