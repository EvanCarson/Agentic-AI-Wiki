import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-11',
  slug: 'zero-access-until-somebody-shares',
  title: L(
    'Zero access until somebody shares',
    '在有人分享给它之前，它什么都看不到',
  ),
  summary: L(
    'Google opened the Gemini agent to businesses on 9 December 2026, and a team mini arrives with its own verified Workspace account, email address, Drive storage, Calendar and cloud computer — and no access to private data until a colleague shares something with it. That last clause is the whole security model: the permission boundary for an autonomous actor is now discretionary, per-document sharing, the one surface every access review exists to clean up after.',
    'Google 在 2026 年 12 月 9 日把 Gemini agent 开放给企业，而一个 team mini 一出生就带着自己的已验证 Workspace 账号、邮箱地址、Drive 存储、日历和一台云端电脑——并且在有同事分享东西给它之前，它对私有数据没有任何访问权。最后那半句就是全部的安全模型：一个自主行动者的权限边界，如今是「自由裁量、逐文档」的分享行为，而那恰恰是每一次访问权复核都在事后收拾的那个面。',
  ),
  tags: ['agentic-ai', 'governance', 'ecosystem', 'safety'],
};

export default post;
