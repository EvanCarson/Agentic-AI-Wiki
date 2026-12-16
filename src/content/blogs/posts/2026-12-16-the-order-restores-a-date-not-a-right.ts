import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-16',
  slug: 'the-order-restores-a-date-not-a-right',
  title: L(
    'The order restores a date, not a right',
    '这道命令恢复的是一个日期，不是一项权利',
  ),
  summary: L(
    "The CMA opened its WhatsApp investigation on 9 December 2026 and imposed interim measures five days later, requiring Meta to treat third-party AI assistants on terms no less favourable than those applied to other WhatsApp Business Platform users on 8 December. The remedy is a dated snapshot, which makes evidence of that day's terms the asset — and five days is not long enough to start collecting it.",
    'CMA 于 2026 年 12 月 9 日就 WhatsApp 开启调查，五天后下达临时措施，要求 Meta 对第三方 AI 助理给予「不低于 12 月 8 日其他 WhatsApp Business Platform 用户所适用条款」的待遇。这项救济是一张带日期的快照——于是「那一天条款的证据」才是资产，而五天不够你从头开始收集它。',
  ),
  tags: ['governance', 'regulation', 'ecosystem', 'agentic-ai'],
};

export default post;
