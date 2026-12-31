import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-31',
  slug: 'openai-vs-langgraph-vs-crewai-vs-claude-agent-loop-limits',
  title: L(
    'OpenAI vs LangGraph vs CrewAI vs Claude: when the agent runs out of turns',
    'OpenAI、LangGraph、CrewAI 与 Claude：智能体把回合用光的时候',
  ),
  summary: L(
    'Read the four shipped packages and the default loop caps are 10, 25, 10007 and none — a thousandfold spread over a setting every tutorial copies between frameworks. The spread is not the problem. Three of the four raise or return something your code cannot ignore; CrewAI spends one more model call forcing a final answer and hands it back as an AgentFinish with exactly three fields, none of which records that the run ran out.',
    '把这四个已发布的包读一遍，默认循环上限分别是 10、25、10007 和「没有」——一个被每份教程在各框架之间互相抄来抄去的设置，竟有上千倍的落差。落差本身还不是问题。四者中有三者抛出或返回某种你的代码无法忽视的东西；而 CrewAI 会再花一次模型调用去逼出一个最终答案，然后把它作为一个只有三个字段的 AgentFinish 交回给你，而这三个字段没有一个记录着「这次运行是跑没了」。',
  ),
  tags: ['agent-comparison', 'agent-frameworks', 'orchestration', 'agentic-ai'],
};

export default post;
