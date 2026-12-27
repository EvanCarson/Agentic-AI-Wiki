import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-27',
  title: L(
    'Two AI Blog posts, two new pages, and the error-recovery deep-dive rebuilt',
    '两篇博客、两个新页面，以及重写的错误恢复深入解析',
  ),
  items: [
    L(
      'AI Blog — "Prompt caching: who decides what gets cached, and who pays for the write". All four major APIs now cache prefixes automatically, so the explicit breakpoint stopped being the on-switch and became the lever that declines a write. The two largest vendors moved opposite ways: OpenAI added explicit breakpoints alongside GPT-6 in September 2026 (mode defaults to implicit, four writes per request, ttl fixed at 30m), while Gemini 4 does not support explicit caching at all and bills writes at 1.25x base input from 12 January 2027. With the Claude numbers that set the break-even — 1.25x write at 5 minutes, 2x at 1 hour, reads at 0.1x and as low as 0.025x on Fable 5.2 — and the four-breakpoint limit that returns a 400 once automatic caching needs a slot.',
      'AI 博客——《提示词缓存：谁决定缓存什么，以及谁为写入付钱》。四家主要 API 如今都会自动缓存前缀，于是显式断点不再是开关，而成了「拒绝一次写入」的杠杆。两家最大的厂商朝相反方向走了：OpenAI 在 2026 年 9 月随 GPT-6 加上了显式断点（mode 默认 implicit、每请求四次写入、ttl 固定 30m），而 Gemini 4 压根不支持显式缓存，并自 2027 年 1 月 12 日起按基础输入价的 1.25 倍收取写入费。文中带上了决定盈亏平衡点的那组 Claude 数字——5 分钟写入 1.25 倍、1 小时 2 倍、读取 0.1 倍、在 Fable 5.2 上低至 0.025 倍——以及那个「自动缓存要槽位时就返回 400」的四断点上限。',
    ),
    L(
      'AI Blog — "The hardening shipped as a minor release". Microsoft Agent Framework\'s .NET 1.29.0 (7 December 2026) tells you to pass allowedHosts when fetching an agent card and notes that "null allows any host"; read backwards, that is a disclosure about every earlier version. Four releases in five weeks closed the same four categories of default — network destinations, execution budget (30 seconds on Hyperlight and Monty), path confinement ("resetting the working directory is not filesystem confinement"), and error redaction. One hardening cost capability: MCP failures now return fixed text instead of exception text, which is safer and worse for recovery.',
      'AI 博客——《加固是以一次小版本发布的形式来的》。Microsoft Agent Framework 的 .NET 1.29.0（2026 年 12 月 7 日）要求你在取 agent card 时传入 allowedHosts，并注明「null 允许任何主机」；倒过来读，那是一次关于所有更早版本的披露。五周之内的四次发布关上了同样四类默认值——网络目的地、执行预算（Hyperlight 与 Monty 各 30 秒）、路径限制（「重置工作目录不是文件系统限制」）以及错误脱敏。其中一项加固是拿能力换来的：MCP 失败现在返回固定文本而非异常文本，更安全，但对恢复更不利。',
    ),
    L(
      'New Deep-Dive (Architectures & Patterns, D16) — "Caching tool results". A tool-result cache saves none of your token bill, because a hit still appends a full tool_result block that every later step re-reads; what it can lose for you is a permission boundary, since the obvious key omits who asked. Keys on (tool, args, tenant, subject, scopes, schema_version), why the 2026-07-28 spec line "clients MUST consider tool annotations to be untrusted" rules out deriving cacheability from readOnlyHint, the as_of field that stops the model quoting an eleven-minute-old price as current, and read-your-own-writes.',
      '新增深入解析（架构与模式，D16）——《缓存工具结果》。工具结果缓存一分 token 账单都省不下，因为一次命中照样会追加一个完整的 tool_result 块、而之后每一步都要重读它；它可能替你弄丢的，是一道权限边界——因为那个显而易见的键漏掉了「是谁在问」。本文讲以 (tool, args, tenant, subject, scopes, schema_version) 为键、2026-07-28 规范那句「客户端必须把工具注解视为不可信」为何堵死了从 readOnlyHint 推导可缓存性这条路、那个让模型不再把十一分钟前的价格说成「当前价格」的 as_of 字段，以及「读到自己刚写的」。',
    ),
    L(
      'New Playbook (Agent UX & Human Interaction, H33) — "Exporting the run record". Google announced Jules\'s wind-down on 29 October 2026, made it read-only from 11 November and shuts it off on 31 December: seven weeks to get something out of a product that had been acting on your repositories for months. That deadline exposes which artifact you built — the chat, which nobody needs, or the tool-call ledger with ids, timestamps and the identity it acted as. Six ledger fields, the four things that cannot be exported and must be named in a manifest, why sharing defaults to the ledger rather than the payloads, and a four-question drill.',
      '新增实战手册（智能体体验与人机交互，H33）——《把运行记录导出来》。Google 在 2026 年 10 月 29 日宣布 Jules 收摊，11 月 11 日起置为只读，12 月 31 日关停：七周时间，去从一个已经在你仓库上动了好几个月手的产品里取出点什么。这个期限会暴露你造的是哪一样东西——没人需要的聊天记录，还是那份带 id、时间戳与「以谁的身份行动」的工具调用流水账。本文讲流水账的六个字段、四类带不走且必须在清单里点名的东西、分享为何该默认给流水账而不是载荷，以及一套四问演练。',
    ),
    L(
      'Rebuilt — Deep-Dive "Tool-Use Loops & Error Recovery" (D7), the most-linked thin page in the section (902 to 1,759 words), now argues that error recovery is a routing problem before it is a retry problem. The MCP specification of 28 July 2026 says clients SHOULD give tool execution errors to the model and merely MAY give it protocol errors, so an exception that bubbles into a JSON-RPC -32603 moves a fixable failure onto the channel the host may swallow — the Ruby SDK did exactly that until a 2026 fix. New: a five-class routing table, the Claude API rule that every tool_use needs a tool_result even when the tool failed, Anthropic\'s own instruction to "limit how many retries your loop allows", and why the result channel is also the injection channel.',
      '重写——深入解析《工具使用循环与错误恢复》（D7），本节中被引用最多的那个单薄页面（902 字增至 1,759 字），现在主张错误恢复首先是一个路由问题、其次才是重试问题。2026 年 7 月 28 日的 MCP 规范规定，客户端「应当」把工具执行错误交给模型，而只是「可以」把协议错误交给它——所以一个冒泡成 JSON-RPC -32603 的异常，等于把一个本可修复的失败挪到了宿主有权吞掉的通道上；Ruby SDK 一直如此，直到 2026 年的一次修复。新增内容：一张五类路由表、Claude API 那条「每个 tool_use 都必须有 tool_result（哪怕工具失败了）」的规则、Anthropic 自己那句「限制你的循环允许多少次重试」，以及结果通道为何同时也是注入通道。',
    ),
  ],
  lines: ['dd', 'pb', 'bl'],
};

export default entry;
