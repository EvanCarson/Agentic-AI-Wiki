import { L, type BlogPost } from '../types.ts';

const post: BlogPost = {
  date: '2026-12-04',
  slug: 'silero-vs-smart-turn-v3-vs-livekit-turn-detector-vs-hosted-vad',
  title: L(
    'Silero VAD vs Smart Turn v3 vs LiveKit Turn Detector vs hosted semantic VAD',
    'Silero VAD、Smart Turn v3、LiveKit Turn Detector 与托管式语义 VAD',
  ),
  summary: L(
    'Picking an end-of-turn detector is not picking an accuracy number — it is deciding who sets one threshold, and which of two errors you would rather make. Smart Turn v3 is 8M parameters on a Whisper Tiny encoder, 23 languages, BSD-2-Clause; LiveKit v1.1 is a Qwen2.5-0.5B-Instruct fine-tune that reads the words, 14 languages, under a non-standard model licence; both are documented as running on top of Silero rather than instead of it, so only the hosted speech-to-speech option is a real either/or — and it is the one that takes the dial away. No independent head-to-head exists: one academic comparison found a learned policy did not beat the Silero or LiveKit timing baselines, and the models emit their boundary scores at 80, 240 and 320 ms, so any single-number ranking is comparing threshold choices.',
    '挑一个话轮结束检测器，挑的不是准确率数字——而是谁来设定那一个阈值，以及你宁愿犯两种错误中的哪一种。Smart Turn v3 是 Whisper Tiny 编码器上的 800 万参数、23 种语言、BSD-2-Clause；LiveKit v1.1 是会读词的 Qwen2.5-0.5B-Instruct 微调版、14 种语言、采用非标准模型许可证；两者的文档都写明它们跑在 Silero 之上而非替代它，所以唯一真正的二选一是托管的语音到语音方案——而它正是把旋钮拿走的那一个。独立的正面对决并不存在：有一次学术对比发现学出来的策略并没有打败 Silero 或 LiveKit 的计时基线，而这些模型分别在 80、240 和 320 毫秒给出边界分数，所以任何单数字排名比较的都是阈值选择。',
  ),
  tags: ['agent-comparison', 'voice-agents', 'open-source', 'realtime'],
};

export default post;
