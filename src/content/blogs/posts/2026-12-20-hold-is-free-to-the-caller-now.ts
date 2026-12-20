import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-20',
  slug: 'hold-is-free-to-the-caller-now',
  title: L(
    'Hold is free to the caller now',
    '如今等待接听对主叫是免费的',
  ),
  summary: L(
    "Google's free Gemini agent started phoning US businesses on 14 December 2026 — disclosed as an AI, recorded, with a published business opt-out and a user-set spending budget. That is the cooperative best case, and it still breaks the queue: every rationing device on a phone line taxes the caller's patience, and abandonment is an input to the staffing formula rather than a side effect. Publish the answer, make the callback the default, and re-run your service level with the dropouts set to zero.",
    '2026 年 12 月 14 日起，Google 免费的 Gemini 智能体开始打电话给美国商家——开场披露自己是 AI、通话录音、为商家提供公开的退出页面，花费还受用户设定的预算约束。这已经是最配合的情形，而它照样会把队列搞坏：电话线上的每一样分流装置征的都是主叫的耐心税，而「有人会挂断」是排班公式的一项输入，不是副作用。把答案公开出去、把回拨做成默认项，并把挂断率设为零重算一遍你的服务水平。',
  ),
  tags: ['voice-agents', 'agentic-ai', 'ecosystem', 'agent-ux'],
};

export default post;
