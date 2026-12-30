import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-30',
  slug: 'tei-vs-infinity-vs-vllm-vs-ollama-embeddings',
  title: L(
    'TEI vs Infinity vs vLLM vs Ollama: who decided where to cut your document',
    'TEI、Infinity、vLLM 与 Ollama：是谁决定了从哪里截断你的文档',
  ),
  summary: L(
    'Send a 1,200-token document to a 512-token model and the four embedding servers disagree three ways: TEI has truncated by default since v1.9.0 and keeps the head, Ollama truncates by default and keeps the head, vLLM errors and keeps the tail only when you opt in, and Infinity documents neither. Two of those change your vectors silently and in opposite directions, which is also why the published throughput ratios between these servers contradict each other.',
    '把一份 1200 token 的文档发给一个 512 token 的模型，这四台嵌入服务器会给出三种不同的答复：TEI 自 v1.9.0 起默认截断并保留开头，Ollama 默认截断并保留开头，vLLM 报错、只有你主动开启时才保留结尾，而 Infinity 两者都没有记录。其中两台会沉默地、朝相反方向改变你的向量——这也正是这些服务器之间公布出来的吞吐比值互相矛盾的原因。',
  ),
  tags: ['agent-comparison', 'infrastructure', 'rag', 'self-hosted', 'open-source'],
};

export default post;
