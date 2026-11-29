import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-11-29',
  slug: 'the-new-rule-was-judged-by-the-old-one',
  title: L(
    'The new rule was judged by the old one',
    '新规则由旧规则来判',
  ),
  summary: L(
    'Claude Ship arrived on 23 November 2026 with an agent that can post an approving review. The part worth reading is where the rule lives: a policy file on the default branch, so a change to the rule is judged by the copy already merged — and Anthropic spends the second rule of its own starter policy protecting that file.',
    '2026 年 11 月 23 日，Claude Ship 带着一个能发出批准评审的智能体到场。真正值得读的是那条规则住在哪里：默认分支上的一个策略文件——于是对规则的改动，由已经合入的那份副本来裁决；而 Anthropic 自家起步策略的第二条规则，花在保护这个文件上。',
  ),
  tags: ['agentic-ai', 'coding-agents', 'governance', 'safety', 'developer-tools'],
};

export default post;
