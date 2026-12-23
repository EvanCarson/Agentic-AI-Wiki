import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-23',
  slug: 'the-repository-is-a-config-file',
  title: L(
    'The repository is a config file',
    '仓库本身就是一份配置文件',
  ),
  summary: L(
    'MCP reference servers v2.7.0 closed 32 security advisories on 5 December 2026, and twenty of them are in mcp-server-git. The five criticals are five routes to one sentence: a repository you cloned named a program, and git ran it. Three of the twenty are hardening that failed rather than hardening that was missing — including one where a Git 2.54 feature reopened a hole the server had already closed.',
    'MCP 参考服务器 v2.7.0 在 2026 年 12 月 5 日一次性关掉 32 则安全公告，其中二十则落在 mcp-server-git 上。那五则严重级别其实是通往同一句话的五条路：你克隆下来的仓库点了一个程序的名，而 git 把它跑了起来。二十则里有三则不是「缺了加固」，而是「加固失效了」——其中一则是 Git 2.54 的新特性，把服务器早已堵上的洞重新打开。',
  ),
  tags: ['safety', 'mcp', 'open-source', 'developer-tools', 'sandboxing'],
};

export default post;
