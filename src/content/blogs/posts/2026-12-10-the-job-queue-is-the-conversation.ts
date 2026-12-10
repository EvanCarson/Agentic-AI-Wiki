import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-10',
  slug: 'the-job-queue-is-the-conversation',
  title: L(
    'The job queue is the conversation',
    '任务队列就是那段对话',
  ),
  summary: L(
    'Async tools let a Messages API call stay open for minutes while Claude keeps working — and the API deliberately keeps no state about it: no open connection, no timeout, no list of running calls. The transcript becomes the job registry, and a job registry you may not compact, may not batch and may not clear grows for as long as the job runs.',
    '异步工具让 Messages API 上的一次工具调用可以挂着好几分钟，而 Claude 继续干活——而 API 刻意不为此保留任何状态：不留连接、不计超时、不告诉你哪些调用还在跑。于是那份对话记录成了任务登记表，而一份不许压缩、不能走批处理、也清不掉的任务登记表，会随着任务一直长下去。',
  ),
  tags: ['agentic-ai', 'developer-tools', 'infrastructure', 'safety'],
};

export default post;
