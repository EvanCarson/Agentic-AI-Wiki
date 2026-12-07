import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-07',
  title: L(
    'Gateway custody, the exemption that ends at egress, and the 38 points in the selector',
    '网关的保管权、止于出口的豁免，与选择器里的 38 分',
  ),
  items: [
    L(
      'AI Blog — LiteLLM vs Portkey vs Kong AI Gateway vs Agent Router: all four route, fail over, cache and meter identically, so the feature matrix decides nothing. What moved in 2026 was custody. LiteLLM shipped backdoored releases twice (1.82.7 and 1.82.8 in March, after a compromised Trivy action in its own CI leaked the PyPI credential; 1.107.0 in October, a credential stealer across seven wheels). Portkey closed into Palo Alto Networks on 29 May and is now the gateway inside Prisma AIRS. Envoy AI Gateway became Agent Router under the Agentic AI Foundation on 9 September, and its first release under the new name broke MCP session encryption, OAuth issuer matching and cross-namespace Secrets. Four of the five controls that matter are ones you build around a gateway, not select it for.',
      'AI 博客 —— LiteLLM、Portkey、Kong AI Gateway 与 Agent Router：四者的路由、回退、缓存与计量完全一样，于是功能矩阵什么也决定不了。2026 年动的是保管权。LiteLLM 两次发出带后门的版本（3 月的 1.82.7 与 1.82.8，起因是它自己 CI 里一个被投毒的 Trivy action 泄露了 PyPI 凭证；10 月的 1.107.0，一个横跨七个 wheel 的凭证窃取器）。Portkey 于 5 月 29 日并入 Palo Alto Networks，如今是 Prisma AIRS 里的那个网关。Envoy AI Gateway 在 9 月 9 日更名 Agent Router 并转入 Agentic AI Foundation，而它改名后的首个版本改坏了 MCP 会话加密、OAuth issuer 匹配与跨命名空间 Secrets。五项要紧的控制里有四项，是你围着网关建的，不是靠挑它得来的。',
    ),
    L(
      "AI Blog — The research exemption ends at somebody else's server: the Commission has opened nothing over the summer's agent escapes. It sent two requests for information to each lab, both answered, and a spokesperson puts the status at assessing the replies. Articles 2(6) and 2(8) exempt the model being researched and the pre-market work around it, not the effects a run produces outside the lab; Article 55(1)(c) has no evaluation carve-out and no fixed deadline, so \"without undue delay\" is judged against what you could have known. For an agent, an exemption bounded by market effect is bounded by egress — which makes the harness allowlist a legal control and the pre-run risk assessment, not the incident report, the compliance artefact.",
      'AI 博客 —— 研究豁免止于别人的服务器：对今年夏天那几起智能体外逃，欧盟委员会什么也没启动。它向每家实验室各发了两封信息索取函，两家都已回复，而发言人把状态定在「正在评估回复」。第 2(6) 与 2(8) 条豁免的是被研究的那个模型以及围绕它的上市前工作，而不是一次运行在实验室之外造成的后果；第 55(1)(c) 条既没有为评测开口子，也没有固定期限，于是「不得无故延迟」是对照「你本可以知道什么」来判的。对智能体而言，以市场影响为界的豁免就是以出口流量为界的豁免——这让评测台的白名单成了一项法律控制，也让运行前的风险评估、而不是事后的事故报告，成为真正的合规产物。',
    ),
    L(
      'New Concepts page — Project governance: three of the four most-used AI gateways changed owner or steward in 2026 while their feature lists barely moved, and no licence file predicted it. Four stewardship shapes (one company, acquired into a platform, foundation-held, spec-only) and what each predicts; the distinction that does the work is commit rights versus publish rights, because your build pulls artefacts rather than pull requests. Four facts to record per dependency, graded by what the component can reach.',
      '新增 Concepts 页 —— 项目治理：2026 年里四个使用最多的 AI 网关中有三个换了东家或托管方，而功能清单几乎没动，也没有任何许可证文件预告过。四种托管形态（归一家公司、被并入平台、基金会持有、只有规范）以及每一种预示什么；真正起作用的区分是「提交权」对「发布权」，因为你的构建拉取的是制品而不是 pull request。每个依赖记四个事实，并按该组件能触达什么来定审查等级。',
    ),
    L(
      'New Operations page — Measuring through a router: once a gateway, router or provider-side fallback can change which model answered, every quality number is an average over a routing policy you never recorded, and the mean is the insensitive half. With a primary at 82% and a fallback at 61%, moving a fifth of traffic costs the headline 3.8 points — 1.9 standard errors at 400 samples a day, so ~9.5% of production can relocate before the pooled figure shifts by one SE. The mix is observable at n=1: take served_model from the response, carry a route_reason that separates a policy route from a failure fallback, and page on substitution share rather than on quality.',
      '新增 Operations 页 —— 透过路由器做测量：一旦网关、路由器或提供方侧的回退能改变「是哪个模型作答」，每一个质量数字就都是在一条你从未记录的路由策略上取的平均，而均值正是其中不敏感的那一半。主力 82%、回退 61% 时，把五分之一流量挪过去只让头条数字掉 3.8 分——在每天 400 样本下这是 1.9 个标准误，于是约 9.5% 的生产流量可以在合并数字移动一个标准误之前就搬走。混比在 n=1 时就可观测：从响应里取 served_model、带上一个把策略路由与失败回退区分开的 route_reason，并对替换占比而不是对质量触发呼叫。',
    ),
    L(
      'Rebuilt Deep-Dive — Verifier-Guided Search (809 → 2,085 English words), now arguing that the verifier does not only cap accuracy, it picks the search. At 40% per-sample success, 16 samples contain a correct trajectory 99.97% of the time, so a best-of-16 system in the sixties has ~38 points of headroom and all of it is in the selector. Snell et al. report PRM-guided beam search winning at small budgets and on hard questions and falling below best-of-N on easy questions at high budgets; Gao, Schulman and Hilton put over-optimisation on a KL axis, where best-of-N spends about log N — so a bigger reward model raises the peak while a bigger N only walks the curve, and an exact checker has no over-optimisation curve at all.',
      '重写的 Deep-Dive —— 核验器引导的搜索（英文 809 → 2,085 词），现在论证的是：核验器不只封顶准确率，它还顺手挑了搜索。在每次采样 40% 成功率下，16 次采样含有正确轨迹的概率是 99.97%，于是一个只考到六十几分的 best-of-16 系统有约 38 分余量，而这些余量全在选择器里。Snell 等人报告 PRM 引导的束搜索在小预算与难题上胜出、而在简单题大预算下落到 best-of-N 之下；Gao、Schulman 与 Hilton 把过度优化放到了 KL 这根轴上，而 best-of-N 在那上面大约花掉 log N——所以更大的奖励模型会抬高峰值，而更大的 N 只是在曲线上多走几步；至于精确检查器，它根本没有过度优化曲线。',
    ),
  ],
  lines: ['bl', 'co', 'op', 'dd'],
};

export default entry;
