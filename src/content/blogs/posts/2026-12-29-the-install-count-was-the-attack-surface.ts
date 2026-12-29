import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-29',
  slug: 'the-install-count-was-the-attack-surface',
  title: L(
    'The install count was the attack surface',
    '真正的攻击面是那个安装数',
  ),
  summary: L(
    'JFrog disclosed LeaderboardCoup on 21 December 2026: thousands of fake agent skills copying real names reached the top of the skills.sh Hot and Trending lists on roughly 101 million claimed installs. The campaign did not defeat a scanner — per Vercel\'s bulletin, audited malicious skills were often not flagged — it defeated a ranking built on a number the directory publishes but cannot verify, which is also why nobody can say how many people were actually hit.',
    'JFrog 在 2026 年 12 月 21 日披露了 LeaderboardCoup：数千个抄用真实名字的伪造智能体 skill，凭着大约 1.01 亿次声称的安装量，冲上了 skills.sh 的 Hot 与 Trending 榜首。这场行动打败的不是扫描器——按 Vercel 的公告，被审计过的恶意 skill 常常没有被标出来——它打败的是一套建立在「目录自己公布、却无法核实的数字」之上的排名；而这同一件事，也正是没人说得清到底有多少人真的中招的原因。',
  ),
  tags: ['safety', 'coding-agents', 'ecosystem', 'agentic-ai'],
};

export default post;
