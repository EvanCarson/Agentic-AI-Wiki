import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2027-01-02',
  title: L(
    'Two AI Blog posts, two new pages, and capability discovery rebuilt',
    '两篇博客、两个新页面，以及重写的「能力发现」',
  ),
  items: [
    L(
      'AI Blog — "Recall.ai vs Meeting BaaS vs Attendee vs Zoom RTMS: who owns the join". Google announced the Meet Media API wind-down on 28 October 2026 and switches its endpoints off on 15 January 2027, having never taken it out of Developer Preview; Zoom RTMS has been generally available since 25 June 2025, delivers per-participant audio, video and transcript over WebSocket with nothing in the roster, and caps concurrency at a default 2,000 streams. So real-time meeting access is a revocable per-platform grant, not a converging standard. The three bot APIs sit inside roughly $0.35-$0.65 per recording hour on third-party list prices, which is why price should not decide this: Attendee is the only self-hostable one and its Elastic License 2.0 permits self-hosting while forbidding resale as a managed service, and only a joining client can speak in the meeting.',
      'AI 博客——《Recall.ai、Meeting BaaS、Attendee 与 Zoom RTMS：这次「加入」归谁所有》。Google 已于 2026 年 10 月 28 日宣布 Meet Media API 逐步关停，端点将在 2027 年 1 月 15 日停服，而它始终没有走出开发者预览；Zoom RTMS 则自 2025 年 6 月 25 日起正式可用，通过 WebSocket 按参会者逐路交付音频、视频与转写，名单里不会多出任何东西，并发默认封顶 2000 路。所以对会议的实时访问是一项可撤销、按平台而异的授权，而不是一个正在收敛的标准。三家 bot API 在第三方标价上都落在大约 $0.35-$0.65 每录制小时之内，正因如此，决定权不该交给价格：Attendee 是唯一可自托管的一个，其 Elastic License 2.0 允许自托管、却禁止作为受管服务转售；而只有「加入会议的客户端」才能在会上说话。',
    ),
    L(
      'AI Blog — "The protocol shipped, the permission did not". Amazon Ads began accepting MCP protocol version 2026-07-28 on its MCP server on 8 December 2026 — optional, existing connections untouched, no announced end date for the older revisions — and a release two days later added create, update and delete tools for advertising audiences, which is a capability change rather than a protocol one. Google meanwhile updated the Prohibited Activities section of its Platform Program Policies to require explicit permission for AI agents and autonomous browsers on Ad Manager and Display & Video 360 from January 2027, with no grant mechanism published; Google Ads is not in scope, and the "ban" framing in the coverage is wrong about that. Both changes are one event: the protocol layer says what is possible, the contract layer says who may.',
      'AI 博客——《协议发了，许可没发》。Amazon Ads 自 2026 年 12 月 8 日起在其 MCP 服务器上开始接受 MCP 协议版本 2026-07-28——可选、现有连接不受影响、旧修订版未宣布任何终止日期——而两天后的一次发布又为广告受众加上了创建、更新与删除工具，那是一次能力变更，不是协议变更。与此同时，Google 更新了其 Platform Program Policies 的「禁止行为」一节，要求 AI 智能体与自主浏览器自 2027 年 1 月起在 Ad Manager 与 Display & Video 360 上取得明确许可，却没有公布任何授予机制；Google Ads 不在范围内，而报道里「封杀」那个说法在这一点上是错的。两次变更其实是同一个事件：协议层说的是什么是可能的，合同层说的是谁被允许。',
    ),
    L(
      'New Playbook (Domain Playbooks, Y49) — "Meeting-assistant agents". The verbatim transcript is the liability and the decisions are the product, so build the pipeline to delete the transcript in 24-72 hours and keep only decisions, actions, owners and dates — capture route, consent gate and accuracy bar all fall out of that one choice. Consent is held by people who are not your users, so it gates on calendar metadata you already have and fails closed. And measure diarization error separately from word error rate, because an attribution slip does not degrade a quote, it fabricates one.',
      '新增实操手册（领域手册，Y49）——《会议助理智能体》。逐字记录是负债、那些决定才是产品，所以把流水线建成「24–72 小时内删掉逐字稿、只留决定、行动项、责任人与日期」的样子——采集路线、同意闸门与准确率标准都从这一个选择里长出来。同意权握在一些并不是你用户的人手里，所以它要靠你本来就有的日历元数据来设闸，并且失败即关闭。还有，把说话人分离的错误从词错误率里单独拎出来测，因为一次归属失误不是让引语变差，而是凭空造出一句引语。',
    ),
    L(
      'New Operation (AgentOps, O46) — "Cancelling a run in flight". Stop buys you the tokens not yet generated and nothing else, and because streaming APIs report usage in the final event — Anthropic in the trailing message_delta, OpenAI-compatible endpoints only with stream_options.include_usage — the runs you cancel are the runs your ledger records as zero tokens, a missing row rather than a wrong one. Under MCP 2026-07-28 a client disconnect MUST be treated as cancellation and SSE resumability, Last-Event-ID and ping are all gone, so every proxy idle-timeout in the path is now a cancellation source and a retry is a new request rather than a resume. Derive idempotency keys from the tool call, not from the attempt.',
      '新增运维页（AgentOps，O46）——《取消一次正在进行的运行》。「停止」只为你买下那些尚未生成的 token，别的什么都没有；而由于流式 API 是在最后一个事件里上报用量——Anthropic 在收尾的 message_delta 里，OpenAI 兼容端点则只有设了 stream_options.include_usage 才有——被你取消的那些运行，正是台账里记作零 token 的那些：那是一行缺失，而不是一行写错。在 MCP 2026-07-28 之下，客户端断连 MUST 被当作取消，而 SSE 可续传、Last-Event-ID 与 ping 统统没了，于是路径上每一个代理的空闲超时如今都成了取消源，重试也成了一次新请求而非续传。幂等键要从工具调用派生，而不是从这次尝试派生。',
    ),
    L(
      'Rebuilt Deep-Dive (Protocols & Interop, P6) — "Capability discovery and negotiation", 908 to roughly 2,000 words. Its central code block still showed the initialize handshake at protocolVersion 2025-06-18, a mechanism the 2026-07-28 revision deleted. It now argues that discovery stopped being an event and became a cached document: results from server/discover and tools/list MUST carry ttlMs and cacheScope, so a 15-minute TTL means 12.5 minutes of showing the model a tool that was removed, and a 404 on the dead name reads to an agent loop as a broken transport. Worse, a per-tenant catalogue marked cacheScope public lets a shared gateway serve one tenant tool descriptions authored for another — and descriptions are prompt material, so that is an injection channel, not a cache bug.',
      '重写深入解析（协议与互操作，P6）——《能力发现与协商》，从 908 词扩到约 2000 词。它的核心代码块此前还在展示 protocolVersion 为 2025-06-18 的 initialize 握手，而那个机制已被 2026-07-28 修订版删除。现在它论证的是：发现不再是一个动作，而成了一份被缓存的文档——server/discover 与 tools/list 的结果 MUST 携带 ttlMs 与 cacheScope，于是 15 分钟的 TTL 意味着有 12.5 分钟在把一个已被移除的工具继续展示给模型，而那个已死名字上的 404，在智能体循环看来就像传输层坏了。更糟的是，一份按租户裁剪、却被标成 cacheScope public 的目录，会让共享网关把为另一个租户撰写的工具描述发给这一个——而描述就是提示词材料，所以那是一条注入通道，不是一个缓存 bug。',
    ),
  ],
  lines: ['dd', 'pb', 'op', 'bl'],
};

export default entry;
