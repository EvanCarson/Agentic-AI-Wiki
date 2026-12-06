import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-06',
  slug: 'the-registration-is-live-the-meter-is-not',
  title: L(
    'The registration is live, the meter is not',
    '注册已上线，计费还没开',
  ),
  summary: L(
    "Salesforce opens third-party agent registration on 8 December 2026 and gives customers until 8 March 2027 to register the personal agents they already use — and the requirement is not a directory entry but a per-request declaration, owed whether the agent arrives through Salesforce's MCP server, your own, or the plain REST API. Its own pricing page says agent usage is not metered or charged today and that metering starts only after at least thirty days' written notice, which is the part worth reading twice: the declaration you wire up in December is also the instrument that would make a future meter countable. This inverts the detection problem every agent-access policy of 2026 has failed to solve, by moving the cost from the platform's detector to your disclosure.",
    'Salesforce 于 2026 年 12 月 8 日开放第三方智能体注册，并给客户到 2027 年 3 月 8 日的时间，去为他们已经在用的个人智能体完成注册——而这项要求不是在目录里添一条记录，而是一次按请求的自我声明，无论智能体是经由 Salesforce 的 MCP 服务器、你自己的服务器，还是普通 REST API 抵达，都得交。它自己的定价页说，智能体用量目前既不计量也不收费，且计量只会在至少三十天书面通知之后才开始——这才是值得读两遍的那部分：你在十二月接好的那次声明，同时也是让未来的计量能够被数清的那件仪器。这把 2026 年每一份智能体访问政策都没能解决的检测难题反转了过来：它把成本从平台的检测器挪到了你的披露上。',
  ),
  tags: ['governance', 'ecosystem', 'mcp', 'agentic-ai'],
};

export default post;
