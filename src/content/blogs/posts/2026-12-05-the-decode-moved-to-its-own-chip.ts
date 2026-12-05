import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-05',
  slug: 'the-decode-moved-to-its-own-chip',
  title: L(
    'The decode moved to its own chip',
    '解码搬到了自己的芯片上',
  ),
  summary: L(
    'AWS put token generation on separate silicon at re:Invent — Trainium3 for the prompt, an SRAM-resident Trainium3SR for the decode — and reports Ergo Turbo at 2,200 output tokens/sec against 400 on Trainium3 alone. Agent loops are the workload that gains most and the workload where the gain is smallest, because a 5.5x faster model makes a step about 1.9x faster and hands the bottleneck to your guardrail.',
    'AWS 在 re:Invent 上把令牌生成放到了独立的芯片上——Trainium3 处理提示、常驻 SRAM 的 Trainium3SR 负责解码——并报告 Ergo Turbo 达到每秒 2,200 个输出令牌，而仅用 Trainium3 时为 400。智能体循环既是收益最大的负载，也是收益最小的那个：模型快 5.5 倍，一步只快约 1.9 倍，瓶颈随即交到了你的护栏手上。',
  ),
  tags: ['infrastructure', 'cost', 'open-source', 'frontier-models'],
};

export default post;
