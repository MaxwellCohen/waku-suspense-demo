import Keyed from '../../examples/Keyed';
import source from '../../examples/Keyed.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="keyed-move" source={source} stock="basic" note="">
      <Keyed />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
