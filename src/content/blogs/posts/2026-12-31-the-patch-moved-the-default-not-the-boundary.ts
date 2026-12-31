import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-31',
  slug: 'the-patch-moved-the-default-not-the-boundary',
  title: L(
    'The patch moved the default, not the boundary',
    '补丁挪动的是默认值，不是边界',
  ),
  summary: L(
    'Every write-up this week said the fix for CVE-2026-81735 had never shipped to npm. The registry disagrees: mcp-http-server 1.2.5 was published on 30 December 2026 at 15:16 UTC, 527 days after 1.2.4. Read the two tarballs side by side and the fix is one line — the default bind address moves from :: to 127.0.0.1 — with no authentication added, so anyone who passes --host, which is what containerising the server requires, is exactly as exposed afterwards.',
    '这一周的每一篇报道都说 CVE-2026-81735 的修复从未发布到 npm。包仓库不同意：mcp-http-server 1.2.5 已于 2026 年 12 月 30 日 15:16 UTC 发布，距 1.2.4 整整 527 天。把两个 tarball 并排读，这个修复只有一行——默认绑定地址从 :: 挪到 127.0.0.1——而身份认证一点没加；于是任何显式传入 --host 的人（把这台服务器容器化恰恰就要这么做）在补丁之后暴露得一模一样。',
  ),
  tags: ['safety', 'mcp', 'open-source', 'infrastructure'],
};

export default post;
