import HiddenActivity from '../../examples/HiddenActivity';
import source from '../../examples/HiddenActivity.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="hidden-activity" source={source} stock="basic" note="Server rendering skips the hidden Activity, so the server count is empty.">
      <HiddenActivity />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
