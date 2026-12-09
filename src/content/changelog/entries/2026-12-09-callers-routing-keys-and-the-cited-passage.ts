import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-09',
  title: L(
    'Callers on the wire, routing keys, pre-computed context and the cited passage',
    '线上的调用者、路由键、预计算的上下文与被引用的那段文字',
  ),
  items: [
    L(
      'AI Blog — The agent can draw the button, not press it: A2UI 1.0 added calls in both directions between agent and renderer (callRendererFunction and callAgentFunction) and defaulted every catalog function to allowedCallers: rendererOnly, with a disallowed call rejected at runtime as INVALID_FUNCTION_CALL. Under that default a human decision is not a policy you enforce but the only path by which the function can execute, so human-in-the-loop moves from the layer that reasons to the layer that routes — and the audit question changes from "did the user approve?" to "which caller invoked this?". What it does not buy: the agent can still compose a misleading label, and widening a function is a one-field edit in the catalog.',
      'AI 博客 —— 智能体画得出那个按钮、按不下去：A2UI 1.0 为智能体与渲染器之间加上了双向调用（callRendererFunction 与 callAgentFunction），同时把每一个目录函数默认设为 allowedCallers: rendererOnly，不被允许的调用在运行时以 INVALID_FUNCTION_CALL 被拒。在这个默认之下，一个人的决定不是你去执行的政策，而是该函数得以执行的唯一通路——于是「人在环中」从会推理的那一层挪到了做路由的那一层，而审计问题也从「用户批准了吗」变成「是哪个调用者调用的」。它买不到什么：智能体仍然可以组合出一个误导性的标签，而把某个函数放宽只是目录里的一次单字段编辑。',
    ),
    L(
      "AI Blog — The advisor's tokens are not in the total: Anthropic's advisor tool lets a cheap executor consult a stronger model mid-generation inside one request, billed as a separate sub-inference at the advisor's rates — and the top-level usage fields count executor tokens only. Four more controls stop at the same boundary: the request max_tokens does not bound the sub-inference, a Priority Tier commitment on the executor does not extend to the advisor, max_uses caps a turn rather than a conversation (100 turns at max_uses 3 is a 300-call ceiling), and the stream goes quiet but for 30-second keepalives. Normalise usage.iterations[] before the first invoice, not after.",
      'AI 博客 —— 顾问那份 token 不在总数里：Anthropic 的 advisor 工具让一个便宜的执行模型在同一次请求内、于生成途中请教一个更强的模型，作为一次独立子推理按顾问费率计价——而顶层 usage 字段只数执行模型的 token。另有四道控制止步于同一道边界：请求的 max_tokens 并不约束那次子推理；执行模型上的 Priority Tier 承诺不延伸到顾问；max_uses 管的是一个轮次、不是一段对话（100 轮配 max_uses 3，天花板是 300 次调用）；而那条流会安静下来，只剩每 30 秒一次的保活。请在第一张账单之前、而不是之后，把 usage.iterations[] 归一化掉。',
    ),
    L(
      'New Deep-Dive — Two servers, one tool name: MCP scopes a tool name to the server that advertises it while the model API needs the names in one request to be distinguishable, and your host fills that gap by prefixing, truncating, dropping or last-wins. Four failures follow and only shadowing is an attack. The binding length limit is whichever is tightest in your chain — the Claude API documents 1 to 128 characters, other surfaces have enforced 64 — so the same 53-character tool name ships on one host and 400s on another. Mint the agent-facing name as a deterministic, injective, fail-closed function of (server, tool), then dispatch on the pair, as Anthropic does for its own computer and browser toolsets because both expose a screenshot.',
      '新增深入解析 —— 两台服务器，一个工具名：MCP 把工具名的作用域限定在宣告它的那台服务器内，而模型 API 要求同一次请求里的名字可区分；这道缝由你的宿主以加前缀、截断、丢弃或后写者胜来填。由此生出四种失败，其中只有遮蔽是攻击。起约束作用的长度上限是你链路里最紧的那个——Claude API 文档写 1 到 128 个字符，其他接口执行过 64——于是同一个 53 字符的工具名在一个宿主上能上线、在另一个上返回 400。请把面向智能体的名字铸成 (服务器, 工具) 的一个确定性、单射、fail-closed 的函数，然后按那一对派发，正如 Anthropic 对自家 computer 与 browser 工具集所做的那样，因为两者都暴露了一个 screenshot。',
    ),
    L(
      'New Deep-Dive — Sleep-time compute: reasoning over a context before any query arrives cuts the test-time compute needed for a given accuracy by about 5x and adds up to 13% accuracy when scaled (Lin, Snell et al., arXiv 2504.13171), but at the highest test-time budgets the plain baseline wins outright — so it is a latency and amortisation instrument, not an accuracy one. It pays at one ratio: queries per context *version*, because every edit invalidates the derived artefact. A document revised three times a day and queried six times never reaches break-even; a repo touched weekly and queried forty times pays eight times over. Evaluate at a fixed request-time budget and bill the contexts nobody asked about.',
      '新增深入解析 —— 睡眠时计算：在任何查询到来之前先对上下文做推理，可把达到给定准确率所需的测试时计算砍掉约 5 倍，放大之后还能再加最多 13% 的准确率（Lin、Snell 等，arXiv 2504.13171）；但在最高的测试时预算下，朴素基线干脆胜出——所以它是一件延迟与摊销的工具，不是一件准确率工具。它的回本只看一个比值：每个上下文*版本*摊到几次查询，因为每一次编辑都会让派生产物失效。一份一天改三遍、一天被问六次的文档永远到不了回本点；一个每周才动一次、每周被问四十次的代码库则回本八倍。请在固定的请求时预算下评估，并把没人问过的那些上下文也记进账。',
    ),
    L(
      'Rebuilt Playbook — Legal agents (860 → ~2,110 English words): the old page said "verified-citation-only output" and named no number. It now argues that existence-checking is the cheap half and the measured residual is support. Magesh et al. (JELS 2025) found the leading legal-research products hallucinate on 17% of queries or worse — Lexis+ AI accurate on 65%, Westlaw AI-Assisted Research on 42% — and their definition counts the false claim that a source supports a proposition, which is exactly where retrieval grounding moved the error. Meanwhile a public tracker of AI-fabricated-citation decisions passed 2,000 entries during 2026, with the largest reported US monetary sanction about $110,000 in March 2026. The rebuilt page verifies claim-citation pairs against the cited passage, emits three outcomes rather than two, works the review arithmetic (30 citations, 90 minutes ungated versus 4 minutes gated), and names flags-per-document and reviewer-confirmation rate as the two numbers that decide whether the gate survives a deadline.',
      '重建 Playbook 页 —— 法律智能体（860 → 约 2,110 英文词）：旧页写着「只输出已核验的引注」，一个数字也没有。新页论证的是：查「存在」是便宜的那一半，而实测残差在「是否支持」。Magesh 等（JELS 2025）发现领先的法律检索产品在 17% 或更多的查询上产生幻觉——Lexis+ AI 准确率 65%，Westlaw AI-Assisted Research 42%——而他们的定义把「某来源支持某命题」这一虚假断言也算作幻觉，而检索接地恰恰是把错误挪到了这里。与此同时，一个追踪 AI 伪造引注裁定的公开项目在 2026 年内越过了两千条，已报告的美国最大金钱制裁约为 11 万美元（2026 年 3 月）。重建后的页面对着被引用的那段文字核验「主张—引注」对，输出三个结局而不是两个，把审阅的算术算了一遍（30 条引注，不设闸门 90 分钟、设了闸门 4 分钟），并点出决定这道闸门能否在截稿压力下活下来的那两个数字：每份文档的标记数，以及审阅者确认的标记占比。',
    ),
  ],
  lines: ['dd', 'pb', 'bl'],
};

export default entry;
