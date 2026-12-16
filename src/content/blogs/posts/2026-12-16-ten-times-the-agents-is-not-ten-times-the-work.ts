import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-16',
  slug: 'ten-times-the-agents-is-not-ten-times-the-work',
  title: L(
    'Ten times the agents is not ten times the work',
    '十倍的智能体，不等于十倍的工作量',
  ),
  summary: L(
    "Anthropic's 15 December 2026 report gets quoted for 43,000 agents against 5,300 employees. The number worth keeping is the exponent: team speed scales as N to the power of 0.38 to 0.91 across 14 internal tests, so at the low end a tenfold team is 2.4 times faster and each unit of progress costs 4.2 times the agent-hours.",
    'Anthropic 2026 年 12 月 15 日的报告，被引用的总是「43,000 个智能体对 5,300 名员工」。真正值得记住的数字是那个指数：在 14 项内部测试中，团队速度按 N 的 0.38 到 0.91 次方扩展——于是在低端，十倍规模的团队只快 2.4 倍，而每单位进展要多花 4.2 倍的智能体工时。',
  ),
  tags: ['agentic-ai', 'multi-agent-systems', 'cost', 'orchestration'],
};

export default post;
