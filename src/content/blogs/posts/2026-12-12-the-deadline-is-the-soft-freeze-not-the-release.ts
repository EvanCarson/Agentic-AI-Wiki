import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-12',
  slug: 'the-deadline-is-the-soft-freeze-not-the-release',
  title: L(
    'The deadline is the soft freeze, not the release',
    '真正的截止日是软冻结，不是发布日',
  ),
  summary: L(
    "MCP now ships on a published six-month calendar, and the milestone that decides what is in a revision is the soft freeze 2.5 months before it — the point at which a proposal must already be Final and merged. For the 30 March 2027 revision the public tracker puts that in mid-January, about five weeks out, which means the release date is when you find out rather than when you can still act. The consumer side of the same change is the better half: a protocol pin finally has a knowable expiry.",
    'MCP 现在按一份公开的六个月日历发布，而决定一个修订版里有什么的那个节点，是发布前两个半月的软冻结——到那一刻，提案必须已经达到 Final 并合并。对 2027 年 3 月 30 日那一版，公开的发布追踪器把这个日子放在一月中旬，大约五周之后；这意味着发布日是你「得知结果」的那天，而不是你还能有所作为的那天。同一项变化在消费端的那一半反而更有价值：协议版本的钉死，终于有了一个可预知的到期日。',
  ),
  tags: ['mcp', 'protocols', 'ecosystem', 'governance'],
};

export default post;
