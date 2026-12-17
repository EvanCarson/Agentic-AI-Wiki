import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-17',
  slug: 'fastmcp-vs-mcp-python-sdk-vs-typescript-sdk-vs-mcp-go',
  title: L(
    'FastMCP vs the MCP Python SDK vs the TypeScript SDK vs mcp-go',
    'FastMCP vs MCP Python SDK vs TypeScript SDK vs mcp-go',
  ),
  summary: L(
    'The four SDKs agree on how you declare a tool and differ by 43× on how often they ship: in the 90 days to 17 December 2026, FastMCP published 43 releases, mcp-go 11, the official TypeScript SDK 5 and the official Python SDK 1. You are picking a release clock, not an API — and the slow one is slow because a change there is a specification question.',
    '这四个 SDK 在「怎么声明一个工具」上几乎一致，却在「多久发一次版」上差了 43 倍：在截至 2026 年 12 月 17 日的 90 天里，FastMCP 发了 43 个版本、mcp-go 发了 11 个、官方 TypeScript SDK 发了 5 个、官方 Python SDK 发了 1 个。你挑的是一口发布时钟，不是一套 API——而慢的那一口之所以慢，是因为在它那里改动一行就是一个规范问题。',
  ),
  tags: ['agent-comparison', 'mcp', 'developer-tools', 'open-source', 'protocols'],
};

export default post;
