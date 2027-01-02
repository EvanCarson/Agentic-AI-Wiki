import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2027-01-02',
  slug: 'recall-ai-vs-meeting-baas-vs-attendee-vs-zoom-rtms',
  title: L(
    'Recall.ai vs Meeting BaaS vs Attendee vs Zoom RTMS: who owns the join',
    'Recall.ai、Meeting BaaS、Attendee 与 Zoom RTMS：这次「加入」归谁所有',
  ),
  summary: L(
    'Google turns off the Meet Media API on 15 January 2027 and it never left Developer Preview, while Zoom RTMS has been generally available since June 2025 with no bot in the roster — so real-time meeting access is a revocable, per-platform grant, not a converging standard. The three bot APIs land within roughly 2x of each other on list price, which is why price should not decide this; who owns the join should.',
    'Google 将在 2027 年 1 月 15 日关停 Meet Media API，而它从未走出过开发者预览；与此同时 Zoom RTMS 自 2025 年 6 月起就已正式可用，且名单里不会多出一个机器人——所以对会议的实时访问是一项可撤销、按平台而异的授权，而不是一个正在收敛的标准。三家 bot API 的标价彼此相差不到两倍，正因如此，决定权不该交给价格，而该交给「这次加入归谁所有」。',
  ),
  tags: ['agent-comparison', 'infrastructure', 'voice-agents', 'open-source'],
};

export default post;
