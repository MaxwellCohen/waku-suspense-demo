import NestedActivity from '../../examples/NestedActivity';
import source from '../../examples/NestedActivity.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="nested-activity" source={source} stock="basic" note="Server rendering skips the hidden Activity, so the server count is empty.">
      <NestedActivity />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
