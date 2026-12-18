import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-18',
  slug: 'the-stream-is-live-the-record-is-a-summary',
  title: L(
    'The stream is live, the record is a summary',
    '画面是实时流，留下的却只是一份摘要',
  ),
  summary: L(
    "OpenAI's Skydive, launched 14 December 2026, replaces the screenshot loop with a live video feed of the Mac screen — and OpenAI says it stores no screen images, video or audio at all. That is a better privacy posture and a worse evidentiary one, and they are the same decision: in the old architecture the frame was simultaneously the model's input and the only record of what the agent saw, so removing the frame removes the artefact your incident review was built on. On OpenAI's own description nothing about the screen is retained by default: the transcript, the screen summary and the record of actions exist only if a safety check flagged a concern.",
    'OpenAI 于 2026 年 12 月 14 日发布的 Skydive，用一路实时的 Mac 屏幕视频取代了截图循环——而 OpenAI 表示它完全不存储屏幕图像、视频或音频。这既是更好的隐私姿态，也是更差的证据姿态，而两者本是同一个决定：在旧架构里，那一帧画面同时是模型的输入和「智能体看到了什么」的唯一记录，所以拿掉这一帧，也就拿掉了你的事故复盘赖以成立的那件物证。而按 OpenAI 自己的说法，默认情况下关于屏幕的一切都不会被保留：对话记录、屏幕文字摘要和操作记录，只有在安全检查标记出问题时才会存在。',
  ),
  tags: ['computer-use', 'agentic-ai', 'observability', 'safety', 'frontier-models'],
};

export default post;
