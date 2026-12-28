import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-28',
  slug: 'anthropic-vs-openai-vs-vertex-vs-bedrock-cost-attribution',
  title: L(
    'Anthropic vs OpenAI vs Vertex vs Bedrock: the bill knows your key, not your task',
    'Anthropic、OpenAI、Vertex 与 Bedrock：账单认得你的 key，不认得你的任务',
  ),
  summary: L(
    'Four provider spend APIs and not one has a row for "one task". Anthropic and OpenAI attribute to a credential fixed when you issued it, Vertex to a per-request label capped at ~1,000 values per key for the billing account\u2019s lifetime with no backfill, Bedrock to a tagged inference profile a caller can bypass with a raw model id \u2014 and every cost bucket is one day wide. Which dimension you can ask about is decided before the traffic exists.',
    '四家厂商的开销 API，没有一家有「一个任务」这一行。Anthropic 与 OpenAI 归因到一份在签发时就定死的凭证；Vertex 归因到逐请求的标签，但每个键在计费账户生命周期内约只有 1,000 个取值、且没有回填；Bedrock 归因到一个带标签的推理配置档，而调用方传个裸模型 id 就能绕过它——四家的成本桶统统有一天宽。你事后能问哪个维度，在流量存在之前就已经定了。',
  ),
  tags: ['agent-comparison', 'cost', 'infrastructure', 'observability', 'agentic-ai'],
};

export default post;
