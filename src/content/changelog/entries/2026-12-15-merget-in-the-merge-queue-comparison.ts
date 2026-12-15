import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-15',
  title: L(
    'Merget joins the merge queue comparison',
    'Merget 加入合并队列对比',
  ),
  items: [
    L(
      'AI Blog — the merge queue comparison, now titled GitHub Merge Queue vs Trunk vs Mergify vs Aviator vs Merget, covers a fifth product, Merget, from its own documentation: a row in the at-a-glance table and the capability matrix, a section on its code-graph ordering, conflict resolution before CI, batch bisection, single landing order with an optional passing lane, and GitHub.com-only SaaS deployment, plus a row in "When to pick which" for agent-heavy GitHub.com repositories with no build graph.',
      'AI 博客 —— 合并队列对比一文更名为《GitHub Merge Queue、Trunk、Mergify、Aviator 与 Merget 对比》，新增第五款产品 Merget，内容取自其自身文档：速览表与能力矩阵各加一行；新增一节，讲它的代码图排序、CI 之前的冲突解决、批次二分定位、每分支单一落地顺序外加可选超车道，以及仅限 GitHub.com 的 SaaS 部署；并在「何时选哪个」里为没有构建图、智能体占比高的 GitHub.com 仓库加了一行。',
    ),
  ],
  lines: ['bl'],
};

export default entry;
