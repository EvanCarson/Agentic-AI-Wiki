import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-19',
  slug: 'the-verified-domain-is-what-blocks-the-sign-in',
  title: L(
    'The verified domain is what blocks the sign-in',
    '挡住登录的，恰恰是那个已验证的域名',
  ),
  summary: L(
    'Anthropic now runs an OpenID Connect provider, and the documentation names the one population it cannot identify: a person who belongs only to Claude Enterprise organizations where one has verified their email domain cannot approve any sign-in request. The refusal arrives as access_denied, the same code a decline uses, and the docs tell you not to read it as a decline — so your funnel cannot separate "no thanks" from "structurally excluded." The token that does arrive carries no organization at all.',
    'Anthropic 如今自己在跑一个 OpenID Connect 提供方，而文档点名了它唯一无法识别的那批人：一个只隶属于 Claude Enterprise 组织、且其中一个组织验证过其邮箱域名的人，无法批准任何登录请求。这次拒绝以 access_denied 到达——与「用户主动拒绝」是同一个错误码——而文档还叮嘱你别把它读成拒绝。于是你的漏斗分不清「不用了谢谢」和「结构性被排除在外」。而真正到手的那枚令牌，压根不携带任何组织信息。',
  ),
  tags: ['protocols', 'governance', 'developer-tools', 'ecosystem'],
};

export default post;
