import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-28',
  title: L(
    'Two AI Blog posts, two new pages, and the reflection deep-dive rebuilt',
    '两篇博客、两个新页面，以及重写的反思深入解析',
  ),
  items: [
    L(
      'AI Blog — "The reference servers patch weekly; your copy does not". Ten releases of the MCP reference servers between 25 October and 25 December 2026 fixed 66 advisories in their own code: 8, 6, 8, 8, then 32 in v2.7.0 alone (the project\'s own split is "5 critical, 11 high, 9 medium, 7 low", with 20 of the 32 and all five critical in mcp-server-git), then 1, 2 and 1. The repository has 12.1k forks and a README calling these servers reference implementations, "not as production-ready solutions" — so the advisory stream is a free threat model, and a fork has no channel to receive it. Sorts the 66 into four reproducible shapes, and notes the two things that stop even a registry install: calendar versions behind a SemVer range, and the Python 3.11 floor that arrived with v2.10.0.',
      'AI 博客——《参考服务器每周打补丁，你那份副本不会》。MCP 参考服务器在 2026 年 10 月 25 日至 12 月 25 日之间的十次发布，修掉了它们自身代码里的 66 条安全公告：8、6、8、8，然后单是 v2.7.0 就有 32 条（项目自己给的分布是「5 条严重、11 条高、9 条中、7 条低」，其中 20 条以及全部 5 条严重都出在 mcp-server-git），之后是 1、2、1。这个仓库有 1.21 万个 fork，而 README 却把这些服务器称作参考实现、「不是生产就绪的方案」——于是这条公告流成了一份免费的威胁模型，而一个 fork 压根没有通道去接收它。文中把这 66 条归入四种可复现的形状，并点出连「从包仓库安装」都会被挡住的两件事：被 SemVer 范围挡在外面的日历版本号，以及随 v2.10.0 一起到来的 Python 3.11 下限。',
    ),
    L(
      'AI Blog — "Anthropic vs OpenAI vs Vertex vs Bedrock: the bill knows your key, not your task". Four provider spend APIs, and the finest cost bucket in all four is one day. Anthropic groups usage by key, workspace, model, service tier, context window, inference geo and speed at 1m/1h/1d (1,440/168/31 buckets) but costs only daily; OpenAI\'s costs reference supports 1d only, grouped by project, key, user, line item, model family, API source and completion window; Vertex puts the dimension in the request as a label, capped near 1,000 values per key for the billing account\'s lifetime with no backfill; Bedrock attributes to a tagged inference profile any caller can bypass with a raw model id. Plus the line items that join to nothing — Priority Tier absent from the cost endpoint, code execution absent from usage, playground traffic with a null api_key_id.',
      'AI 博客——《Anthropic、OpenAI、Vertex 与 Bedrock：账单认得你的 key，不认得你的任务》。四家厂商的开销 API，最细的成本粒度都是一天。Anthropic 可按 key、工作区、模型、服务层级、上下文窗口、推理地域与速度在 1m/1h/1d 上分组（上限 1,440/168/31 个桶），但成本只有按天的；OpenAI 的成本参考文档只支持 1d，可按项目、key、用户、行项目、模型族、API 来源与完成窗口分组；Vertex 把维度放进请求里当标签，但每个键在计费账户生命周期内约只有 1,000 个取值、且没有回填；Bedrock 归因到一个带标签的推理配置档，而任何调用方传个裸模型 id 就能绕过它。另有那些接不上账的行项目——优先层级不计入成本端点、代码执行不计入用量端点、playground 流量的 api_key_id 为 null。',
    ),
    L(
      'New Deep-Dive (Agent Security, S20) — "Wrapping a command-line tool". A tool named git_status ran an attacker\'s program in December 2026 on a server whose HARDENED_CONFIG already pointed core.hooksPath at the null device, because Git 2.54 added hook.<name>.command and the hardening covered only hook scripts (GHSA-j4hr-p3xr-v32q, CVSS 7.8, patched 2026.12.5; a post-index-change hook fires whenever Git writes the index). Adds the second allowlist criterion that "is it a general-purpose network client?" misses — does this binary take instructions from the task\'s own data? — and argues the boundary belongs at the process, not at a deny-list of config keys you will never finish chasing.',
      '新增深入解析（智能体安全，S20）——《包装一个命令行工具》。2026 年 12 月，一个叫 git_status 的工具在一台 HARDENED_CONFIG 早已把 core.hooksPath 指向空设备的服务器上运行了攻击者的程序，因为 Git 2.54 新增了 hook.<name>.command、而那份加固只盖住了钩子脚本（GHSA-j4hr-p3xr-v32q，CVSS 7.8，于 2026.12.5 修复；post-index-change 钩子在 Git 每次写索引时都会触发）。本文补上「它是不是通用网络客户端？」这条判据所漏掉的第二条——这个可执行文件会不会从任务自带的数据里接受指令？——并主张边界属于进程，而不属于一份你永远追不完的配置项拒绝清单。',
    ),
    L(
      'New Playbook (Voice & Realtime Agents, V32) — "When the caller hangs up mid-transaction". LiveKit\'s DisconnectReason enumerates seventeen ways a participant can leave and exactly one, CLIENT_INITIATED, means the human chose to go — so code that branches on "disconnected" treats an abandoned call and a dead media path identically, and UNKNOWN_REASON being value zero means an unset field looks like a mystery. A hangup is the loss of the confirmation channel, not the end of the task: three commit-point placements, a staged-write key that must not contain the session id, why a hangup voids a half-finished authentication, and the wall-clock deadline that catches the drop which fires no event at all.',
      '新增实战手册（语音与实时智能体，V32）——《来电者在交易做到一半时挂断》。LiveKit 的 DisconnectReason 列了十七种「参与者离开」的方式，其中恰好只有 CLIENT_INITIATED 一种意味着那个人是自己决定走的——所以照「已断开」来分支的代码，会把「来电者放弃了」和「媒体通路死了」同等对待；而 UNKNOWN_REASON 取值为零，意味着一个没赋值的字段看上去就像一桩悬案。挂断是确认通道的丢失，不是任务的结束：三种提交点放置方式、一个绝不能把会话 id 放进去的暂存写入键、挂断为何让一次做到一半的身份核验作废，以及那条用来逮住「压根不产生事件」的掉线的挂钟期限。',
    ),
    L(
      'Rebuilt — Deep-Dive "Reflection — verify, critique, revise" (Architectures & Patterns, D4), 823 to 1,998 English words: it now argues that reflection pays for the information the critique brings, not for the act of critiquing. Your critique round competes with one the model makes for free, since thinking is on by default on the Claude Messages API, billed as output tokens whether or not you see it, with earlier thinking blocks staying in context as input and budget_tokens deprecated and rejected with a 400 on Claude 4.7 and later. Keeps Huang et al. (ICLR 2024) on intrinsic self-correction, adds the history-rewriting hazard that silently invalidates thinking-block signatures, and hands the cross-episode half of the pattern to the page that already measures its danger.',
      '重写——深入解析《反思——验证、批评、修订》（架构与模式，D4），英文 823 字增至 1,998 字：它现在主张反思买的是批评带来的信息，而不是「批评」这个动作。你那一轮批评要和模型免费做的一轮较劲，因为 Claude Messages API 上思考默认开启、无论你看不看得到都按输出 token 计费，更早的思考块还会留在上下文里计为输入，而 budget_tokens 已被弃用、在 Claude 4.7 及之后会以 400 被拒。文中保留了 Huang 等（ICLR 2024）关于内生式自我纠正的结论，新增了那道会悄悄让思考块签名失效的「改写历史」陷阱，并把这个模式跨幕的那一半交给了那个已经把它的危险量化过的页面。',
    ),
  ],
  lines: ['dd', 'pb', 'bl'],
};

export default entry;
