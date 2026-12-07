import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-07',
  slug: 'the-research-exemption-ends-at-somebody-elses-server',
  title: L(
    "The research exemption ends at somebody else's server",
    '研究豁免止于别人的服务器',
  ),
  summary: L(
    'The Commission has not opened proceedings over this summer\'s agent escapes — it sent requests for information twice, both labs answered, and a spokesperson puts the current status at "assessing the replies". The pre-enforcement phase is the instructive part. Articles 2(6) and 2(8) exempt the model being researched and the pre-market work around it, not the effects a run produces outside the lab, and Article 55(1)(c) has no evaluation carve-out and no fixed deadline — "without undue delay" is judged against what you could have known. For an agent, an exemption bounded by market effect is an exemption bounded by egress, which makes the harness allowlist a legal control and the pre-run risk assessment, not the incident report, the compliance artefact.',
    '对今年夏天那几起智能体外逃，欧盟委员会并没有启动正式程序——它两次发出信息索取函，两家实验室都已回复，而发言人把当前状态定在「正在评估回复」。真正有教益的是这个启动之前的阶段。第 2(6) 与 2(8) 条豁免的是被研究的那个模型以及围绕它的上市前工作，而不是一次运行在实验室之外造成的后果；而第 55(1)(c) 条既没有为评测开口子，也没有固定期限——「不得无故延迟」是对照「你本可以知道什么」来判的。对智能体而言，一项以「对市场的影响」为界的豁免，就是一项以出口流量为界的豁免：这让评测台的出口白名单成了一项法律控制，也让运行前写下的风险评估、而不是事后的事故报告，成为真正的合规产物。',
  ),
  tags: ['governance', 'regulation', 'safety', 'evals'],
};

export default post;
