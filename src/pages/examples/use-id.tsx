import UseId from '../../examples/UseId';
import source from '../../examples/UseId.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="use-id" source={source} stock="basic" note="In stock React every retry also gets a fresh id; the simulated side shows the loop.">
      <UseId />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
