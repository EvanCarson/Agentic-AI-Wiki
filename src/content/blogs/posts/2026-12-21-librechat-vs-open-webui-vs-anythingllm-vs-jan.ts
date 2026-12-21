import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-21',
  slug: 'librechat-vs-open-webui-vs-anythingllm-vs-jan',
  title: L(
    'LibreChat vs Open WebUI vs AnythingLLM vs Jan: who holds the MCP token',
    'LibreChat、Open WebUI、AnythingLLM 与 Jan 对比：MCP 令牌由谁持有',
  ),
  summary: L(
    'All four self-hosted assistants speak MCP, and that tells you nothing. What decides whether your deployment is multi-tenant is who holds the credential the MCP server sees — per-user OAuth tokens and per-user secrets in LibreChat, per-user tokens but admin-owned servers in Open WebUI, and in AnythingLLM one static header set for the whole instance, with identity forwarding its own docs call "not authentication."',
    '这四款自托管助手全都会说 MCP，而这件事什么都没告诉你。决定你的部署是不是多租户的，是 MCP 服务器看到的那份凭据由谁持有——LibreChat 给的是按用户的 OAuth 令牌加按用户的密钥，Open WebUI 给的是按用户令牌但服务器归管理员，而 AnythingLLM 给的是全实例共用一套静态请求头，外加一项被它自己文档称作「并不是认证」的身份转发。',
  ),
  tags: ['agent-comparison', 'mcp', 'open-source', 'self-hosted', 'safety'],
};

export default post;
