import SetStateInRender from '../../examples/SetStateInRender';
import source from '../../examples/SetStateInRender.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="setstate-render"
      source={source}
      left={<SetStateInRender mode="stock" />}
      note="Expected with the PR: press “Next id” (as often as you like). It settles and shows the latest id. The first id (on mount) makes 1 request, and each new id you move to makes exactly 2, not 1: the memo deps are [id, gen], and the first pass runs with gen 0 before the state update made during render is known, then it runs again with gen 1. Stock React loops."
    >
      <SetStateInRender mode="pr" />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
