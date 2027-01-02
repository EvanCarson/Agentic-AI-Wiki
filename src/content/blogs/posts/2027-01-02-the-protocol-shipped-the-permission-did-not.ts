import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2027-01-02',
  slug: 'the-protocol-shipped-the-permission-did-not',
  title: L(
    'The protocol shipped, the permission did not',
    '协议发了，许可没发',
  ),
  summary: L(
    'Amazon Ads began accepting MCP 2026-07-28 on its MCP server on 8 December 2026 and added audience write tools two days later; Google is requiring explicit permission for AI agents on Ad Manager and DV360 from January 2027, with no grant mechanism published. Both are the same event read from opposite ends: the protocol layer says what is possible, the contract layer says who may, and most agent stacks have no representation for the second one.',
    'Amazon Ads 于 2026 年 12 月 8 日起在其 MCP 服务器上开始接受 MCP 2026-07-28，两天后又加上了受众写入工具；而 Google 将从 2027 年 1 月起要求 AI 智能体在 Ad Manager 与 DV360 上取得明确许可，却没有公布任何授予机制。这两件事是同一个事件的两端：协议层说的是什么是可能的，合同层说的是谁被允许——而多数智能体技术栈根本没有用来表示后者的地方。',
  ),
  tags: ['governance', 'ecosystem', 'mcp', 'protocols'],
};

export default post;
