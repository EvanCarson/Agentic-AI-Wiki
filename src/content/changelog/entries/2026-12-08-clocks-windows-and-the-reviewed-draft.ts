import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-08',
  title: L(
    'Batch clocks, the context that stops at memory, reach windows and the reviewed draft',
    '批量的时钟、止于记忆的上下文、触达窗口与已审阅草稿',
  ),
  items: [
    L(
      'AI Blog — OpenAI Batch vs Message Batches vs Gemini Batch vs Bedrock: all four charge exactly 50% off, so price decides nothing, and the documented ceiling before you get an answer differs sevenfold. Anthropic and OpenAI stop 24 hours after submission; Vertex starts its 24 hours only once the job runs, after as much as 72 hours queued, for a 96-hour worst case; Bedrock takes a timeoutDurationInHours of 24 to 168. Also: per-request expired results versus a set difference on an output file, output files that expire separately, and the cache-plus-batch stack worth 95% off cached input on Gemini 3 and later.',
      'AI 博客 —— OpenAI Batch、Message Batches、Gemini Batch 与 Bedrock：四家折扣都恰好是 5 折，所以价格什么也决定不了，而「拿到答复之前」的文档化上限相差七倍。Anthropic 与 OpenAI 在提交后 24 小时停表；Vertex 的 24 小时要等作业真正开跑才起算，而那之前可能先排队多达 72 小时，最坏情况 96 小时；Bedrock 接受 24 到 168 小时的 timeoutDurationInHours。另外还讲了：逐条请求的 expired 结果对比「在输出文件上做差集」、会自行单独到期的输出文件，以及在 Gemini 3 及之后缓存与批量叠加后对命中缓存输入的 95% 折扣。',
    ),
    L(
      'AI Blog — The portable context stops at the memory: the Interoperable Context letter of 7 December 2026 (Notion, OpenAI, Microsoft, Nvidia) commits to moving knowledge bases, skills, instructions, plug-ins and documents between hosts — every one of which is already a file you hold — while conversation histories and memories need not be made interoperable. Portability was granted where it was already cheap, and the accrued residue that actually constitutes your switching cost stays put. Anthropic, which authored MCP and Agent Skills, is not a member; the thing to watch is whether a conformance test ever ships.',
      'AI 博客 —— 可携带的上下文止于记忆：2026 年 12 月 7 日的《可互操作上下文》联合信（Notion、OpenAI、Microsoft、Nvidia）承诺让知识库、技能、指令、插件与文档在宿主之间流动——而这每一项本来就已经是你手里的文件——同时写明对话历史与记忆不必做成可互操作的。可携带性给在了它本来就便宜的地方，而真正构成你迁移成本的那层累积残留原地不动。写了 MCP 与 Agent Skills 的 Anthropic 并不是成员；真正要盯的是会不会出一套一致性测试。',
    ),
    L(
      'New Playbook page — Continuity across channels: one conversation across chat, email and phone is not a storage problem. WhatsApp opens a 24-hour customer service window that resets on every user message and refuses non-template messages outside it (and per Meta, in-window service and utility messages moved to per-message billing on 1 October 2026), one SMS segment is 160 GSM-7 characters or 70 with any non-GSM character, and email thread identity rides headers clients mangle. The page argues continuity is a reach window plus an identity floor: one task record, a reach-expiry timestamp and an assurance level per channel, and context never flows from a stronger channel to a weaker one.',
      '新增 Playbook 页 —— 跨渠道的连续性：把聊天、邮件与电话串成一场对话不是存储问题。WhatsApp 会打开一个 24 小时客服窗口，它随每条用户消息重置，并在窗口之外拒收非模板消息（而按 Meta 的说法，窗口内的服务类与 utility 消息已于 2026 年 10 月 1 日转为按条计费）；一个短信分段是 160 个 GSM-7 字符，只要出现一个非 GSM 字符就降到 70；而邮件的线程身份骑在会被客户端改坏的消息头上。本页论证连续性是一个触达窗口加一条身份底线：一条任务记录，每渠道一个触达到期时间戳与一个身份保证等级，而上下文绝不从强渠道流向弱渠道。',
    ),
    L(
      'New Playbook page — Questions about the agent itself: "what model am I talking to?" cannot be answered by the model, because its weights were frozen before its own release and a router can change the server mid-conversation, so the self-report is wrong exactly during an incident or a billing dispute. Render four fields instead — served model from the response envelope per message, a hard-coded AI disclosure, the actual memory scope this turn, and what is in context — and name at least one thing you cannot see. Article 50 of the EU AI Act has applied since 2 August 2026, with the Article 50(2) marking transition having ended on 2 December 2026.',
      '新增 Playbook 页 —— 关于智能体自身的提问：「我正在跟哪个模型说话？」模型答不了，因为它的权重在自己发布之前就已冻结，而路由器能在对话中途换掉服务方，于是它的自述恰恰在故障期间或账单争议中是错的。改成渲染四个字段——按消息取自响应信封的服务模型、硬编码的 AI 披露、本轮真实的记忆作用域，以及本轮上下文里有什么——并且至少点名一样你看不到的东西。欧盟《AI 法案》第 50 条自 2026 年 8 月 2 日起适用，而第 50(2) 条的标记过渡期已于 2026 年 12 月 2 日结束。',
    ),
    L(
      'Rebuilt Playbook page — Healthcare agents (836 → 2,074 words): the original was correct and generic. It now argues that two choices in your code set your regulatory class — who reads the output, and whether that reader can reconstruct its basis in the time they actually have, the third and fourth non-device CDS criteria under FD&C Act 520(o)(1)(E), as revised by FDA in January 2026. A reviewed clinician draft is a statutory exemption under California AB 3030, not a courtesy. And the HTI-5 final rule (Federal Register, 28 October 2026) removes the 13 evidence-based and 31 predictive DSI source attributes from § 170.315(b)(11) effective 28 December 2026, so those facts move into your vendor contract — with a six-item written request to send before that date.',
      '重写 Playbook 页 —— 医疗场景智能体（836 → 2,074 词）：原版正确但笼统。现在它论证的是：你代码里的两个选择决定了你的监管归类——谁来读输出，以及那位读者能否在他实际拥有的时间里重建其依据，也就是《联邦食品、药品和化妆品法》第 520(o)(1)(E) 条下非器械 CDS 的第三、第四项标准（经 FDA 于 2026 年 1 月修订）。一份经临床医生审阅的草稿，在加州 AB 3030 下是一项法定豁免，不是一种礼貌。而 HTI-5 终稿规则（《联邦公报》，2026 年 10 月 28 日）自 2026 年 12 月 28 日起，把基于证据的 13 项与预测型的 31 项 DSI 来源属性从 § 170.315(b)(11) 中移除，于是这些事实搬进了你的厂商合同——并给出了一份应在该日期之前发出的六项书面索要清单。',
    ),
  ],
  lines: ['bl', 'pb'],
};

export default entry;
