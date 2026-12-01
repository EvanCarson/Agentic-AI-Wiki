import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-01',
  slug: 'beir-vs-mteb-vs-rteb-vs-freshstack',
  title: L(
    'Four retrieval benchmarks rank the same models at ρ = 0.38',
    '四个检索基准给同一批模型的排名，相关性只有 ρ = 0.38',
  ),
  summary: L(
    'BEIR, MTEB, RTEB and FreshStack are not four opinions about retrieval quality — they are four answers to one question, "did this model train on the test set?", and the answer reorders the leaderboard. The RTEB paper reports rank correlation with BEIR and MTEB at ρ = 0.38, and the models quoted at 0.78–0.80 are quoted on the open half only. Pick an embedding model on its open-to-held-out gap, not on its rank.',
    'BEIR、MTEB、RTEB 与 FreshStack 不是关于检索质量的四种意见——它们是对同一个问题的四种回答："这个模型是不是在测试集上训练过？"，而这个回答会把排行榜重新排一遍。RTEB 论文报告它与 BEIR、MTEB 的排名相关性只有 ρ = 0.38，而那些被引用为 0.78–0.80 的模型，引用的只是公开那一半。挑嵌入模型要看它公开集与留出集之间的落差，而不是看排名。',
  ),
  tags: ['agent-comparison', 'evals', 'rag', 'ecosystem'],
};

export default post;
