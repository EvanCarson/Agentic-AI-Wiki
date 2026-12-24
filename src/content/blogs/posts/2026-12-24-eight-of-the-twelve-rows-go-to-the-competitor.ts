import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-24',
  slug: 'eight-of-the-twelve-rows-go-to-the-competitor',
  title: L(
    'Eight of the twelve rows go to the competitor',
    '十二行里有八行归了对手',
  ),
  summary: L(
    'Amazon launched Ergo on 1 December 2026 with a head-to-head table in which Kimi K3.1 Pro wins eight of twelve metrics, under a sentence claiming first place. Both are accurate — the distance between them is the qualifier "U.S. open-weights". Three of Ergo\'s four wins are on Amazon\'s own internal suite, and the only row measured on one harness for both models is the cost-and-time pair.',
    'Amazon 在 2026 年 12 月 1 日发布 Ergo，附带的对比表里 Kimi K3.1 Pro 赢下了十二项指标中的八项，而表格上方的那句话写着「第一」。两者都属实——它们之间的距离，就是「美国开放权重模型」这个限定语。Ergo 的四项胜绩中有三项出自 Amazon 自家的内部评测集，而整张表里唯一用同一套 harness 同时量过两个模型的，是成本与耗时那一对数字。',
  ),
  tags: ['frontier-models', 'open-source', 'evals', 'coding-agents', 'ecosystem'],
};

export default post;
