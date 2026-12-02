import Transition from '../../examples/Transition';
import source from '../../examples/Transition.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="transition" source={source} stock="basic" note="The simulated side shows the basic pattern: in stock React the Transition would loop the same way.">
      <Transition />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
