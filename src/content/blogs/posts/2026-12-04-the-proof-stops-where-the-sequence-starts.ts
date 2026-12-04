import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-04',
  slug: 'the-proof-stops-where-the-sequence-starts',
  title: L(
    'The proof stops where the sequence starts',
    '证明止于序列开始之处',
  ),
  summary: L(
    "AWS previewed Greenlight on 1 December 2026 — deny-by-default policy over agent tool calls, enforced outside the agent, checked by automated reasoning before deployment. The best sentence is a limitation in AWS's own Dogwood documentation: temporal conditions do not currently support the automated reasoning analysis tools Cedar provides. The clause you add because agents are sequential is the clause that leaves the analysable fragment. A Verified result also assumes the session starts with no history, cannot see a tool's return value, rounds amounts to four decimal places so \"more than 500.0\" lets 500.00004 through, and declines SQL and command-line rules outright — which makes the real takeaway a tool-design project, not a policy one.",
    'AWS 在 2026 年 12 月 1 日发布了 Greenlight 预览版——针对智能体工具调用的默认拒绝策略，在智能体之外强制执行，并在部署前用自动推理做检查。最精彩的一句话是 AWS 自己 Dogwood 文档里的一条限制：时序条件目前并不支持 Cedar 提供的那套自动推理分析工具。你因为智能体有序列才加上的那个子句，正是离开了可分析片段的那个子句。一个 Verified 的结果还假设会话从没有历史开始、看不到工具的返回值、把金额四舍五入到小数点后四位（于是「大于 500.0」会放过 500.00004），并且直接婉拒关于 SQL 和命令行的规则——这让真正的结论变成了一个工具设计项目，而不是一个策略项目。',
  ),
  tags: ['agentic-ai', 'safety', 'governance', 'infrastructure'],
};

export default post;
