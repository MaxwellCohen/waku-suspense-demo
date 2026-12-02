import Hydration from '../../examples/Hydration';
import source from '../../examples/Hydration.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame slug="hydration" source={source} stock="basic" note="The server renders this page, then the browser hydrates it. The server makes 1 request (its count is in the HTML). The browser cannot reuse the server's promise, so it makes 1 request of its own and the button works once that finishes. That one client request is the remaining hydration limitation.">
      <Hydration />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
