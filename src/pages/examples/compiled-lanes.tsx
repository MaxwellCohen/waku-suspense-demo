import CompiledLanes from '../../examples/compiled/CompiledLanes';
import LanesStock from '../../examples/LanesStock';
import source from '../../examples/compiled/CompiledLanes.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="compiled-lanes"
      source={source}
      left={<LanesStock />}
      note="Expected with the PR: press “Transition to #2”, then “Urgent update” while it is pending. The urgent update commits, the Transition keeps its saved compiler cache, and id 2 is fetched once (id 2: 1). When it finishes the result shows #2 with the new tick. Stock React loops. This component is compiled with React Compiler."
    >
      <CompiledLanes />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
