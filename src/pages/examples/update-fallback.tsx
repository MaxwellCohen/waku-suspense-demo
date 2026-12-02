import UpdateFallback from '../../examples/UpdateFallback';
import source from '../../examples/UpdateFallback.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="update-fallback" source={source} stock="basic" note="The simulated side shows the basic pattern; the update case loops the same way.">
      <UpdateFallback />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
