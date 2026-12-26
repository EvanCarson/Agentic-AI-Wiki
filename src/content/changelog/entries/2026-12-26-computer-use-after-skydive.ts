import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-26',
  title: L(
    'Computer use refreshed for Skydive and Gemini on Mac: concept, playbook and a blog update',
    '计算机操作随 Skydive 与 Mac 版 Gemini 更新：概念页、实操手册与博客补记',
  ),
  items: [
    L(
      'Concept "Computer Use & GUI Agents" (A11) brought up to date. The landscape now has two waves: model APIs and hosted browsers in 2024–25, then agents on the user\'s own desktop at the end of 2026. Gemini computer use on Mac was announced 19 November, works in an isolated background window, and was reported free in four countries from 15 December. OpenAI Skydive shipped 14 December on macOS and 18 December on Windows, streams the whole desktop and shares your cursor. The loop section now says the screenshot is no longer universal. OpenAI reports Skydive 17× and 26× faster to respond, but with OSWorld 2.1 accuracy "similar" to the screenshot baseline, so streaming is a latency fix, not a reliability one.',
      '概念页《计算机操作与图形界面智能体》（A11）更新到当前状态。格局现在分两波：2024–25 年是模型 API 与托管浏览器，2026 年底则是跑在用户自己桌面上的智能体。Mac 版 Gemini 计算机操作于 11 月 19 日发布，在一个隔离的后台窗口里工作，据报道自 12 月 15 日起在四个国家免费开放。OpenAI Skydive 于 12 月 14 日上线 macOS、12 月 18 日上线 Windows，把整个桌面实时传给模型并与你共用光标。循环一节如今写明截图已不再是唯一形态。OpenAI 报告 Skydive 的响应速度快 17 倍和 26 倍，但 OSWorld 2.1 准确率与截图基线「相近」，所以实时流修的是延迟，不是可靠性。',
    ),
    L(
      'Playbook "Computer-Use & GUI Agents" (U4) gains a new Step 6 on deciding whose screen the agent gets. It covers four properties. Collision: Skydive\'s help page says a takeover "can pause Skydive, but some actions may continue," and it may retake the pointer. Blast radius: the whole display versus the apps you granted. Confirmation scope: both vendors gate only named actions, and form submits and payments are not on Skydive\'s list. The meter: 5 to 25 hours a week depending on plan, only 2.7 on Pro 500\'s Fastest speed, then per-second credits at 50 a minute on Default and ten times that on Fastest, and 100% "doesn\'t automatically stop your task." It also covers the macOS 26 versus macOS Sequoia 15 minimums that split a mixed fleet.',
      '实操手册《计算机操作与 GUI 智能体》（U4）新增第 6 步：决定智能体拿到的是谁的屏幕。它讲四项属性。冲突：Skydive 的帮助页面说，接管「可以让 Skydive 暂停，但某些动作可能会继续」，而且它可能重新接管指针。爆炸半径：整块显示器，还是你授权的那几个应用。确认范围：两家都只闸住点名的动作，提交表单与付款不在 Skydive 的清单上。计量表：按套餐每周 5 到 25 小时，Pro 500 的 Fastest 档只有 2.7 小时，之后按秒扣点数，Default 档每分钟 50 点、Fastest 档是它的十倍，而用到 100%「并不会自动停止你的任务」。另有 macOS 26 与 macOS Sequoia 15 这两条最低要求如何把一支混合设备群一分为二。',
    ),
    L(
      'AI Blog "The stream is live, the record is a summary" updated. The help-page question it flagged for verification is now settled: a takeover is a pause, not a cancellation. There is also a dated note on the Windows launch, the Plus and Business Standard free trial to 2 January 2027, and the macOS 26 minimum.',
      'AI 博客《画面是实时流，留下的却只是一份摘要》已更新。原文标注待核实的那处帮助页面措辞如今已有定论：接管是暂停，不是取消。另加了一条带日期的补记，说明 Windows 版上线、Plus 与 Business Standard 免费试用持续到 2027 年 1 月 2 日，以及 macOS 26 的最低要求。',
    ),
  ],
  lines: ['co', 'pb', 'bl'],
};

export default entry;
