import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-03',
  slug: 'forcing-the-tool-call-returns-400',
  title: L(
    'Forcing the tool call now returns a 400',
    '强制工具调用，如今返回 400',
  ),
  summary: L(
    'On Claude Opus 5.5, Sonnet 5.5, Fable 5.2, Mythos 5.2, Fable 5.1 and Mythos 5.1, tool_choice "any" and "tool" return a 400 error — the lever that guaranteed a tool call happened is gone from the newest models, and the documented replacement guarantees something else entirely: "auto" plus strict: true, which promises the arguments are schema-valid but never that a call occurs. The two were always different promises, and the one being withdrawn is the one that fought with thinking: forcing a tool skips the thinking block on every model that still accepts it. Also worth knowing before you migrate — a forced call emits no preamble text even if you ask for it, and changing tool_choice invalidates cached message blocks while leaving tool definitions cached.',
    '在 Claude Opus 5.5、Sonnet 5.5、Fable 5.2、Mythos 5.2、Fable 5.1 与 Mythos 5.1 上，tool_choice 的 "any" 与 "tool" 会返回 400 错误——那个保证「一次工具调用确实发生了」的杠杆，已经从最新的模型上消失；而文档给出的替代品保证的完全是另一件事："auto" 加 strict: true，它承诺参数符合 schema，却从不承诺调用会发生。这两者从来就是两个不同的承诺，而被撤掉的恰恰是那个与思考相冲突的：在仍然接受它的每一个模型上，强制工具调用都会跳过思考块。迁移之前还值得知道两件事——被强制的调用不会吐出任何前言文本，哪怕你明确要求；而改动 tool_choice 会让已缓存的消息块失效，同时工具定义仍然留在缓存里。',
  ),
  tags: ['agentic-ai', 'developer-tools', 'ecosystem', 'frontier-models'],
};

export default post;
