import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-21',
  slug: 'the-401-was-not-the-end-of-the-request',
  title: L(
    'The 401 was not the end of the request',
    '那个 401 并不是请求的终点',
  ),
  summary: L(
    'LiteLLM published five advisories on 18 December 2026 and three of them need no credential at all — two because the proxy keeps working on requests it has already refused, writing the spend row and billing a guardrail cost taken from the rejected body. The headline flaw is an interpretation conflict: authentication read the body as empty while the handler read it as JSON, so a virtual key limited to one model could still walk off with the provider keys and the master key. Audit what your gateway does after it says no.',
    'LiteLLM 在 2026 年 12 月 18 日发布了五则安全公告，其中三则压根不需要任何凭据——有两则是因为代理仍在为它已经拒绝掉的请求干活：照写消费记录、照按被拒请求体里给出的护栏费用计费。头条那个缺陷是一次「解释冲突」：鉴权步骤把请求体读成空的，而路由处理器把同一个请求体读成了 JSON，于是一把被限定到单个模型的虚拟密钥，照样能把各家供应商密钥连同主密钥一并带走。请去审计你的网关在说「不」之后还做了些什么。',
  ),
  tags: ['safety', 'infrastructure', 'open-source', 'ecosystem', 'mcp'],
};

export default post;
