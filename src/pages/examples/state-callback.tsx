import StateCallback from '../../examples/StateCallback';
import source from '../../examples/StateCallback.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="state-callback" source={source} stock="basic" note="In stock React every retry also makes a new setter; the simulated side shows the loop.">
      <StateCallback />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
