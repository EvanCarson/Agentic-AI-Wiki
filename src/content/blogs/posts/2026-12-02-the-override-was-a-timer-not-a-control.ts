import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-02',
  slug: 'the-override-was-a-timer-not-a-control',
  title: L(
    'The override was a timer, not a control',
    '那个开关是一只计时器，不是一道控制',
  ),
  summary: L(
    "VS Code 1.142 shipped an enterprise-managed setting so organizations could keep the Local agent harness as their default. VS Code 1.146 deprecated that harness and set removal for February 2027 — and the setting goes with it. Read the two releases together and the setting's real function is legible: it was never a policy instrument, it was a migration window with a name. Meanwhile the agent loop moved out of the extension host and into the Agent Host, a separate process that outlives the client, and 1.148's protocol revision is where all the new capability now lands. The durable lesson is about vendor flags, not about editors.",
    'VS Code 1.142 发布了一项企业托管设置，让组织可以把 Local 智能体 harness 继续作为默认。VS Code 1.146 弃用了这个 harness，并把移除时间定在 2027 年 2 月——而那项设置也随之一起消失。把这两次发布放在一起读，那项设置真正的功能就看得清楚了：它从来不是一件政策工具，而是一个起了名字的迁移窗口。与此同时，智能体循环已经从扩展宿主搬进了 Agent Host——一个比客户端活得更久的独立进程——而 1.148 的协议修订正是如今所有新能力的落脚处。真正耐久的那一课讲的是厂商开关，不是编辑器。',
  ),
  tags: ['developer-tools', 'coding-agents', 'ecosystem', 'infrastructure', 'governance'],
};

export default post;
