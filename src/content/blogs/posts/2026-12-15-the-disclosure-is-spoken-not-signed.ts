import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-15',
  slug: 'the-disclosure-is-spoken-not-signed',
  title: L(
    'The disclosure is spoken, not signed',
    '那句声明是说出来的，不是签出来的',
  ),
  summary: L(
    'Google shipped a free Gemini agent on 14 December 2026 that phones businesses on your behalf, and it announces itself as an AI on every call. The business receiving that call cannot verify the announcement, log it as a field, or route on it — because the telephone network authenticates a number, not a principal.',
    'Google 于 2026 年 12 月 14 日发布了免费的 Gemini 智能体，它会替你给商家打电话，并在每通电话开头声明自己是 AI。而接到这通电话的商家，无法核验这句声明、无法把它记成一个字段、也无法据以路由——因为电话网络认证的是一个号码，不是一个委托人。',
  ),
  tags: ['voice-agents', 'agentic-ai', 'ecosystem', 'governance'],
};

export default post;
