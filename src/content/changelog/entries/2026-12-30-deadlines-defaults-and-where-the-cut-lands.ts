import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-30',
  title: L(
    'Two AI Blog posts, two new pages, and memory stores rebuilt',
    '两篇博客、两个新页面，以及重建的「记忆存储」',
  ),
  items: [
    L(
      'AI Blog — "The deprecation warning is the cheap half". Microsoft\'s Agent Framework removes its legacy memory APIs after 31 December 2026, announced 48 days ahead in python-1.26.0 on 13 November. The warnings are the cheap half: the same note says the replacement "uses a different storage layout", "does not automatically extract memories or provide transcript history, and does not migrate existing files", and one sentence later resets memory to session scope by default. So an agent that upgrades cleanly, resolves every warning and passes its tests can greet a returning user as a stranger — no error, no stack trace, no deploy marker to blame. The same release also shipped two more immediate expiries with no notice at all: a startup failure below GitHub Copilot CLI 1.0.85, and a 30-second default execution budget on Hyperlight guests.',
      'AI 博客——《弃用警告是便宜的那一半》。微软的 Agent Framework 将在 2026 年 12 月 31 日之后移除遗留的记忆 API，这一点已于 11 月 13 日在 python-1.26.0 里提前 48 天宣告。那些警告是便宜的那一半：同一段说明写着替代品「使用不同的存储布局」「不会自动抽取记忆，也不提供对话记录历史，而且不会迁移已有的文件」，再往下一句又把记忆默认重置为会话级。于是一个升级干净、每条警告都处理掉、测试全绿的智能体，可能把一位回头用户当作陌生人来招呼——没有报错、没有调用栈，也没有一个可以归咎的发布标记。同一次发布还带了另外两项毫无预告、装上即生效的过期：GitHub Copilot CLI 低于 1.0.85 时启动即失败，以及 Hyperlight 客户机 30 秒的默认执行预算。',
    ),
    L(
      'AI Blog — "TEI vs Infinity vs vLLM vs Ollama: who decided where to cut your document". Send a 1,200-token document to a 512-token model and the four embedding servers disagree three ways. TEI has truncated by default since v1.9.0 (which also switched the default GeLU to the tanh approximation) and keeps the head; Ollama truncates by default and keeps the head; vLLM errors against max_embed_len or max_model_len and keeps the tail only when truncate_prompt_tokens is set, because right truncation is not supported natively; Infinity\'s README documents neither a default nor a flag. Two of those change your vectors silently and in opposite directions — which is also why the published throughput ratios contradict each other, since TEI batches by token budget, Infinity by a token-limited queue, vLLM by its generation scheduler and Ollama by whatever list you sent.',
      'AI 博客——《TEI、Infinity、vLLM 与 Ollama：是谁决定了从哪里截断你的文档》。把一份 1200 token 的文档发给一个 512 token 的模型，这四台嵌入服务器会给出三种不同的答复。TEI 自 v1.9.0 起默认截断（同一版还把默认 GeLU 换成了 tanh 近似）并保留开头；Ollama 默认截断并保留开头；vLLM 对着 max_embed_len 或 max_model_len 报错，只有设了 truncate_prompt_tokens 才保留结尾，因为右截断并不被原生支持；而 Infinity 的 README 既没写默认值也没写开关。其中两台会沉默地、朝相反方向改变你的向量——这也正是公布出来的吞吐比值互相矛盾的原因，因为 TEI 按 token 预算批处理、Infinity 按一个有 token 上限的队列、vLLM 按它的生成调度器，而 Ollama 按你发过去的那个列表。',
    ),
    L(
      'New Concept (AI Foundations, F23) — "Continuous batching". A GPU at 98% utilisation can still be why your agent is slow, because the number that sets both throughput and tail latency is an admission limit in a scheduler. The arithmetic is the argument: at a 50 ms decode step and 300 output tokens a seat costs 15 s whatever the batch size, so 128 seats is 8.5 completed requests per second and the 72nd request over that cap waits 15 s before its own 15 s starts — and raising the cap converts queueing delay into service delay rather than removing it. Agent traffic is the awkward case: a ten-step loop pays admission ten times, a 60-token tool call makes max_num_batched_tokens rather than max_num_seqs the binding limit, and prefix reuse makes cache affinity a bigger lever than either.',
      '新增概念（AI 基础，F23）——《连续批处理》。一块利用率 98% 的 GPU 照样可以是你的智能体慢的原因，因为同时定下吞吐与尾部延迟的那个数字，是调度器里的一条准入上限。论点就在算式里：在 50 毫秒一个解码步、300 个输出 token 的情况下，一个座位无论批多大都要花 15 秒，于是 128 个座位就是每秒完成 8.5 个请求，而超出这个上限的第 72 个请求要先等 15 秒，它自己的 15 秒才开始——而调高上限只是把排队延迟换成了服务延迟，并没有消除它。智能体流量是最别扭的那一类：一个十步循环要付十次准入费，一个 60 token 的工具调用会让真正起约束作用的变成 max_num_batched_tokens 而非 max_num_seqs，而前缀复用又让缓存亲和性成为比这两者都大的杠杆。',
    ),
    L(
      'New Operation (AgentOps, O44) — "Upgrading an agent framework". A framework upgrade reads like a dependency bump and behaves like a data migration with a deadline, because the state your agent persists was written by the version you are leaving. Three clocks to track — the dated API removal, the runtime floor that turns a library bump into a platform migration, and the undeclared data clock that starts when old code writes a record new code cannot read. Four possible answers to "what does the new code do with old state" (converts, errors, ignores, overwrites), three cutover patterns for a system with runs in flight (drain, dual-run by cohort, convert and resume), and the one CI line — DeprecationWarning as an error — that moves discovery from the release that removes a symbol to the release that announces it.',
      '新增运维（智能体运维，O44）——《升级一个智能体框架》。框架升级读起来像一次依赖号的抬升，做起来却像一次带截止日期的数据迁移，因为你的智能体所持久化的状态，是你正要离开的那个版本写下的。要追三个时钟——带日期的 API 移除、把库升级变成平台迁移的运行时下限，以及那个从「旧代码写下第一条新代码读不懂的记录」开始走、却无人宣告的数据时钟。「新代码遇到旧状态会做什么」只有四种答案（转换、报错、无视、覆盖）；给还有在途运行的系统做切换有三种模式（排空、按群体双跑、转换后恢复）；而那一行 CI 配置——把 DeprecationWarning 当成错误——能把发现时点从「移除某个符号的那次发布」挪到「宣告它的那次发布」。',
    ),
    L(
      'Rebuilt Deep-Dive (Memory & Context, M6) — "Memory stores" grows from 904 to about 1,900 English words and now argues that picking vector, key-value or graph is the cheap half: the backend is a weekend to swap, and the write policy is the part that does not come with you. What the four best-known memory layers actually sell is an extraction policy — Mem0 reports retrievals under 7,000 tokens against 25,000-plus for full context, Zep carries validity intervals at 50–150 ms traversal against 10–50 ms vector-only, Letta lets the model edit its own blocks, LangMem leaves the policy to you — and published scores cannot choose between them, with one product reported at 49.0% and around 94.4% on the same named benchmark. The interface section now requires scope, provenance and export; the eviction and decay policies are kept, with deduplication on write promoted from optimisation to necessity.',
      '重建深入解析（记忆与上下文，M6）——《记忆存储》从 904 个英文词扩到约 1900 词，现在论证的是：在向量、键值和图之间做选择是便宜的那一半——换后端是一个周末的活，而写入策略才是那个不会跟你走的部分。四个最知名的记忆层真正在卖的是一套抽取策略：Mem0 报告单次检索在 7000 token 以内，而全上下文要 25000 以上；Zep 带有效期区间，图遍历 50–150 毫秒对比纯向量的 10–50 毫秒；Letta 让模型自己编辑记忆块；LangMem 把策略留给你——而公布出来的分数无法在它们之间做选择，同一个产品在同一个具名基准上被分别报为 49.0% 与约 94.4%。接口那一节现在要求 scope、来源与导出；驱逐与衰减策略予以保留，而写入时去重从一项优化升格为一项必需。',
    ),
  ],
  lines: ['bl', 'co', 'op', 'dd'],
};

export default entry;
