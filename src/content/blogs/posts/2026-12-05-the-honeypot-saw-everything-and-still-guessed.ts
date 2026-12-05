import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-05',
  slug: 'the-honeypot-saw-everything-and-still-guessed',
  title: L(
    'The honeypot saw everything and still guessed',
    '蜜罐看见了一切，仍然只能猜',
  ),
  summary: L(
    'AWS owned the server, wrote the fake tools and logged every packet — and its 3 December 2026 MadPot report still rates the attacker as an autonomous AI agent only "with moderate confidence". If the best-instrumented defender in the industry cannot establish autonomy, every rule keyed to "an AI agent did this" is keyed to something nobody can observe.',
    'AWS 拥有那台服务器、亲手写了那些假工具、记下了每一个数据包——而它 2026 年 12 月 3 日的 MadPot 报告，对「攻击者是一个自主 AI 智能体」这一判断仍然只给出「中等置信度」。如果业内仪表最齐全的防守方都无法确立自主性，那么每一条以「这是 AI 智能体干的」为触发条件的规则，都挂在了没人观测得到的东西上。',
  ),
  tags: ['safety', 'mcp', 'governance', 'agentic-ai'],
};

export default post;
