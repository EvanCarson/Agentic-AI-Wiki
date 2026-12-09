import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-09',
  slug: 'the-agent-can-draw-the-button-not-press-it',
  title: L(
    'The agent can draw the button, not press it',
    '智能体画得出那个按钮，按不下去',
  ),
  summary: L(
    'A2UI 1.0 added calls in both directions between agent and renderer — and defaulted every catalog function to allowedCallers: rendererOnly, so the agent can describe a button it cannot invoke. Human-in-the-loop stopped being a prompt convention and became a field on the wire. It is also one edit away from being switched off.',
    'A2UI 1.0 给智能体与渲染器之间加上了双向调用——同时把每一个目录函数默认设为 allowedCallers: rendererOnly，于是智能体能描述一个它按不动的按钮。人在环中不再是提示词层面的约定，而成了协议线上的一个字段。而它离被关掉，也只差一次编辑。',
  ),
  tags: ['protocols', 'agent-ux', 'safety'],
};

export default post;
