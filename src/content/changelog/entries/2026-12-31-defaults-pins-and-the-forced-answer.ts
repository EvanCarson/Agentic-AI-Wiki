import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-31',
  title: L(
    'Two AI Blog posts, two new pages, and context windows rebuilt',
    '两篇博客、两个新页面，以及重写的「上下文窗口」',
  ),
  items: [
    L(
      'AI Blog — "The patch moved the default, not the boundary". Every write-up this week said the fix for CVE-2026-81735 had never shipped to npm; the registry says mcp-http-server 1.2.5 went out on 30 December 2026 at 15:16 UTC, 527 days after 1.2.4. Diffing the two published tarballs shows the whole fix is one expression — the default bind address moves from :: to 127.0.0.1 — plus a README table and a CLI help string that had read "Default is localhost" over a library binding every interface. No authentication was added, because the middlewares array was always the caller\'s job, so --host 0.0.0.0 (what containerising requires) is byte-for-byte the risk profile the CVE was filed against. Also the exact pin "mcp-http-server": "1.2.4" inside the dependent, which gave the fix a ten-minute window in which it existed and no resolver could reach it.',
      'AI 博客——《补丁挪动的是默认值，不是边界》。这一周的每一篇报道都说 CVE-2026-81735 的修复从未发布到 npm；而包仓库说 mcp-http-server 1.2.5 已于 2026 年 12 月 30 日 15:16 UTC 发出，距 1.2.4 整整 527 天。把两个已发布的 tarball 做 diff 就会看到，整个修复只是一个表达式——默认绑定地址从 :: 挪到 127.0.0.1——外加一张 README 表格，和一句此前写着「Default is localhost」、而底下那个库却绑定所有接口的 CLI 帮助文本。身份认证一点没加，因为那个 middlewares 数组一直都是调用方的活儿；于是 --host 0.0.0.0（把它容器化恰恰就要这么做）与这个 CVE 当初所针对的那个风险画像逐字节相同。文中还有依赖方里那个精确钉版 "mcp-http-server": "1.2.4"，它给了这个修复一个十分钟的窗口：它存在着，而没有任何解析器够得着它。',
    ),
    L(
      'AI Blog — "OpenAI vs LangGraph vs CrewAI vs Claude: when the agent runs out of turns". Read out of the shipped packages, the default loop caps are 10 (openai-agents 0.30.0), 25 (CrewAI 1.15.56), 10007 (LangGraph 1.3.6, read from LANGGRAPH_DEFAULT_RECURSION_LIMIT, so it moves without a deploy) and none at all (Claude Agent SDK 0.3.358). The thousandfold spread is not the finding: three of the four raise or return something your code cannot ignore, while CrewAI calls handle_max_iterations_exceeded — "Performs one more LLM call to get the final answer" — and returns an AgentFinish of exactly three fields, thought, output and text, with no flag recording that the run ran out. Plus the second ceiling at max_iter x 10 and the two different definitions of "turn" in one Claude type file.',
      'AI 博客——《OpenAI、LangGraph、CrewAI 与 Claude：智能体把回合用光的时候》。从已发布的包里读出来，默认循环上限分别是 10（openai-agents 0.30.0）、25（CrewAI 1.15.56）、10007（LangGraph 1.3.6，读自 LANGGRAPH_DEFAULT_RECURSION_LIMIT，所以它不发版就能挪动），以及压根没有（Claude Agent SDK 0.3.358）。上千倍的落差不是那个发现：四者中有三个会抛出或返回某种你的代码无法忽视的东西，而 CrewAI 会调用 handle_max_iterations_exceeded——「再做一次 LLM 调用来拿到最终答案」——并返回一个恰好三个字段的 AgentFinish：thought、output、text，没有任何标志位记录这次运行是跑没了。另有那道 max_iter x 10 的第二上限，以及同一个 Claude 类型文件里对「回合」的两种不同定义。',
    ),
    L(
      'New Concept (AI Ecosystem, E29) — "Service tiers". You cannot read your own service tier out of your own request, because the values you may send and the values you get back are drawn from different vocabularies: anthropic 2.25.0 accepts auto or standard_only and answers standard, priority or batch, so you cannot ask for priority — only decline it — and batch is a value only the response can produce, which breaks any code that round-trips it. OpenAI takes six values and documents that fast and priority both come back as priority, and that the response "may be different from the value set in the parameter". A tier buys admission, not speed, so it moves the tail and not the median — log the response tier, not the request tier, and alert on the disagreement.',
      '新增概念（AI 生态，E29）——《服务层级》。你没法从自己的请求里读出自己的服务层级，因为「允许你发送的取值」和「你会收到的取值」取自两套不同的词表：anthropic 2.25.0 收 auto 或 standard_only，答以 standard、priority 或 batch——所以你没法申请 priority，只能谢绝它；而 batch 是只有响应才产得出的取值，这会让任何「把它原样转回去」的代码崩掉。OpenAI 收六个取值，并写明 fast 与 priority 都会以 priority 回来，以及这个响应取值「可能与参数中设置的取值不同」。层级买到的是准入而不是速度，所以它挪动的是尾部而不是中位数——请记录响应里的层级而不是请求里的，并对两者的不一致告警。',
    ),
    L(
      'New Operation (AgentOps, O45) — "Depending on an archived project". A dead repository can still ship you a fix and a busy one can leave you stranded, so "is this maintained?" is the wrong question: what decides your exposure is whether a fix can reach your build, and that answer lives in the registry, not on the project page. Time since last publish is the only one of the four usual signals measured on the channel your build actually uses, and latest says the same word whether it was published this morning or 527 days ago. Covers the exact pin that kills a transitive fix, five responses priced in order from a resolution override to a replacement, and why containment is the only one available before a patch exists.',
      '新增运维（智能体运维，O45）——《依赖一个已归档的项目》。一个死掉的仓库照样能把修复送到你手上，而一个热闹的仓库却可能把你晾在原地；所以「这还有人维护吗？」是个错的问题：真正决定暴露面的，是修复能不能抵达你的构建，而那个答案住在包仓库里，不在项目主页上。四个常用信号里，只有「距上次发布的时间」是在你的构建真正使用的那条通道上量出来的；而 latest 这个词，无论那次发布是今早还是 527 天前，说的都一样。文中讲了那个会杀死传递性修复的精确钉版、从覆写解析结果到整个换掉的五种应对（按代价排序），以及为什么「围堵」是补丁存在之前唯一可用的那一个。',
    ),
    L(
      'Rebuilt — Concepts "Context windows explained" (Core Building Blocks, B4), 908 to 1,637 English words: it now argues that a context window is three numbers wearing one name and the one on the spec sheet almost never binds. Anthropic\'s December 2026 lineup is 1M and 128K on every model, so window size no longer distinguishes anything — while compact_20260112 starts summarising your conversation at a documented default of 150,000 input tokens, clear_tool_uses_20250919 drops old tool results with keep and exclude_tools, and effective recall halves past 200K. A worked 25-step loop crosses the compaction trigger without approaching six per cent of the ceiling. Silent eviction is still the dangerous failure, but the reason inverted: the platform now reports what it removed, so the bug is unexamined rather than invisible.',
      '重写——概念《上下文窗口详解》（核心构件，B4），英文 908 字增至 1,637 字：它现在主张一个上下文窗口是三个数字共用一个名字，而规格表上那个几乎从不起约束作用。Anthropic 2026 年 12 月的阵容在每个模型上都是 1M 与 128K，所以窗口大小已经区分不了任何东西——与此同时 compact_20260112 在一个有文档的默认值（150,000 个输入 token）处就开始总结你的对话，clear_tool_uses_20250919 用 keep 与 exclude_tools 丢弃旧的工具结果，而有效召回在越过 20 万之后腰斩。文中一个算到第 25 步的循环，在连上限的百分之六都没摸到时就越过了压缩阈值。静默驱逐仍然是那个危险的失败，但理由反了过来：平台如今会报告它移走了什么，所以这个 bug 不是看不见，而是没人去看。',
    ),
  ],
  lines: ['bl', 'co', 'op'],
};

export default entry;
