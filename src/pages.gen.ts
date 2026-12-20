// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_ExamplesBasic_getConfig } from './pages/examples/basic';
// prettier-ignore
import type { getConfig as File_ExamplesCacheDedupe_getConfig } from './pages/examples/cache-dedupe';
// prettier-ignore
import type { getConfig as File_ExamplesChained_getConfig } from './pages/examples/chained';
// prettier-ignore
import type { getConfig as File_ExamplesCompiledLanes_getConfig } from './pages/examples/compiled-lanes';
// prettier-ignore
import type { getConfig as File_ExamplesCompiler_getConfig } from './pages/examples/compiler';
// prettier-ignore
import type { getConfig as File_ExamplesHiddenActivity_getConfig } from './pages/examples/hidden-activity';
// prettier-ignore
import type { getConfig as File_ExamplesHydration_getConfig } from './pages/examples/hydration';
// prettier-ignore
import type { getConfig as File_ExamplesKeyedMove_getConfig } from './pages/examples/keyed-move';
// prettier-ignore
import type { getConfig as File_ExamplesNestedActivity_getConfig } from './pages/examples/nested-activity';
// prettier-ignore
import type { getConfig as File_ExamplesParentChild_getConfig } from './pages/examples/parent-child';
// prettier-ignore
import type { getConfig as File_ExamplesSetstateRender_getConfig } from './pages/examples/setstate-render';
// prettier-ignore
import type { getConfig as File_ExamplesSiblings_getConfig } from './pages/examples/siblings';
// prettier-ignore
import type { getConfig as File_ExamplesStateCallback_getConfig } from './pages/examples/state-callback';
// prettier-ignore
import type { getConfig as File_ExamplesStoreInput_getConfig } from './pages/examples/store-input';
// prettier-ignore
import type { getConfig as File_ExamplesTransition_getConfig } from './pages/examples/transition';
// prettier-ignore
import type { getConfig as File_ExamplesTypeahead_getConfig } from './pages/examples/typeahead';
// prettier-ignore
import type { getConfig as File_ExamplesUpdateFallback_getConfig } from './pages/examples/update-fallback';
// prettier-ignore
import type { getConfig as File_ExamplesUseId_getConfig } from './pages/examples/use-id';
// prettier-ignore
import type { getConfig as File_Index_getConfig } from './pages/index';
// prettier-ignore
import type { getConfig as File_Limitations_getConfig } from './pages/limitations';
// prettier-ignore
import type { getConfig as File_Results_getConfig } from './pages/results';
// prettier-ignore
import type { getConfig as File_WithoutThePr_getConfig } from './pages/without-the-pr';
// prettier-ignore
import type { getConfig as File_Layout_getConfig } from './pages/_layout';

// prettier-ignore
type Page =
| ({ path: '/examples/basic' } & GetConfigResponse<typeof File_ExamplesBasic_getConfig>)
| ({ path: '/examples/cache-dedupe' } & GetConfigResponse<typeof File_ExamplesCacheDedupe_getConfig>)
| ({ path: '/examples/chained' } & GetConfigResponse<typeof File_ExamplesChained_getConfig>)
| ({ path: '/examples/compiled-lanes' } & GetConfigResponse<typeof File_ExamplesCompiledLanes_getConfig>)
| ({ path: '/examples/compiler' } & GetConfigResponse<typeof File_ExamplesCompiler_getConfig>)
| ({ path: '/examples/hidden-activity' } & GetConfigResponse<typeof File_ExamplesHiddenActivity_getConfig>)
| ({ path: '/examples/hydration' } & GetConfigResponse<typeof File_ExamplesHydration_getConfig>)
| ({ path: '/examples/keyed-move' } & GetConfigResponse<typeof File_ExamplesKeyedMove_getConfig>)
| ({ path: '/examples/nested-activity' } & GetConfigResponse<typeof File_ExamplesNestedActivity_getConfig>)
| ({ path: '/examples/parent-child' } & GetConfigResponse<typeof File_ExamplesParentChild_getConfig>)
| ({ path: '/examples/setstate-render' } & GetConfigResponse<typeof File_ExamplesSetstateRender_getConfig>)
| ({ path: '/examples/siblings' } & GetConfigResponse<typeof File_ExamplesSiblings_getConfig>)
| ({ path: '/examples/state-callback' } & GetConfigResponse<typeof File_ExamplesStateCallback_getConfig>)
| ({ path: '/examples/store-input' } & GetConfigResponse<typeof File_ExamplesStoreInput_getConfig>)
| ({ path: '/examples/transition' } & GetConfigResponse<typeof File_ExamplesTransition_getConfig>)
| ({ path: '/examples/typeahead' } & GetConfigResponse<typeof File_ExamplesTypeahead_getConfig>)
| ({ path: '/examples/update-fallback' } & GetConfigResponse<typeof File_ExamplesUpdateFallback_getConfig>)
| ({ path: '/examples/use-id' } & GetConfigResponse<typeof File_ExamplesUseId_getConfig>)
| ({ path: '/' } & GetConfigResponse<typeof File_Index_getConfig>)
| ({ path: '/limitations' } & GetConfigResponse<typeof File_Limitations_getConfig>)
| ({ path: '/results' } & GetConfigResponse<typeof File_Results_getConfig>)
| ({ path: '/without-the-pr' } & GetConfigResponse<typeof File_WithoutThePr_getConfig>);

// prettier-ignore
type Layout =
| ({ path: '/' } & Awaited<ReturnType<typeof File_Layout_getConfig>>);

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
  interface SearchCodecsConfig extends SearchCodecsForPages<Page> {}
}
