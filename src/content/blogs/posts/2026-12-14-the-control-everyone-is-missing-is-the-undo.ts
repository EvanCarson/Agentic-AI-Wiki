import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-14',
  slug: 'the-control-everyone-is-missing-is-the-undo',
  title: L(
    'The control everyone is missing is the undo',
    '大家缺的那一环，是撤销',
  ),
  summary: L(
    'EY surveyed 1,754 senior leaders: 99% had an AI agent issue or near miss in the past year, 41% let agents approve material business decisions, and 6% can monitor, detect and recover across most of their agents. The missing link is almost always the third one, and detection without reversal is just a better-documented loss.',
    'EY 调研了 1,754 位高管：过去一年里 99% 的组织出过 AI 智能体的问题或险情，41% 已允许智能体批准重大业务决策，而只有 6% 能在大部分智能体上做到监控、检测与恢复。缺的几乎总是第三环——没有撤销能力的检测，只是把损失记录得更清楚而已。',
  ),
  tags: ['governance', 'agentic-ai', 'safety'],
};

export default post;
