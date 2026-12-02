import Siblings from '../../examples/Siblings';
import source from '../../examples/Siblings.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="siblings" source={source} stock="siblings" note="">
      <Siblings />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
