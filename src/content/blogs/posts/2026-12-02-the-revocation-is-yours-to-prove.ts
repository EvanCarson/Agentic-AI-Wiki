import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-02',
  slug: 'the-revocation-is-yours-to-prove',
  title: L(
    'The revocation is yours to prove',
    '吊销这件事，要由你来举证',
  ),
  summary: L(
    "Wells Fargo's Online Access Agreement added a section on AI agents effective 24 November 2026: give an agent your login credentials and its instructions are deemed authorized by you, with no duty on the bank to investigate — extending, as quoted in coverage, to transactions you did not intend, to errors in the agent's interpretation, to manipulated inputs, and to an agent exceeding the authority you gave it. Responsibility runs until you notify the bank, and you are expected to keep documentation of the revocation and produce it on request. Peers reportedly went the other way and blocked third-party agents outright. Both answers skip the same step — neither authenticates the agent — and the artifact that now carries legal weight is the one almost no agent platform emits.",
    '富国银行的《在线访问协议》新增了一节关于 AI 智能体的条款，2026 年 11 月 24 日生效：你把登录凭据交给一个智能体，它发出的指令就被视为你本人授权，银行没有查验其权限的义务——而据相关报道所引述，这一条还延伸到你并不想要的交易、智能体对指令理解有误、输入被操纵，以及智能体超出你给它的权限。责任一直延续到你通知银行为止，而你被要求保留吊销的书面记录并在银行索要时出示。据报道，同业选择了相反的做法，直接封掉第三方智能体。两个答案跳过的是同一步——都没有对智能体做身份认证——而如今真正具有法律效力的那份凭据，恰恰是几乎没有哪个智能体平台会产出的东西。',
  ),
  tags: ['agentic-ai', 'governance', 'safety', 'ecosystem'],
};

export default post;
