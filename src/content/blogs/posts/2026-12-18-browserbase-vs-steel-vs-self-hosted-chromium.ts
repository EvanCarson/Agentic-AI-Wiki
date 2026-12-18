import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-18',
  slug: 'browserbase-vs-steel-vs-self-hosted-chromium',
  title: L(
    'Browserbase vs Steel vs self-hosted Chromium: the meter runs while the model thinks',
    'Browserbase、Steel 与自建 Chromium：模型在思考时，计价表照样在走',
  ),
  summary: L(
    'Cloud browsers bill for the wall-clock a browser is held open, and a browsing agent spends most of that wall-clock waiting on a model rather than on a page — so the meter is largely measuring your inference latency. That reframes the comparison: the hourly rate is nearly interchangeable between vendors, while the idle timeout and the maximum session length are not, and those two settings decide both your bill and whether your longest trajectories can run at all. Steel documents a 5-minute default timeout with an inactivity cut-off and per-second billing; Browserbase documents 6-hour sessions with a one-minute floor and keep-alive idle time that counts until release.',
    '云浏览器按浏览器被持有的挂钟时间计费，而一个浏览智能体的这段挂钟时间，大部分是花在等模型而不是等页面上——所以计价表量的其实多半是你的推理延迟。这让对比的重心变了：各家的小时单价几乎可以互换，但空闲超时和单次会话时长上限不能，而正是这两项设定同时决定了你的账单，以及你最长的那些任务轨迹究竟能不能跑完。Steel 的文档写明默认超时 5 分钟、带不活动截断、按秒计费；Browserbase 的文档则写明会话最长 6 小时、每次会话有 1 分钟计费下限，且 keep-alive 的空闲时间会一直计到释放为止。',
  ),
  tags: ['browser-agents', 'agent-comparison', 'infrastructure', 'cost', 'agentic-ai'],
};

export default post;
