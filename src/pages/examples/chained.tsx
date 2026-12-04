import Chained from '../../examples/compiled/Chained';
import source from '../../examples/compiled/Chained.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="chained"
      source={source}
      stock="basic"
      note="Expected with the PR: id 1: 1, then id 11: 1. The retry after id 1 resolves starts from the saved compiler cache, suspends on id 11, and saves again, so neither request is repeated. This component is compiled with React Compiler."
    >
      <Chained />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
