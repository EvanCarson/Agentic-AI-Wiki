import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-03',
  slug: 'the-refusal-came-back-as-a-200',
  title: L(
    'The refusal came back as a 200',
    '那次拒答是以 200 返回的',
  ),
  summary: L(
    'Schema-guaranteed output is a guarantee about one code path, and every documented way off that path returns HTTP 200. A refusal arrives with stop_reason "refusal", a 200, a bill for the tokens generated, and output that need not match your schema. A max_tokens cut-off hands you a valid prefix of an invalid document. And the third exit sets no special stop_reason at all: enum capitalization is not guaranteed, so Anthropic\'s own example shows an enum of three values returning a fourth that differs only in a capital letter — completing normally, with no error. Worth knowing before you add a field: asking a property for the model\'s step-by-step reasoning can itself trigger a reasoning_extraction refusal.',
    '「有 schema 保证的输出」是一个关于某一条代码路径的保证，而每一条有文档记载的离开该路径的方式，返回的都是 HTTP 200。一次拒答抵达时带着 stop_reason 为 "refusal"、一个 200、一张已生成 token 的账单，以及一份不必符合你 schema 的输出。一次 max_tokens 截断递给你的是「一份无效文档的有效前缀」。而第三个出口压根不设任何特殊的 stop_reason：enum 的大小写没有保证，所以 Anthropic 自己的例子展示了一个三值 enum 返回了第四个值，而它只差一个大写字母——正常完成，不报错。在你加字段之前还值得知道一件事：让某个属性去索要模型的分步推理，本身就可能触发一次 reasoning_extraction 拒答。',
  ),
  tags: ['agentic-ai', 'developer-tools', 'safety', 'observability'],
};

export default post;
