import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-12',
  slug: 'lmcache-vs-mooncake-vs-kvbm-vs-vllm-native-offload',
  title: L(
    "LMCache vs Mooncake vs Dynamo KVBM vs vLLM's built-in offload",
    'LMCache、Mooncake、Dynamo KVBM 与 vLLM 自带的 offload',
  ),
  summary: L(
    "NVIDIA's own documentation says the quiet part: KVBM, LMCache, FlexKV and HiCache are alternatives, not layers — one connector per worker, and you cannot stack them. That turns a shopping decision into an architecture decision, and for an agent the deciding axis is not throughput. It is how long the prefix must survive between turns and which workers have to be able to read it, which means your router picks your connector before your benchmark does.",
    "NVIDIA 自家文档把那句不便说的话说了：KVBM、LMCache、FlexKV 与 HiCache 是互斥的替代方案，不是可以叠起来的层——每个 worker 只能挂一个 connector，叠不起来。于是这从一道采购题变成了一道架构题；而对智能体来说，决定性的那条轴不是吞吐，而是前缀必须在两轮之间存活多久、以及哪些 worker 必须能读到它——这意味着给你选 connector 的是你的路由器，而不是你的压测结果。",
  ),
  tags: ['infrastructure', 'self-hosted', 'open-source', 'cost'],
};

export default post;
