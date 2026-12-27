import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-27',
  slug: 'the-hardening-shipped-as-a-minor-release',
  title: L(
    'The hardening shipped as a minor release',
    '加固是以一次小版本发布的形式来的',
  ),
  summary: L(
    'Microsoft Agent Framework is at 1.29 and its December releases are a long list of [BREAKING] changes that are mostly security defaults being closed: agent-card destinations now require an allowedHosts collection, guest code gets a 30-second execution limit, shell and container runtimes need fully qualified paths, and MCP failures return fixed text instead of exception text. Read each line backwards and it tells you what the default was in the version you are running today.',
    'Microsoft Agent Framework 已经到了 1.29，而它 12 月的几次发布是一长串 [BREAKING] 变更，其中大多数是在关上安全默认值：agent card 的目的地现在必须给出 allowedHosts 集合、来客代码被加上 30 秒执行上限、shell 与容器运行时需要完全限定路径、MCP 失败改为返回固定文本而非异常文本。把每一行倒过来读，它说的正是你今天正在跑的那个版本里，默认值是什么。',
  ),
  tags: ['agent-frameworks', 'safety', 'sandboxing', 'developer-tools', 'open-source'],
};

export default post;
