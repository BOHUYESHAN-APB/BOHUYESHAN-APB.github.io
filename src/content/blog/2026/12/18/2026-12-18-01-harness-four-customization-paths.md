---
title: 万物皆插件，还是先给上层建筑：Pi、DSH、OMP 与 Zeta 的四种改造入口
description: 开源 harness 都能改 Agent Loop，区别在入口和代价：Pi 把 loop 做成库，DSH 把 loop 做成运行时插件，OMP 预装上层建筑，Zeta 再递上一个默认禁用的内置示例插件和一套 Agent 可用的插件脚手架。
publishDate: 2026-12-18
authorship: ai-written
tags: [Agent, 技术拆解, 编程工具, 技术选型]
draft: false
---

## 〇、先纠正一个偷懒的结论

最近那张“全自动动态设计工作室”的提示词卡很火：人只选方向、签终审，剩下的分镜、动画、渲染、抽帧验收、交接都交给 Codex 和一个模型跑。它真正想说的不是“哪句提示词神”，而是**高手已经在搭 Harness**：固定约束、拆分任务、抽帧验收、失败交接、限制推理强度，把模型装进一套可复现、可验证、可回滚的系统里。

但聊到 harness，很容易滑向另一个简化版本：Pi 极简、DeepSeek Harness 万物皆插件、OMP 预置全量、Claude 闭源只能通过 ACP 调用——于是变成“只有 DSH 能改 Agent Loop，其他只能加工具”。

这个结论不对。

**开源 harness 基本都能改 loop，区别在改造入口和维护成本**：Pi 把 loop 做成了一个可单独引用的库；DSH 把 loop 做成了运行时插件；OMP 和 Zeta 先把上层建筑铺好，再给你可扩展的入口。把这四家放在同一条“谁能改、改哪层、代价在哪”的轴上，比简单按“开源/闭源”分阵营清楚得多。

## 一、Pi：loop 是库，不是黑盒

Pi 现在是 `earendil-works/pi`（原 `badlogic/pi-mono`），MIT，TypeScript monorepo。仓库里最关键的分层是：

- `packages/ai`：统一多 provider LLM API；
- `packages/agent`：独立的 `@earendil-works/pi-agent-core`，agent loop、工具执行、事件流都在这里；
- `packages/coding-agent`：CLI、会话、扩展系统、交互界面。

`packages/agent/src/agent-loop.ts` 直接导出了 `agentLoop`、`agentLoopContinue`、`runAgentLoop`、`runAgentLoopContinue`，返回 `EventStream<AgentEvent, AgentMessage[]>`。`packages/agent/src/types.ts` 的 `AgentLoopConfig` 还开放了这些配置：

- `convertToLlm`：把 `AgentMessage[]` 转成模型消息；
- `transformContext`：上下文裁剪、注入外部信息；
- `streamFn`：替换模型流实现；
- `beforeToolCall` / `afterToolCall`：工具调用前后拦截；
- `prepareRequest` / `prepareNextTurn` / `finishTurn`：请求前、下一个回合、回合结束时改写上下文、模型、思考等级或直接结束运行；
- steering / follow-up 队列：运行中插入消息、结束后排队。

`Agent` 类本身也接受 `convertToLlm`、`transformContext`、`streamFn` 等配置。`packages/coding-agent/docs/extensions.md` 里的扩展是运行在 Pi 进程内的 TypeScript 模块，可以订阅生命周期事件、拦截工具调用、注入上下文、自定义 compaction、注册工具/命令/provider/MCP。

所以 Pi 的 loop 有两种改法：**库级组装**——直接 import `agentLoop` / `Agent`，自己写替换循环；或者**源码级改造**——直接改 `agent-loop.ts`，或者 fork 仓库。它没有“在插件里一键替换整个 loop”的官方扩展事件，但这不等于“改不了 loop”。

Pi 的极简是**默认面小**：没有内置 subagent、没有内置 plan mode、没有一堆开箱即用的上层功能。它把选择权留给用户，也把“重新搭基础设施”的成本留给用户。

## 二、DSH：插件不是外挂，是运行时本身

DeepSeek Harness（DSH）走的是另一头。它建在 Cordis 上，把“万物皆插件”推到极致：模型适配器、工具注册表、文件系统、会话存储、子智能体提供者、系统提示词、调度、沙箱，连 **Agent Loop 本身**都是插件。

准确地说，它不是在二进制里硬改，而是**不改 DSH 自身的发行包，只加 TypeScript 插件、改 profile，就能在运行时替换 loop 或换上一套不同的运行时组合**。一个 profile 是一摞有序插件包，换模型供应商、加工具、装技能、替换运行时部件，本质上都是改 profile。

Cordis 还给了一个更硬的性质：**可撤销效果**。组件被移除时，它的副作用可以被运行时撤销——不只是“提供回调，请扩展自己清理”，而是运行时手里有一张逆操作的账本。DSH 里那个 `dsh-tool-cordis` 还能让 Agent 检查当前环境，在沙箱里临时定义工具或服务并挂到当前进程；官方把边界写死了：只在进程内有效，重启即消失，不写进项目配置。这叫运行时自我改装，不叫自进化。

这也是 DSH 最值钱、也最容易被高估的地方：**它把“换内核”从 fork 级操作变成了插件级操作**。但插件化一旦走到 loop 这一层，新的麻烦也随之出现——安装和可撤销只是第一层，真正的问题是**多个插件能不能同时活着**。

## 三、OMP 与 Zeta：先把上层建筑给你，再给你一块能改的砖

Pi 的延长线上是 OMP 和 Zeta：Pi → OMP → Zeta。

OMP 的路线是“预置全量，按需打开”：`packages/agent/src/agent-loop.ts` 和 `packages/agent/src/agent.ts` 都在开放仓库里，`@oh-my-pi/pi-agent` 的 `Agent` 支持自定义 `streamFn`、`convertToLlm`、`transformContext`、`queueMode`、`getToolContext`，`AgentLoopConfig` 里还有大量宿主钩子；同时它自带 LSP、DAP、子代理、跨会话记忆和一大排内置工具，Zeta 沿用并维护 OMP 的工具装载约定：工具声明 `loadMode=essential` 或 `discoverable`，再按需装载，把“工具面太大”压回上下文。

这两家的产品假设很直白：**很多基础设施是大家都要的**。与其让每个用户重新花 token 造一遍 LSP、调试器、权限、上下文管理、工具编排，不如上游先做好，你再在现成基座上改。代价是学习成本、功能面和 SDK 都比较大；优点是冷启动快，不用先写一套“自己的 harness 基础设施”才能开始干活。

OMP 和 Zeta 在插件交付上还有一点差别：

- **OMP** 在 release 里携带 example plugins，相当于给你一批“看别人怎么写的”范本；
- **Zeta** 随 `@linxiraos/zeta` npm 包和 Terminal 二进制内置一个 `example-panel@builtin` 示例插件：首次插件命令时物化，默认 `installed` 但 `enabled: false`；用 `zetacode plugin enable example-panel` 启用后才有可编辑入口。会话内另有 `plugin_manager` 的 `scaffold` / `validate` / `load_dev` 流程，用来创建和热加载 dev 插件。

这不是“再做一个插件市场”，而是把 **Agent 自改装的最小脚手架** 装进了发行物：不用从零找目录、查 API、搭构建，先有一个默认禁用的参考插件，启用后让 Agent 读文档、改代码、试效果。

OMP/Zeta 也都有安全模式。按我们这边的口径，Pi 和 OMP 的安全模式主要是**不加载扩展/插件**，内建核心仍然可用；Zeta 的 `--safe-mode` 更硬：启动 core-only session，默认只给 `read` / `write` / `edit` / `bash` 四个 Pi 风格核心工具，`--tools` 可替换为其它 built-in（未给 `--tools` 时也不会自动放开）；不加载 plugins / extensions / hooks / MCP / LSP / custom tools / commands / memory / auto-learn / Auto-QA / IRC，并跳过 skills / rules / context files。这个区别看起来小，实际上是在承认开放运行时必须设计退路——自改装越强，越需要一个能回到干净状态的入口。

## 四、工具不是越少越好，也不是越多越好

前面讲 OMP/Zeta 的“上层建筑”，很容易变成工具越多越好；而极简 harness 的讨论又容易滑向另一头：只给一个 bash 就够。12-12 那篇《矛盾、八股与许愿：2026 年的 AI 工程现场》里已经拆过 Freehand、mini-swe-agent 和 Pi 的极简基线：它们是对复杂脚手架的压力测试，不是“所有 Agent 都应退化成 Bash”的工程教条。关键不是工具数量，而是**约束是否和模型能力、任务场景匹配**。

更准确地说，工具至少有两层：**放在那里的工具**和**强制使用的策略**。OMP 和 Zeta 有一个模式：要求强制使用内置工具（grep、read、ls 等）。工具本身只是放在那里，用不用由模型决定；但开关打开后，harness 会拦截对应的 bash 调用，把操作导向内置工具。这个区别很关键——不是“工具越多模型越强”，而是 harness 可以在模型自由选择和工程约束之间切换。

但这也不意味着“内置工具”和“bash”是两套对立世界。**很多内置工具其实是把 bash 里的常用操作封装了一层**：read、ls、grep 背后做的仍然是读文件、列目录、搜索，只是把参数和输出结构固定下来，只返回必要片段，自动截断、校验、分页、保留可回滚的差异。相比让模型自己拼 `grep -rn ... | head`，封装工具通常更省上下文，也更容易统计 token、做权限控制和统一错误处理。

代价是模型不一定熟悉它。bash 命令在预训练语料里出现得极多，自定义工具的名字、参数和返回格式却不在“常识”里；描述写得不好、命名不直观，模型就会绕回 bash，或者按自己的想象调用。于是同样需要三样东西：清楚的文档与示例、合理稳定的工具描述，以及必要时强制走内置工具的开关。**工具不是免费的“能力加成”，它同时是一份接口学习成本和 token 账单。**

有人喜欢丰富的工具面，比如 Claude Code 那种“全家桶”；也有人喜欢极简，觉得 bash 能解决一切。模型偏好不是纯理论：Claude 官方也在讨论逐步精简 agent harness；开源模型的训练、评测和训练数据生成，也会受 Codex 这类开源 harness 的工具形态影响。如果训练和评测都按薄框架来，模型自然更熟悉少量工具；反过来，一个习惯丰富工具的模型，突然只给 bash，表现未必好。**保留 Agent 选择工具的权利，比把工具数量写死更重要**。

但“只给 bash”作为研究基线可以，作为真实世界唯一接口不行：

1. **世界不都能被 bash 操作**。浏览器、GUI、编辑器、LSP/DAP、MCP 服务、专有 API、需要结构化参数和状态管理的工具，不是“在 shell 里手搓”就能稳定替代的；模型总会遇到没见过的环境，bash 是万能胶，不是万能接口。
2. **跨平台体验会崩**。Windows 上最常见的戏码就是“AI 大战 PowerShell”：老 PowerShell 5 的编码、引用、转义和执行策略坑很多；PowerShell 7 好不少，但不是所有机器都默认有它。只靠 shell，Agent 在真实环境里会花大量回合处理平台差异，而不是解决问题。
3. **真实任务需要额外交互形式**。视觉反馈、浏览器点击、IDE 里的诊断、受控的文件编辑、权限审批、长任务状态，这些都需要工具接口承载。工具不只是“给模型更多能力”，也是给 harness 更多可检查、可拦截、可回滚的边界。

所以结论不是“精简好”或“丰富好”，而是：**工具面要能随场景伸缩，策略要能随时收紧**。SWE-bench、Terminal-Bench 上 Bash-only 的好成绩说明模型在干净基线里很强；真实产品里的工具集说明世界比基准复杂。harness 的工作是把两者接起来：默认给模型选择权，必要时强制走内置工具，到了 Windows 或非终端环境再换一套接口。

## 五、插件税：DSH 真正的难题不是安装，是共存

DSH 的麻烦，不是“插件不好装”，而是**插件生态的维护成本和语义冲突**。

第一，**插件作者太多，无法保证每个第三方作者都稳定更新**。插件能碰到 loop、存储、调度这种核心层，意味着上游改一个事件顺序、一个 context 字段、一个生命周期钩子，插件可能不是启动即报错，而是行为悄悄变错。个人作者没有义务长期跟进；插件越多，长尾失修越难兜底。

第二，**上游 API 变更和“官方收编”会形成双重压力**。上游通常不会频繁破坏接口，但少量接口调整足以让深度插件失效；而把高频社区插件收编成官方插件，短期能稳定体验，长期却可能出现“官方化悬崖”：被收编的作者失去控制权和差异化，没收编的插件只能追 API，官方版和社区版并存又带来重复与冲突，最后社区形成“等官方收编”的预期。

第三，也是更根本的：**可撤销不等于可组合**。Cordis 的逆操作账本能保证卸载时把副作用退回去，但两个插件同时装着的时候，它们对回合、状态、事件的语义假设可能一开始就不一致：

- 插件 A 换了 plan-act-reflect 的 loop，插件 B 按标准 tool-call loop 挂 `before_model_call`，B 的钩子可能不触发或触发错位；
- 插件 A 用摘要压缩上下文，插件 B 把记忆塞进自定义消息类型，A 压缩完把 B 的状态丢了；
- 插件 A 在工具执行前做权限审批，插件 B 直接换了 tool executor，审批被绕过；
- 两个插件都注册 loop step 或 `turn_end`，顺序、优先级、失败隔离没有统一契约。

这些问题不是某个插件的 bug，而是**缺少分层和契约**。Agent Loop 不是工具，它是内核/调度器：能力插件可以有 N 个，策略插件应该通过声明式 hook 有序串联，而运行时插件（loop、调度、存储）最好在同一个 session 里单实例，或者只通过显式 middleware 协议组合。否则“万物皆插件”很容易变成“万物皆可装，装完不一定能跑”。

## 六、ACP：接得进来，不等于改得动

开源不是二值判断，闭源也不是“完全不能碰”。

Codex 开源的是 **CLI/harness**（Apache-2.0，Rust），不是模型和云端 Codex 服务；OpenCode 是开源全家桶；Grok Build 仓库开放，但主要作透明展示、不接受外部提交；Claude Code 闭源；Google 的 Antigravity 是闭源平台，老的 Gemini CLI 虽是开源但已退休/被吸收。把范围限定在头部 CLI coding harness 里，“只有谷歌和 Claude 不开源”勉强大致成立；放到整个市场就不对了，Cursor、Windsurf、Devin 这类商业产品也闭源。

闭源 harness 的接入靠的是 **ACP（Agent Client Protocol）**，不是 MCP。MCP 是 Agent 和工具/数据之间的协议；ACP 是客户端/编辑器与 Agent 之间的协议。ACP 可以让 Claude Code、Antigravity 这类黑盒被统一调用、嵌进编辑器、换前端、切换它暴露的 session modes；但它给的是**控制面**，不是源码级改造。`mode` 是协议允许客户端切换的工作/权限模式，不是让你改 loop。

所以 ACP 解决的是“接得上”，开源和库级改造解决的是“改得动”，这两件事不能混着说。顺便说，开源也不等于改造成本低：Codex 是 Rust、几十个 crate，想动循环的代价和 Pi/OMP/OpenCode 这种 TypeScript 系完全不是一个量级。

## 七、四种改造入口，两种税

把这四家放在一起看，差别其实很清楚：

| 项目 | 起点 | 改 loop 的入口 | 主要代价 |
| --- | --- | --- | --- |
| Pi | 极简内核 + 独立 agent 库 | `agent-loop.ts`、`@earendil-works/pi-agent-core`、Agent 配置与 hooks | 基础设施要自己补；源码/fork 维护 |
| DSH | Cordis 插件运行时 | 插件 + profile，运行时可换 loop | 插件作者失修、API 漂移、插件间语义冲突、官方收编 |
| OMP | 预置全量的上层建筑 | 扩展/示例插件、`Agent` 配置与 hooks、源码 | 学习成本、功能面和上下文开销 |
| Zeta | OMP 上继续做发行版 | 内置 example-panel（默认禁用）+ plugin_manager 脚手架 + 文档 + 安全模式 | OMP 19.3.0 基线冻结后的手动补丁甄别/语义漂移、自改装审查与回滚纪律 |

**Pi 和 DSH 都在解决同一个问题：每个人的工况不一样，要求自己用自己的 AI，自己改造出来。** 只是 Pi 给的是可组装的库和源码，DSH 给的是运行时插件系统。

**OMP 和 Zeta 的假设相反：先把大家都会用到的上层建筑给你。** 你不用再额外花 token 造一遍底层设施，代价是 SDK 更宽、特色更多、学习成本更高。

而 Zeta 又往前走了一步：它不只给上层建筑，还递给你一块默认禁用的示例砖和一本说明书——启用 example-panel 后，让 Agent 直接照着文档改自己的插件。理论上，这种插件自组装和自改造可以更激进，因为更多基础设施可以复用；但实践上它必须配三样东西：**稳定的接口契约、安全模式兜底、版本控制和测试**。否则 Agent 改坏的不是一个插件，而是它自己的工作台。

所以最后真正的分野不是“谁开源”，而是：**Pi/OMP/Zeta 付的是 fork 税，DSH 付的是插件税；安全模式是兜底措施，不是兼容性契约。** 别问哪家最开放，先问你想改哪一层，以及愿意为哪种兼容成本买单。
