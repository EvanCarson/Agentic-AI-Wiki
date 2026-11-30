import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-11-30',
  slug: 'locomo-vs-longmemeval-vs-memoryagentbench-vs-stale',
  title: L(
    'LoCoMo vs LongMemEval vs MemoryAgentBench vs STALE',
    'LoCoMo、LongMemEval、MemoryAgentBench 与 STALE 对比',
  ),
  summary: L(
    'All four are sold as memory benchmarks and only two score the failure that costs you money: knowing a stored fact is no longer true. LoCoMo, the one every vendor reports, has an audited 6.4% answer-key error rate and a judge that accepted up to 63% of deliberately wrong answers — larger than the margins being claimed on it. Pick on invalidation coverage, not on recall.',
    '四者都被当成记忆基准来卖，而只有两者为那个真正花你钱的失效打分：知道一条已存下来的事实不再成立。LoCoMo——每家厂商都报的那个——被审计出 6.4% 的答案键错误率，而它的评判器接受了多达 63% 的故意写错的答案，这比人们在它上面声称的领先幅度还大。请按失效覆盖面来挑，而不是按召回。',
  ),
  tags: ['agent-comparison', 'evals', 'memory', 'agentic-ai'],
};

export default post;
