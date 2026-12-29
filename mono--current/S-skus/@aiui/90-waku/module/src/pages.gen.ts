// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_About_getConfig } from './pages/about';
// prettier-ignore
import type { getConfig as File_ChatsIdIndex_getConfig } from './pages/chats/[id]/index';
// prettier-ignore
import type { getConfig as File_ChatsIndex_getConfig } from './pages/chats/index';
// prettier-ignore
import type { getConfig as File_ChatsNewIndex_getConfig } from './pages/chats/new/index';
// prettier-ignore
import type { getConfig as File_Index_getConfig } from './pages/index';
// prettier-ignore
import type { getConfig as File_WhomaiIndex_getConfig } from './pages/whomai/index';
// prettier-ignore
import type { getConfig as File_Layout_getConfig } from './pages/_layout';

// prettier-ignore
type Page =
| ({ path: '/about' } & GetConfigResponse<typeof File_About_getConfig>)
| ({ path: '/chats/[id]' } & GetConfigResponse<typeof File_ChatsIdIndex_getConfig>)
| ({ path: '/chats' } & GetConfigResponse<typeof File_ChatsIndex_getConfig>)
| ({ path: '/chats/new' } & GetConfigResponse<typeof File_ChatsNewIndex_getConfig>)
| ({ path: '/' } & GetConfigResponse<typeof File_Index_getConfig>)
| ({ path: '/whomai' } & GetConfigResponse<typeof File_WhomaiIndex_getConfig>);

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
