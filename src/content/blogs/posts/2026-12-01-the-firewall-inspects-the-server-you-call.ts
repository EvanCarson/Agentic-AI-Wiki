import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-01',
  slug: 'the-firewall-inspects-the-server-you-call',
  title: L(
    'The firewall inspects the server you call, not the one you launch',
    '防火墙检查的是你调用的那台服务器，不是你启动的那台',
  ),
  summary: L(
    'Microsoft shipped a real network control for MCP at Ignite 2026: a Global Secure Access policy that blocks one tool on one server by name. Four conditions have to hold before it sees a single call — remote server, HTTP transport, terminated TLS, managed device — and the local stdio server a developer started from their editor satisfies none of them. The documentation says so plainly. Plan for the enforcement point you actually have.',
    '微软在 Ignite 2026 上交付了一个针对 MCP 的真实网络控制：一条 Global Secure Access 策略，可以按名字拦掉某台服务器上的某一个工具。但在它看到任何一次调用之前，有四个条件必须同时成立——远程服务器、HTTP 传输、已终结的 TLS、受管设备——而开发者从编辑器里启动的那台本地 stdio 服务器，一个都不满足。文档把这一点说得很直白。请按你真正拥有的那个执行点来做规划。',
  ),
  tags: ['mcp', 'safety', 'governance', 'infrastructure'],
};

export default post;
