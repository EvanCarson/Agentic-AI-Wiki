import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-19',
  slug: 'the-screenshot-arrives-unscanned-or-not-at-all',
  title: L(
    'The screenshot arrives unscanned, or not at all',
    '那张截图要么未经扫描就到了，要么压根没到',
  ),
  summary: L(
    'MCP tools can now return images to Claude, and Anthropic documents the catch in its own warning: the image reaches the model before your code can inspect it. The other half is stranger — when the API drops an image you get a text block in its place whose wording, the docs say, can change. So the same server and the same request yield a chart for one tenant and a sentence for another, and the condition that decides which is your compliance posture, not your code.',
    'MCP 工具现在可以把图片返回给 Claude，而 Anthropic 在自己的警告里就写明了代价：图片在你的代码能够检查它之前，就已经到达模型。另一半更古怪——当 API 把一张图片丢掉时，你拿到的是一个顶替它的文本块，而文档说这个块的措辞是可能变的。于是同一台服务器、同一个请求，在一个租户那里得到一张图表，在另一个租户那里得到一句话；而决定是哪一种的，是你的合规配置，不是你的代码。',
  ),
  tags: ['mcp', 'safety', 'prompt-injection', 'ecosystem'],
};

export default post;
