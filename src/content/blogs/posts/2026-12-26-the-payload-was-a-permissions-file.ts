import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-26',
  slug: 'the-payload-was-a-permissions-file',
  title: L(
    'The payload was a permissions file',
    '真正的载荷是一份权限配置文件',
  ),
  summary: L(
    'Microsoft Threat Intelligence documented a ClickFix campaign on 8 December 2026 that installs a legitimate release of the open-source OpenCode agent, writes a config setting permissions to allow, and runs it with automatic approval against prompts fetched per device. There is no malware binary to match and no custom protocol to fingerprint — the implant is a config file and a text prompt, and the capability set changes without a redeploy.',
    'Microsoft Threat Intelligence 在 2026 年 12 月 8 日记录了一场 ClickFix 行动：它装的是开源 OpenCode 智能体的一个正规发行版，写入一份把 permissions 设为 allow 的配置，再按设备逐台拉取提示词、以自动批准的方式把它跑起来。没有恶意二进制可比对，也没有自定义协议可指纹化——植入物是一个配置文件加一段文本提示词，而能力集合不需要重新投放就会变。',
  ),
  tags: ['safety', 'coding-agents', 'agentic-ai', 'developer-tools'],
};

export default post;
