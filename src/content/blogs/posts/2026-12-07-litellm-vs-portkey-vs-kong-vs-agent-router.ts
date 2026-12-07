import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-07',
  slug: 'litellm-vs-portkey-vs-kong-vs-agent-router',
  title: L(
    'LiteLLM vs Portkey vs Kong AI Gateway vs Agent Router: you are picking a custodian',
    'LiteLLM、Portkey、Kong AI Gateway 与 Agent Router：你挑的是一个保管人',
  ),
  summary: L(
    'Routing, fallback, caching and metering are now the same in all four, so the feature matrix decides nothing — and the axes it has no column for all moved in 2026. LiteLLM shipped backdoored releases twice: 1.82.7 and 1.82.8 in March, after a compromised Trivy action in its own CI leaked the PyPI credential, and 1.107.0 in October with a credential stealer in seven wheels. Portkey closed into Palo Alto Networks on 29 May and is now the gateway inside Prisma AIRS. Envoy AI Gateway became Agent Router under the Agentic AI Foundation on 9 September, and its first release under the new name broke MCP session encryption, OAuth issuer matching and cross-namespace Secrets. The gateway holds every provider key, so the question is who can publish code into it — and four of the five controls that matter are ones you build around it, not select it for.',
    '路由、回退、缓存与计量，如今四家都一样，于是功能矩阵什么也决定不了——而它没有设列的那几个轴，2026 年全都动了。LiteLLM 两次发出了带后门的版本：3 月的 1.82.7 与 1.82.8，起因是它自己 CI 里一个被投毒的 Trivy action 泄露了 PyPI 凭证；10 月的 1.107.0 则在七个 wheel 里塞了一个凭证窃取器。Portkey 于 5 月 29 日并入 Palo Alto Networks，如今是 Prisma AIRS 里的那个网关。Envoy AI Gateway 在 9 月 9 日更名 Agent Router 并转入 Agentic AI Foundation，而它改名后的首个版本改坏了 MCP 会话加密、OAuth issuer 匹配与跨命名空间 Secrets。网关握着每一把提供方密钥，所以真正的问题是「谁能往它里面发布代码」——而五项要紧的控制里有四项，是你围着它建的，不是靠挑它得来的。',
  ),
  tags: ['agent-comparison', 'infrastructure', 'safety', 'open-source'],
};

export default post;
