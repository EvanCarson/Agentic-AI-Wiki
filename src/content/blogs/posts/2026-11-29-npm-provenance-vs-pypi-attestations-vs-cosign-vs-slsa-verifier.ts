import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-11-29',
  slug: 'npm-provenance-vs-pypi-attestations-vs-cosign-vs-slsa-verifier',
  title: L(
    'npm provenance vs PyPI attestations vs cosign vs slsa-verifier',
    'npm provenance、PyPI attestations、cosign 与 slsa-verifier 对比',
  ),
  summary: L(
    'All four bind an artifact digest to a build identity, and only two refuse to run until you say which identity you expected. That difference is the whole of whether provenance stops a typosquat — checked live against the registries on 29 November 2026.',
    '四者都把一个产物摘要绑定到一个构建身份上，而只有两者在你说出「你期望的是哪个身份」之前拒绝运行。这道差别就是「provenance 能不能拦住一个仿冒包」的全部——2026 年 11 月 29 日对各注册表实测核对。',
  ),
  tags: ['agent-comparison', 'safety', 'developer-tools', 'open-source', 'infrastructure'],
};

export default post;
