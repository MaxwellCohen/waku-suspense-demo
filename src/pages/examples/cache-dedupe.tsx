import CacheDedupe from '../../examples/CacheDedupe';
import source from '../../examples/CacheDedupe.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="cache-dedupe"
      source={source}
      stock="basic"
      note="Expected with the PR: id 1: 1. Two components ask for id 1 in the same render and cache() gives both the same promise. The retry after it resolves still sees that cached call, so nothing is fetched again."
    >
      <CacheDedupe />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
