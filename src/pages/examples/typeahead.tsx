import TypeaheadSearch from '../../examples/TypeaheadSearch';
import source from '../../examples/TypeaheadSearch.tsx?raw';
import { ExampleFrame } from '../../lib/ExampleFrame';

export default function Page() {
  return (
    <ExampleFrame
      slug="typeahead"
      source={source}
      stock="basic"
      note="Expected with the PR: type “pea” quickly. Each query is requested once; every query you typed past is cancelled (“p”: 1 (1 cancelled)), and only the last one arrives and shows. While it loads, the old results stay, dimmed. Stock React would loop here too, and worse: each retry calls searchLatest again, which cancels the request it just made. The server renders the empty box, so it makes no request."
    >
      <TypeaheadSearch />
    </ExampleFrame>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
