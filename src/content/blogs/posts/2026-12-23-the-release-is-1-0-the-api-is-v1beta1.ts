import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-23',
  slug: 'the-release-is-1-0-the-api-is-v1beta1',
  title: L(
    'The release is 1.0, the API is v1beta1',
    '发布号是 1.0，API 版本却是 v1beta1',
  ),
  summary: L(
    'Kubernetes grew a native agent layer in the last quarter of 2026, and its version numbers are not upgrade contracts. Agent Sandbox tags v1.0.15 while serving agents.x-k8s.io/v1beta1, and shipped three Action Required breaking changes inside the v1.0.14 patch release — one a Cilium prerequisite that has to land before the controller. Plan this stack off the release notes, at a one-week cadence.',
    'Kubernetes 在 2026 年最后一个季度长出了原生的智能体层，而它的版本号并不是升级契约。Agent Sandbox 打的标签是 v1.0.15，提供的 API 组却是 agents.x-k8s.io/v1beta1；它还在 v1.0.14 这个补丁版本里塞进了三项「Action Required」破坏性变更——其中一项是必须抢在控制器之前落地的 Cilium 前置条件。请照着发布说明来排这套栈的升级，节奏是一周一次。',
  ),
  tags: ['infrastructure', 'open-source', 'ecosystem', 'sandboxing', 'agentic-ai'],
};

export default post;
