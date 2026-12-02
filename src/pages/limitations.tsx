import type { ReactNode } from 'react';
import { Link } from 'waku';
import { Compare } from '../lib/Compare';
import SetStateInRender from '../examples/limits/SetStateInRender';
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
        What the PR still does not cover. Left is a simulation of stock React (new request on every
        retry). Right runs on the PR build. Both sides reject on purpose after 1000 calls per id or
        when you press Stop, so a loop ends in an error box. Read the fetch counters.
      </p>
      <p>
        Fixed since the first version of the PR, now examples:{' '}
        <Link to={"/examples/hydration" as "/"}>hydration</Link>,{' '}
        <Link to={"/examples/hidden-activity" as "/"}>hidden Activity</Link>,{' '}
        <Link to={"/examples/keyed-move" as "/"}>keyed item that moves</Link>, and server rendering (every example
        shows a server count).
      </p>
      <Card
        title="setState during render that changes the memo deps"
        stock="Loops."
        pr="The “reset state when a prop changes” pattern alternates between two requests and does not settle. It does not settle today either. Press “Next id”: the count for id 2 keeps climbing."
        left={<SetStateInRender mode="stock" />}
        right={<SetStateInRender mode="pr" />}
      />
      <Card
        title="Compiled component, update, different lanes"
        stock="Loops."
        pr="Start a Transition to #2, then press the urgent update while it is pending. The urgent render does not take over the saved memo cache, so #2 is requested one extra time. It then settles."
        left={<LanesStock />}
        right={<CompiledLanes />}
      />
      <Card
        title="Hydration: one client request"
        stock="The client loops, as in the basic example."
        pr="The server fetches once. The client cannot reuse the server's promise without the framework passing its data down, so it makes one request of its own. See the Hydration example for the live demo with both counts."
      />
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
