import StoreInput from '../../examples/StoreInput';
import source from '../../examples/StoreInput.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="store-input"
      source={source}
      stock="basic"
      note="Try it while the fallback shows: press id store → 2, and the count gets id 2: 1 and Thing #1 never appears. Press Toggle theme instead, and no new request is made: the saved request for id 1 is kept. Once a Thing is on screen, a store change keeps it up until the new one loads (a Transition), and the screen never shows an id that does not match the store."
    >
      <StoreInput />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
