import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-11',
  slug: 'the-privacy-promise-is-a-config-value',
  title: L(
    'The privacy promise is a config value',
    '那条隐私承诺是一个配置项',
  ),
  summary: L(
    "Proton shipped Lumo Code on 10 December 2026: a GPL-3.0 terminal coding agent whose default route runs inference on Proton's own Swiss and EU servers, and which also speaks to Anthropic, OpenAI, Ollama and LM Studio. One binary, four routes, and Proton's own page says requests to external providers fall under those providers' policies — so the guarantee is not a property of the agent you installed. It is a property of the leg you selected, and that leg is the part nobody published.",
    'Proton 在 2026 年 12 月 10 日发布了 Lumo Code：一个 GPL-3.0 的终端编码智能体，默认路线把推理跑在 Proton 自己位于瑞士与欧盟的服务器上，同时它也能接 Anthropic、OpenAI、Ollama 与 LM Studio。一个二进制、四条路线，而 Proton 自己的页面写明：发往外部提供方的请求适用那些提供方的隐私政策——所以那条保证并不是你装下来的这个智能体的性质。它是你所选的那一段链路的性质，而那一段，恰恰是没有被公开出来的那部分。',
  ),
  tags: ['coding-agents', 'open-source', 'self-hosted', 'governance'],
};

export default post;
