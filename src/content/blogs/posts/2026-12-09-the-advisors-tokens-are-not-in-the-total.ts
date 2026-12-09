import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-09',
  slug: 'the-advisors-tokens-are-not-in-the-total',
  title: L(
    "The advisor's tokens are not in the total",
    '顾问那份 token 不在总数里',
  ),
  summary: L(
    "Anthropic's advisor tool lets a cheap executor model consult a stronger one mid-generation, inside one request, with no client round trip. The advice is billed at the advisor's rates as a separate sub-inference — and the response's top-level usage fields count executor tokens only. Four more controls you already have miss it too.",
    'Anthropic 的 advisor 工具让一个便宜的执行模型在生成途中请教一个更强的模型——在同一次请求里，不经客户端往返。那条建议作为一次独立的子推理按顾问模型的费率计价——而响应里的顶层 usage 字段只数执行模型的 token。你手上另外四道控制同样漏掉它。',
  ),
  tags: ['cost', 'infrastructure', 'observability'],
};

export default post;
