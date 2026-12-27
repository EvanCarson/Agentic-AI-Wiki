import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-27',
  slug: 'prompt-caching-anthropic-vs-openai-vs-gemini-vs-bedrock',
  title: L(
    'Prompt caching: who decides what gets cached, and who pays for the write',
    '提示词缓存：谁决定缓存什么，以及谁为写入付钱',
  ),
  summary: L(
    'All four major APIs now cache prompt prefixes without being asked, so the explicit breakpoint has stopped being the switch that turns caching on and become the lever that decides what you will not pay to write. The two largest vendors are moving in opposite directions on whether you get that lever at all — OpenAI added explicit breakpoints on its newest models, Google removed them on Gemini 4 — which leaves prompt layout as the only optimisation that survives a provider switch.',
    '四家主要 API 如今都会在你没开口的情况下缓存提示词前缀，于是显式断点不再是「打开缓存」的开关，而变成了「决定你不为什么付写入费」的那根杠杆。而两家最大的厂商在「你到底有没有这根杠杆」这件事上正朝相反方向走——OpenAI 在最新模型上加了显式断点，Google 在 Gemini 4 上把它拿掉了——这让提示词排布成为唯一一项能挺过换供应商的优化。',
  ),
  tags: ['agent-comparison', 'cost', 'frontier-models', 'infrastructure'],
};

export default post;
