import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-17',
  slug: 'the-evaluator-is-a-sensor-not-a-brake',
  title: L(
    'The evaluator is a sensor, not a brake',
    '评估方是一个传感器，不是一个刹车',
  ),
  summary: L(
    "Anthropic's 15 December 2026 principles would give embedded evaluators roughly internal-staff access and the right to publish unfavourable findings without developer editorial control — and then deliberately make those findings non-binding. That split is the design, not a loophole: the evaluator reports and the government acts. Which relocates the hard problem onto the two clauses the proposal leaves least specified — who settles an access dispute, and who is qualified to be an evaluator at all.",
    'Anthropic 2026 年 12 月 15 日的政策原则，会给嵌入式评估方大致相当于内部员工的访问权，以及「不受开发者编辑控制地发布不利结论」的权利——然后又刻意让这些结论不具约束力。这道切分是设计本身，不是漏洞：评估方负责上报，政府负责动手。而这把真正的难题挪到了这份提案规定得最少的两条条款上——谁来裁决访问权争议，以及究竟谁有资格当评估方。',
  ),
  tags: ['governance', 'regulation', 'evals', 'safety', 'agentic-ai'],
};

export default post;
