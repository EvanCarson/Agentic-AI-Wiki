import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-15',
  slug: 'the-agent-logged-what-it-did-not-what-it-read',
  title: L(
    'The agent logged what it did, not what it read',
    '智能体记下了它做过什么，没记下它读过什么',
  ),
  summary: L(
    'Claude Duet left research preview on 10 December 2026 and now checks connected mail, calendars and chat every few hours in more than 150 countries. Every action it takes is logged; the far larger set of things it read and chose not to raise leaves no artifact at all — and that is where the liability sits.',
    'Claude Duet 于 2026 年 12 月 10 日退出研究预览，如今在 150 多个国家每隔几小时扫一遍已连接的邮件、日历与聊天。它采取的每一个动作都有日志；而它读过、却决定不提的那一大堆东西，根本不留下任何痕迹——而责任恰恰落在那里。',
  ),
  tags: ['observability', 'agentic-ai', 'governance', 'agent-ux'],
};

export default post;
