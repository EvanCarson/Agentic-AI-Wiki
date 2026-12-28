import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-28',
  slug: 'the-reference-servers-patch-weekly',
  title: L(
    'The reference servers patch weekly; your copy does not',
    '参考服务器每周打补丁，你那份副本不会',
  ),
  summary: L(
    'Ten releases between 25 October and 25 December 2026 fixed 66 advisories in the MCP reference servers\u2019 own code, 32 of them in v2.7.0 alone and 20 of those in mcp-server-git. The repository has 12.1k forks and a README calling these servers reference implementations, "not as production-ready solutions" \u2014 so the advisory stream is the best free threat model an MCP server can get, and for a fork it is the only form in which the fix will ever arrive.',
    '2026 年 10 月 25 日至 12 月 25 日之间的十次发布，修掉了 MCP 参考服务器自身代码里的 66 条安全公告，其中 32 条只出自 v2.7.0 一次发布、而那 32 条里又有 20 条出在 mcp-server-git。这个仓库有 1.21 万个 fork，README 却把这些服务器称作参考实现、「不是生产就绪的方案」——于是这条公告流成了一台 MCP 服务器能拿到的最好的免费威胁模型，而对一个 fork 来说，它是那份修复唯一会抵达的形式。',
  ),
  tags: ['safety', 'mcp', 'open-source', 'developer-tools', 'agentic-ai'],
};

export default post;
