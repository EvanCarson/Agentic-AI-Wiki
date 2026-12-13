import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-13',
  slug: 'sec-ace-vs-cybergym-e2e-vs-cybench-vs-caibench',
  title: L(
    'Sec-ACE vs CyberGym-E2E vs Cybench vs CAIBench: pick on what counts as success',
    'Sec-ACE vs CyberGym-E2E vs Cybench vs CAIBench：按「什么算成功」来选',
  ),
  summary: L(
    'Cisco published Sec-ACE on 2 December 2026 — 1,294 challenges, 28 models, no model leading every family. It cannot be compared with Cybench, CyberGym-E2E or CAIBench, because each picks a different success predicate and a different access model, and scores fall as the predicate moves closer to finished engineering work. A high score is mostly a report on how generous the harness was.',
    'Cisco 于 2026 年 12 月 2 日发布了 Sec-ACE——1,294 道挑战、28 个模型，没有任何一个模型在所有任务族上领先。它无法与 Cybench、CyberGym-E2E 或 CAIBench 相比，因为这四者各自挑了不同的成功判据与不同的访问模型，而当判据越靠近「一份做完了的工程活」，分数就越低。一个高分，大体上是在报告那套测评环境有多宽厚。',
  ),
  tags: ['agent-comparison', 'evals', 'safety', 'open-source'],
};

export default post;
