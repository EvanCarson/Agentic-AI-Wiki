import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-24',
  slug: 'grpo-vs-dapo-vs-gspo-vs-cispo',
  title: L(
    'GRPO vs DAPO vs GSPO vs CISPO: four edits to one objective',
    'GRPO、DAPO、GSPO、CISPO：对同一个目标函数的四处改动',
  ),
  summary: L(
    'Three of these four edits argue about which tokens keep their gradient, and in every framework that argument is one config key. The fourth changes which tasks enter the batch at all — and in DAPO\'s own cumulative ablation that is the single largest step, worth more than every clipping change combined. Tune the sampler before you tune the clip range.',
    '这四处改动里有三处争的是「哪些 token 保住自己的梯度」，而在任何一个框架里，这场争论都只是一个配置键。第四处改的是「哪些任务根本能不能进到这一批」——在 DAPO 自己的累积消融里，这一步是单项增益最大的一步，比所有裁剪类改动加起来还值钱。先调采样器，再调裁剪区间。',
  ),
  tags: ['agent-comparison', 'reinforcement-learning', 'open-source', 'evals'],
};

export default post;
