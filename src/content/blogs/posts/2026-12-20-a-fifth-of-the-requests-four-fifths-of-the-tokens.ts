import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-20',
  slug: 'a-fifth-of-the-requests-four-fifths-of-the-tokens',
  title: L(
    'A fifth of the requests, four fifths of the tokens',
    '五分之一的请求，五分之四的 token',
  ),
  summary: L(
    "OpenRouter's State of AI 2026 puts agentic keys at 79% of tokens on 21% of requests in November 2026, with 54% of spend — and the average agentic request carrying about 86,200 tokens against 3,500 for a human one. Every quota in the stack counts requests, so a 60 RPM cap now authorises 210,000 tokens a minute from a chat client and 5.2 million from an agent, with no limit breached. Add the second denominator and split your dashboards by behaviour, not identity.",
    'OpenRouter 的《State of AI 2026》给出：2026 年 11 月，被判定为智能体的 key 发出了 79% 的 token，却只占 21% 的请求，并占 54% 的花费——而智能体请求的平均体量约 86,200 个 token，人类请求约 3,500 个。技术栈里的每一道配额数的都是请求，于是一条 60 RPM 的帽子如今对聊天客户端授权每分钟 21 万个 token、对智能体授权 520 万个，而没有任何限额被突破。请把第二个分母加上，并按行为而不是身份来拆分你的看板。',
  ),
  tags: ['cost', 'infrastructure', 'ecosystem', 'agentic-ai'],
};

export default post;
