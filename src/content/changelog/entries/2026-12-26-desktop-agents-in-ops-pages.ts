import { L, type ChangelogEntry } from '../types.ts';

const entry: ChangelogEntry = {
  date: '2026-12-26',
  title: L(
    'Three pages updated for desktop computer-use agents: trace artefacts, perception cost, developer laptops',
    '三页随桌面计算机操作智能体更新：轨迹产物、感知成本、开发者笔记本',
  ),
  items: [
    L(
      'Operations "Screenshots and DOM artefacts in agent traces" (E22) now covers the case where you do not own the capture. Skydive keeps no frames, has no window-level blackout and runs on OS permissions, so none of the page\'s five controls has anywhere to attach. New rule: decide per data class before rollout. If you need to reconstruct what the agent saw, run that work through your own harness. Otherwise the remaining control is a dedicated account or VM with only the target apps open.',
      '运维页《智能体轨迹中的截图与 DOM 产物》（E22）新增「截取不归你掌控」的情形。Skydive 不保留任何帧、没有窗口级涂黑、依靠操作系统权限运行，所以本页那五项控制手段一项都挂不上去。新增规则：推广前按数据类别逐一决定。如果事后需要还原智能体看到了什么，就把这类工作交给你自己运行的外壳；否则剩下的控制手段，就是一个只开着目标应用的专用账户或虚拟机。',
    ),
    L(
      'Operations "The per-step cost of looking" (B23) now prices computer use bought as a product, billed in time rather than tokens: 50 credits a minute on Default and ten times that on Fastest. From OpenAI\'s own 17× and 26× response-time figures, Fastest responds only about 1.5× faster than Default, so a Fastest task costs at least about 6.5× as much (our arithmetic, labelled as such). And because reaching 100% "doesn\'t automatically stop your task" while credits remain, a stuck detector is a cost control first.',
      '运维页《「看一眼」的每步成本》（B23）新增对「作为产品买来的计算机操作」的定价：它按时间而不是按 token 计费，Default 档每分钟 50 点，Fastest 档是它的十倍。按 OpenAI 自己给出的 17 倍与 26 倍响应时间数字，Fastest 的响应只比 Default 快约 1.5 倍，所以一个 Fastest 任务的成本至少约是 Default 的 6.5 倍（这是我们自己的推算，页面上已注明）。又因为只要点数还有剩，用到 100%「并不会自动停止你的任务」，卡死检测器在这里首先是一项成本控制。',
    ),
    L(
      'Playbook "Agents on developer workstations" (U32) gains a new Step 4. A desktop computer-use agent acts through Screen Recording and Accessibility with the user\'s logged-in sessions, so no filesystem or network sandbox sees what it does. The boundary that applies is the OS privacy layer. An MDM privacy-preferences (PPPC) profile can deny Screen Recording to a named app but cannot silently grant it, so decide which way that profile goes before the app reaches the fleet.',
      '实操手册《开发者工作站上的智能体》（U32）新增第 4 步。桌面计算机操作智能体通过「屏幕录制」与「辅助功能」权限、带着用户本人的登录会话来动手，所以任何文件系统或网络沙箱都看不见它做了什么。真正适用的边界是操作系统的隐私层。一份 MDM 下发的隐私偏好设置（PPPC）描述文件，可以对指定应用拒绝「屏幕录制」，却不能替用户静默授予它，所以请在这款应用进入设备群之前定好这份描述文件往哪边走。',
    ),
  ],
  lines: ['op', 'pb'],
};

export default entry;
