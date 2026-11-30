import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-11-30',
  slug: 'the-alert-said-blocked-the-agent-read-it-anyway',
  title: L(
    'The alert said blocked, the agent read it anyway',
    '告警说「已拦截」，智能体照读不误',
  ),
  summary: L(
    "Microsoft's runtime protection for local AI agents documents two known issues in the same direction: in Block mode Claude Code might process a tool response the alert says was blocked, and in Audit mode an alert can be titled \"blocked\" when nothing was. The word in the telemetry is a fact about which detector fired, not about what was prevented — and the enforcement point explains why.",
    '微软面向本地 AI 智能体的运行时防护，记载了两个方向一致的已知问题：在 Block 模式下，Claude Code 可能照样处理一条告警声称已被拦截的工具响应；而在 Audit 模式下，一条告警的标题可能写着「已拦截」，而其实什么都没拦。遥测里的那个词，是关于「哪个探测器触发了」的事实，不是关于「什么被阻止了」的事实——而执行点解释了为什么。',
  ),
  tags: ['agentic-ai', 'safety', 'prompt-injection', 'observability', 'coding-agents'],
};

export default post;
