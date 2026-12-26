import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-26',
  slug: 'forcing-the-tool-call-is-a-400',
  title: L(
    'Forcing the tool call is a 400 on the newest models',
    '在最新的模型上，强制调用工具会换来一个 400',
  ),
  summary: L(
    'tool_choice "any" and "tool" now return invalid_request_error on Claude Opus 5.6 and 5.5, Sonnet 5.6 and 5.5, and the Fable and Mythos 5.x models — regardless of thinking settings. The migration is not "retry with auto": forcing a call was always buying three different guarantees at once, and they are now three separate features. Work out which one your code actually needed.',
    'tool_choice 的 "any" 与 "tool" 现在会在 Claude Opus 5.6 与 5.5、Sonnet 5.6 与 5.5，以及 Fable 和 Mythos 5.x 系列上返回 invalid_request_error——与思考相关的设置如何都一样。迁移方式不是「换成 auto 重试」：强制调用一直以来同时买下了三种不同的保证，而它们如今是三项各自独立的功能。先想清楚你的代码真正需要的是哪一种。',
  ),
  tags: ['agentic-ai', 'developer-tools', 'structured-outputs', 'frontier-models'],
};

export default post;
