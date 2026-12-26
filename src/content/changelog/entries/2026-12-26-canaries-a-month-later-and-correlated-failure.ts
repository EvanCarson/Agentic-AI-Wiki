import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-26',
  title: L(
    'The Dragos canary study a month on, plus correlated failure and credential revocation in Operations',
    'Dragos 金丝雀研究一个月后，以及运维篇的相关性故障与凭据吊销',
  ),
  items: [
    L(
      'AI Blog: "The canary came back two days later." Dragos published HD Moore\'s canary-prompt study on 19 November 2026. Something fetched the secret URL in more than half of the prompts sent to one lab\'s models, and in roughly two-thirds of the prompts flagged for zero data retention, usually two or three days later. So the flag did not correlate with being honoured. A new section covers the five weeks since, when every response moved toward evidence. Vercel launched Audited ZDR on 23 November, with partner reports due 8 December that we could not find published. OpenRouter added a Verified ZDR tier, effective 24 December, and started canary probes across its own endpoints. Together AI made ZDR the default, but for new accounts only.',
      'AI 博客：《两天之后，那只金丝雀回来了》。Dragos 于 2026 年 11 月 19 日发布了 HD Moore 的金丝雀提示研究：发往某实验室模型的提示中，有超过一半的秘密 URL 被抓取；在被标记为零数据留存的提示里，这个比例约为三分之二，而且通常发生在两三天之后。也就是说，那个开关与「是否被遵守」并不相关。新增的一节梳理了此后五周：每一项回应都在朝证据走。Vercel 于 11 月 23 日推出 Audited ZDR，伙伴报告原定 12 月 8 日前发布，但我们没能找到已发布的记录。OpenRouter 新增了自 12 月 24 日起生效的 Verified ZDR 等级，并开始在自家端点上做金丝雀探测。Together AI 把 ZDR 设成了默认，但只针对新账户。',
    ),
    L(
      'New Operations page: Correlated Failure Across Providers (AgentOps, O43). It reads OpenAI\'s 21 November 2023 write-up as an engineering document. Maintenance on one Postgres service took out both read replicas behind the Primary API, which handles authentication across the stack, and failures peaked at 75%. Replacement replicas in other regions would not come up. The page checks the standard resilience moves against that and finds that two buy nothing: falling back to another model at the same vendor, and regional failover. It ships a shared-dependency list and a drill that injects faults at the network layer.',
      '新增运维页：《跨提供方的相关性故障》（AgentOps，O43）。它把 OpenAI 关于 2023 年 11 月 21 日事故的说明当作一份工程文档来读。对一套 Postgres 服务的维护同时搞掉了 Primary API 背后的两个只读副本，而 Primary API 负责整个技术栈的身份认证，失败率峰值达到 75%。在其他区域拉起替代副本也没有成功。本页拿标准的韧性动作逐一对照，发现有两项什么也没买到：切到同一厂商的另一个模型，以及跨区域故障转移。页面附上一份共享依赖清单，以及一个在网络层注入故障的演练。',
    ),
    L(
      'New Operations page: Rotating a Credential an Agent Handled (Safety & Security, S37). It separates rotation (issuing a new string) from revocation (ending the authority). It covers the places an agent-handled secret gets copied, three cases where rotating changes nothing, and the detect-to-revoke clock measured against a five-minute attacker, and ends with a six-step runbook and a quarterly drill.',
      '新增运维页：《轮换一把被智能体处理过的凭据》（安全与防护，S37）。它把轮换（换一串新字符）与吊销（让权限终止）区分开来。内容包括一把经智能体处理过的密钥会被复制到哪些地方、三种轮换了也什么都不改变的情形，以及拿来与五分钟就得手的攻击者对照的「从发现到吊销」时钟，最后给出六步运行手册与每季度一次的演练。',
    ),
  ],
  lines: ['op', 'bl'],
};

export default entry;
