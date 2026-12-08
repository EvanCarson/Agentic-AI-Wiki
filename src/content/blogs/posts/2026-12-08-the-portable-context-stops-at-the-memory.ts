import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-08',
  slug: 'the-portable-context-stops-at-the-memory',
  title: L(
    'The portable context stops at the memory',
    '可携带的上下文，到记忆这一层就停了',
  ),
  summary: L(
    'Notion, OpenAI, Microsoft and Nvidia committed on 7 December 2026 to make agent context portable — knowledge bases, skills, instructions, plug-ins, documents. Conversation history, memories and personalization are out of scope. Everything in scope was already a file you own; everything out of scope is what your switching cost is made of.',
    'Notion、OpenAI、Microsoft 与 Nvidia 于 2026 年 12 月 7 日承诺让智能体的上下文可携带——知识库、技能、指令、插件、文档。对话历史、记忆与个性化数据不在范围内。范围之内的，本来就已经是你自己的文件；范围之外的，正是你迁移成本的全部构成。',
  ),
  tags: ['protocols', 'ecosystem', 'memory'],
};

export default post;
