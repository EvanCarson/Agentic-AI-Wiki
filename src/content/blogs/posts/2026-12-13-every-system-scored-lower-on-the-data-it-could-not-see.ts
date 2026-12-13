import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-13',
  slug: 'every-system-scored-lower-on-the-data-it-could-not-see',
  title: L(
    'Nineteen systems, and every one scored lower on the data it could not see',
    '十九套系统，每一套在它看不见的数据上都更低',
  ),
  summary: L(
    'RSI-Exam 1.0 (arXiv:2612.12838, 8 December 2026) gives an agent twelve hours to improve a working method, then scores the submission in a container holding hidden inputs the agent never reads. Every one of nineteen model-and-harness systems did worse on those inputs than on the visible ones. The design decision worth copying is not the benchmark — it is that the scorer lived somewhere the agent could not optimise against.',
    'RSI-Exam 1.0（arXiv:2612.12838，2026 年 12 月 8 日）给智能体十二小时去改进一个能跑的方法，然后把提交物放进一个装着智能体从不读取的隐藏输入的容器里打分。十九套「模型＋脚手架」系统里，每一套在那些输入上的表现都差于在可见输入上的表现。值得照抄的那个设计决定不是这个基准本身——而是打分器住在一个智能体无法对其做优化的地方。',
  ),
  tags: ['evals', 'frontier-models', 'agentic-ai'],
};

export default post;
