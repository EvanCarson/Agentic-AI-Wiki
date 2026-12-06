import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-06',
  slug: 'theagentcompany-vs-crmarena-pro-vs-workarena-vs-ui-cube',
  title: L(
    'TheAgentCompany vs CRMArena-Pro vs WorkArena++ vs UI-CUBE',
    'TheAgentCompany、CRMArena-Pro、WorkArena++ 与 UI-CUBE',
  ),
  summary: L(
    'Four benchmarks put an agent inside a simulated workplace and all four report a cliff — 58% to 35%, 84.8% to 19.4%, 37.7% to 8.3%, and WorkArena++ at 93.9% for humans against 2.1% for the best agent. The cliff is not the finding. Each benchmark resolves the credit rule, the composition depth and the human baseline differently, so the headline numbers are not comparable in either direction, and TheAgentCompany reports 30.3% and 39.3% for the same run purely because it blends checkpoint progress half-and-half with the binary bit. The one figure that transfers is the one measured inside the same harness as the agent, which is why only WorkArena++ tells you how far from a person you actually are.',
    '四个基准把智能体放进模拟职场，而四个都报出一道断崖——58% 到 35%、84.8% 到 19.4%、37.7% 到 8.3%，以及 WorkArena++ 的人类 93.9% 对最佳智能体 2.1%。断崖本身不是结论。每个基准对给分规则、复合深度与人类基线的处理都不同，于是这些头条数字在任何方向上都不可比；而 TheAgentCompany 为同一次运行同时报出 30.3% 与 39.3%，纯粹因为它把检查点进度与那个二元比特对半混合。唯一能迁移的数字，是在与智能体同一套测量装置内测出来的那一个——这就是为什么只有 WorkArena++ 能告诉你，你离一个人究竟还有多远。',
  ),
  tags: ['agent-comparison', 'evals', 'agentic-ai'],
};

export default post;
