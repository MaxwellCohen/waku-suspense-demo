import Basic from '../../examples/Basic';
import source from '../../examples/Basic.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="basic" source={source} stock="basic" note="">
      <Basic />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
