import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-30',
  slug: 'the-deprecation-warning-is-the-cheap-half',
  title: L(
    'The deprecation warning is the cheap half',
    '弃用警告是便宜的那一半',
  ),
  summary: L(
    'Microsoft\u2019s Agent Framework removes its legacy memory APIs after 31 December 2026, announced 48 days ahead in python-1.26.0. The warnings are the cheap half: the same note says the replacement "uses a different storage layout", "does not automatically extract memories or provide transcript history, and does not migrate existing files", and is session-scoped by default \u2014 so an agent that upgrades cleanly and passes every test can quietly stop remembering anyone, with no stack trace and no deploy marker to blame.',
    '微软的 Agent Framework 将在 2026 年 12 月 31 日之后移除遗留的记忆 API，这一点在 python-1.26.0 里提前 48 天宣告过。那些警告是便宜的那一半：同一段说明还写着，替代品「使用不同的存储布局」、「不会自动抽取记忆，也不提供对话记录历史，而且不会迁移已有的文件」，并且默认是会话级的——于是一个升级干净、测试全绿的智能体，可能悄悄地谁也不再记得，既没有调用栈，也没有一个可以归咎的发布标记。',
  ),
  tags: ['agent-frameworks', 'memory', 'developer-tools', 'open-source', 'agentic-ai'],
};

export default post;
