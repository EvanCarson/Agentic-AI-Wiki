import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-29',
  slug: 'search-replace-vs-udiff-vs-apply-patch-vs-str-replace',
  title: L(
    'SEARCH/REPLACE vs udiff vs apply_patch vs str_replace: how coding agents write files',
    'SEARCH/REPLACE vs udiff vs apply_patch vs str_replace：编码智能体到底怎么写文件',
  ),
  summary: L(
    'The four edit formats coding agents use differ less in how often the model gets them right than in what happens when it gets them wrong. Aider raises a ValueError naming every failed SEARCH/REPLACE block; its unified-diff applier tries four successively looser strategies first; its apply_patch parser treats a missing envelope sentinel as a warning and parses anyway; and str_replace ships no matching code at all, so the uniqueness check and the error text are yours to write — and the obvious one-liner is silently wrong in Python and differently wrong in JavaScript.',
    '编码智能体在用的这四种编辑格式，真正的差别不在「模型多常写对」，而在「写错时会发生什么」。Aider 会抛出一个点名每一个失败 SEARCH/REPLACE 块的 ValueError；它的 unified-diff 应用器会先依次尝试四种越来越宽松的策略；它的 apply_patch 解析器把缺失的信封哨兵当成一条警告、照样往下解析；而 str_replace 根本不附带任何匹配代码，于是唯一性检查与错误文案都要你自己写——而那个显而易见的一行写法，在 Python 里是静默错的，在 JavaScript 里则错得不一样。',
  ),
  tags: ['agent-comparison', 'coding-agents', 'developer-tools', 'agentic-ai'],
};

export default post;
