import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-10',
  slug: 'a-deny-is-a-value-not-a-block',
  title: L(
    'A deny is a value, not a block',
    'deny 是一个值，不是一道闸',
  ),
  summary: L(
    'Claude Managed Agents extended permission policies to custom tools — and the three policy names mean different things on either side of one line. For tools Anthropic runs, a denial is enforced and your client cannot override it. For the tools you wrote, it is a field in an event that your code has to honour, and its default is always_allow.',
    'Claude Managed Agents 把权限策略扩展到了自定义工具——而同样这三个策略名，在一条分界线的两侧含义并不相同。对 Anthropic 代跑的工具，拒绝是被执行的，你的客户端无法推翻；而对你自己写的工具，它只是事件里的一个字段，要靠你的代码去遵守，而它的默认值是 always_allow。',
  ),
  tags: ['agentic-ai', 'safety', 'developer-tools', 'governance'],
};

export default post;
