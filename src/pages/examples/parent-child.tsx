import ParentChild from '../../examples/ParentChild';
import source from '../../examples/ParentChild.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="parent-child" source={source} stock="parent-child" note="">
      <ParentChild />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
