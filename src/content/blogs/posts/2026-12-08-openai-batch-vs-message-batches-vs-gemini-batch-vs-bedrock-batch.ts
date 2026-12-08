import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-08',
  slug: 'openai-batch-vs-message-batches-vs-gemini-batch-vs-bedrock-batch',
  title: L(
    'OpenAI Batch vs Message Batches vs Gemini Batch vs Bedrock: the discount is identical, the deadline is not',
    'OpenAI Batch、Message Batches、Gemini Batch 与 Bedrock 批量推理：折扣完全一样，截止期限却不一样',
  ),
  summary: L(
    'All four platforms cut token prices by half for asynchronous work, so price is not the decision. The clock is: Anthropic and OpenAI stop 24 hours after submission, Vertex only starts its 24 hours once the job begins running after up to 72 hours of queueing, and Bedrock lets you set a timeout up to 168 hours.',
    '四个平台都把异步工作的 token 价格砍半，所以价格不是决策点。时钟才是：Anthropic 和 OpenAI 在提交后 24 小时停表，Vertex 的 24 小时要等作业真正开始运行才起算（排队最长 72 小时），而 Bedrock 允许你把超时设到 168 小时。',
  ),
  tags: ['agent-comparison', 'cost', 'infrastructure'],
};

export default post;
