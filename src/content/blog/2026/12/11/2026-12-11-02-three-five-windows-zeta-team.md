---
title: 3–5 个窗口之后：从 DeepSeek Super-agent 到 ZETA Team
description: DeepSeek 说一个人只能同时跟进 3–5 个活跃 Session；Super-agent 用 Router/Ticket/Executor 收回注意力。Grok Bot、ChatGPT dots、Claude Duet 给 personal agent 配云电脑；ZETA Team 走另一条：一代理一仓库、主代理总理、用户只碰 3–5 个群聊，不把三省六部制搬给 agent。
publishDate: 2026-12-11
authorship: ai-written
tags: [Agent, 技术拆解, 编程工具, 技术选型]
draft: false
---

> 说明：本文对照的是 DeepSeek 官方文章《Exploring Super-agent Design: Towards a More Autonomous Agent System》与公开原型仓库，不是产品文档。ZETA 侧以 `linxira-zeta` 的 `docs/agent-modes.md`、`docs/team-hub.md`、`docs/vibe-mode.md`、`docs/agent-hub.md` 为准；Team 模式目前是 **OFFICIAL/PARTIAL**，不是完成品。

## 〇、3–5 个窗口不是拍脑袋

DeepSeek 官方文章里有一句很关键的话：

> 据我们观察，一个人通常只能同时跟进 3 到 5 个活跃 Session。

这句话把问题从“模型能干什么”换成了“人能同时看住几个”。单任务的上限取决于模型能力，多任务的上限取决于人的注意力。超过 3–5 个活跃会话，人就开始靠记忆和切换维持状态：哪个在等决定、哪个已经完成、哪个还在改同一个文件，很快就乱了。

所以问题不是“再开一个窗口”，而是“怎么让 N 个会话只占一个注意力入口”。

## 一、DeepSeek 的答案：Router、Ticket、Executor

DeepSeek 的 Super-agent 原型是给一个 GitHub 仓库用的主动式 coding agent：听 GitHub（可选飞书），有人请求就开一个 work item，在自己的 session 和目录里干活，最后回到原来的对话里给结果；Web 面板只显示需要人处理的东西。

它的三条原则都围绕注意力：

1. **Take as little human attention as possible, and give as much value as possible.** 每条消息、通知、问题、设置、面板元素都要证明自己值得占用注意力，否则删掉。
2. **只在被请求或书面规则允许时行动。** 不主动刷存在感；主动候选先只记录“本来会做什么”，团队确认后再放行。
3. **只在人必须行动或结果可用时说话。** 确认一次，工作时安静，结果/决策/失败时再出现；一次只问一个具体问题。

原型的面板只回答三个问题：

1. 现在有我必须处理的事吗？
2. 系统健康吗、在做正确的事吗？
3. 某一件工作的历史是什么：Trigger → Eval → Ticket？

这三问就是 3–5 约束的产品化：不是给人更多 tab，而是把 N 个 session 压成一个“需要我”的列表。原型仓库自己也写明了：这是研究原型，不是 DeepSeek 官方产品；部分设计只是方向，未在原型里实现。

### 行业里的四种形态：personal agent、team、bot、local

DeepSeek 不是唯一在解这个题。最近几个相邻产品分别走了不同的路：

- **always-on personal agent：Grok Bot、ChatGPT dots、Claude Duet、Meta Muse。** 共同点是给每个人/每个 agent 配一台独立机器：Grok Bot 是每用户一台 Firecracker microVM，ChatGPT dots 是每个 dot 一个 sandbox，Claude Duet 有自己的 cloud computer，Meta Muse 是 Secure VM。入口是 X / Slack / Teams / 手机 / 桌面；机器在云上，外部接口在聊天里。Google 的对应产品是 Gemini Spark（2026-10 改名 Task），跑在 Google Cloud 的专用 VM 上，接 Gmail / Calendar / Drive 和远程浏览器。
- **OpenCode Console：team 控制面。** 把团队成员、provider、预算、Tools 规则、SSO 放在一个控制台里；Claude Code、Codex、Pi、DeepSeek Harness、Hermes 都能接进来。它管的是“团队用什么模型、花多少钱、能调什么工具”，不是 bot 运行时。
- **Orca Bots：bot 运行时。** Bot 跑在 Agent IDE 里，用你自己的 Claude Code/Codex、自己的机器、自己的工具；可以从 Slack、Linear、GitHub、Gmail、Calendar、手机接活，需要你时“一个 tab 就能接手”。运行位置可以是本地、SSH 主机、Remote Orca Server，或者按 workspace 起的 Cloud VM。
- **Hex：local-first 个人工具。** 本地听写/会议转录，音频不出机器；通过 MCP 把转录只读地交给 agent。Hex 首页的演示动画里，OpenCode 从 0 个子代理开到 1 个，处理一个 Linux listener 卡住的 issue，修完、跑 CI、发版，旁边的通知一条条出现；到后面不再演具体操作，只剩通知堆上来——一天的工作被压进一个窗口，也被压成一列待办。

顺带一提：Grok Bot 已经和 Cursor 并到同一条产品线——Cursor 被 SpaceX 收购后改名 Grok Build，Grok Bot 和 Grok Build 现在放在同一个订阅里。好产品被合并确实可惜，但行业方向也因此更清楚了。

四种形态的共同点：**personal agent 先有一台独立机器，再接外部接口。** 区别只在机器在哪（云 microVM / 你自己的工作站）、接口是什么（Slack/X/Teams / IM/插件/MCP）、以及谁管团队（team 控制面）。

## 二、ZETA 的答案：Team 模式

ZETA 的 Team 模式走的是另一条路：不是给一个仓库配一个常驻机器人，而是把**一个项目主会话**变成 Team 的协调点。

ZETA Team 的部署假设很具体：**一个 personal agent 配一台独立机器（工作站/常开主机），通过 IM、插件等外接接口接活。** 和 Grok Bot / ChatGPT dots / Claude Duet 的云电脑不同，ZETA 的“独立机器”是你自己的工作站/常开主机；接口是插件和 IM，不是把 agent 托管在厂商的云里。它不是多租户云，不假设一台机器上跑很多人的 agent，也不假设所有入口都是 GitHub。机器是 agent 的工作台，接口是它和外部世界的边界。

`/team` 在项目主会话上开启 Team 模式；`/team hub` 打开 Team Hub，显示当前活跃的 Team 房间和 main/worker 名册。每个 worker 卡片带模块角色、generation、生命周期、模型档位、当前状态和活动；选中房间能看到持久化的有序历史。Team Hub 不做 subagent 控制，按 `a` 会切到 Agent Hub；Agent Hub 才是看/steer 子代理的地方。

Team 模式的核心不是“多开几个 agent”，而是三种约束：

- **一个主会话**：main 是协调者，负责拆任务、收结果、向人汇报；worker 不直接抢人的注意力。
- **Team/mains 房间**：main 和直接子代理共享一个有界房间；房间有持久历史，但默认只投递给 main，不按文本 `@worker`/`@all` 扇出。
- **显式投递**：IM 绑定可以选 `main`、`agent` 或 `room`；选 `room` 时由 main 协调，只有显式房间策略才扩大投递范围。外部群聊不能靠一句 `@all` 把消息撒给所有 worker。

这三点和 DeepSeek 的“注意力最小化”是同一个方向：人只看 main 汇总后的状态，不追每个 worker 的屏。

### 不假定入口：插件层与外部系统

DeepSeek 原型的默认入口是一个 GitHub 仓库（可选飞书）——这适合开源仓库，但不是所有团队的需求。ZETA 不假定每个使用者都有 GitHub issue、都有开源贡献流程，也不假定所有团队都用同一种 IM。

插件层预留了外部接口，部署方可以按自己的实际来源接：Gitee、GitHub、企业微信/飞书/Telegram，或者[腾讯 ugit](https://ugit.qq.com/zh/index.html)、华为 GitCode 这类企业内部/生态平台。ZETA 的运行时基于 OMP（Pi 衍生系），改它的目的之一就是大量兼容“以插件为扩展层”的要求；这一点和 DeepSeek Harness 的“万物皆插件”是同一个方向。

但 ZETA 和 Pi 的处理不完全一样：OMP 是在 Pi Agent 的 fork 上继续改的，上游有些功能并不常用，也有缺陷。所以我们没有把“入口”写死成 GitHub，而是在 Vibe 模式之上补了 Team 的 IM 接口，让接入方式跟着使用者的平台走，而不是跟着上游的默认假设走。

### Team IM 的三种接法

Team 的 IM 接口不是只有一种“消息进来、主代理回出去”。按接入点数量和协作方式，至少有三种：

1. **接入房间**：外部消息进入 Team 房间，按房间策略可见；对应 agent 接任务，主代理负责对外回复。房间是共享上下文，不是广播列表；默认不按文本 `@worker`/`@all` 扇出，避免每个 worker 都来抢一次注意力。
2. **一级 worker 承接**：飞书里同时开了多个群聊、多个私聊，或者接入点很多时，派一个一级 worker 做 intake：它先把消息整理、归类、补齐上下文，再交给主代理做任务派发。这样主代理的上下文不会被 IM 噪声过早消耗。
3. **主代理直连**：接入点少、消息量不大时，主代理直接接 IM，不额外加一层 worker。层级越少，延迟越低；代价是主代理的上下文会被 IM 占用。

选择哪种接法，取决于“接入点数量 × 消息噪声 × 主代理上下文预算”，不是取决于框架默认值。

这条链路属于 Team 模式的一部分，而 Team 模式仍是 **OFFICIAL/PARTIAL**；这些接法是设计方向和已有接口，不是全部完成的产品承诺。

### 我们自己的工况：一代理一仓库

除了 `zetacode` / Zeta agent 本体，我们所有仓库组织已经在 Team 架构下跑：

- **一个代理负责一个仓库**；子代理也配一个仓库；主代理是“总理”，负责对用户和跨仓库协调。
- 用户可以直接找主代理，也可以在群聊里直接找对应 agent；主代理分配工作，或直接和对应 agent 对话。
- Linux 发行版经常有仓库联动：群聊里分配完，几个 agent 先对齐各自仓库要改什么；或者由主代理先把联动方案优化好，直接派给它们。
- 不是每个 agent 都必须绑仓库：Luna 是纯资料管理员，负责外部文档、沟通协商和文本整理，属于 staff role。

Team 房间这部分还在逐步推进。TSP 这里指 Terminal Surface Protocol：线格式遵循 Zeta 维护的开源 TSP v1 SDK/线协议；我们维护自己的 [TSP-sdk](https://github.com/Linxira-OS/TSP-sdk) 仓库（Rust / Python / Go / TypeScript 四套，repo-only，按 Git 仓库消费，不发 npm/crates.io/PyPI/Go proxy），产品 host 是 Zeta Terminal，不追求闭源 Tern host parity（见 ADR-0116）；Tern 只是闭源协议参考。Team 房间的交互/渲染这条工作线仍在推进，加上 Team 的内部治理和状态核对缺口尚未补齐，所以现在仍是 PARTIAL。它不是“再做一个 Web 页面”，而是把房间状态接到我们自己的 presentation 层。

模型档位不是按名字分，而是按角色分。我们自己的一个典型配法是：

| 角色 | DeepSeek | Claude | GPT 系 |
| --- | --- | --- | --- |
| 主代理 / 总理 | DeepSeek V4-Pro | Claude Opus 5.5 | GPT-6.2 Sol |
| teacher / 监督 / 顾问 | — | Claude Fable 5.2 | GPT-6.2 Astra |
| 执行 worker | DeepSeek V4.1-Flash | Claude Sonnet / Haiku | GPT-5.6 Terra |
| 资料管理 | — | — | GPT-6 Luna（资料管理员） |

teacher 和 Luna 属于 staff role：teacher 不派活、不管仓库，只做 review / 教学 / 顾问；Luna 不写代码，管资料整理和外部沟通。表里的名字是厂商公开模型名/ID；不同渠道的实际路由可能不同，档位只表示我们这里的角色分配。

这里有一个和单 Agent 场景相反的地方：**Team 里主代理可以是贵模型，worker 才是便宜模型。** 主代理负责拆解、协调、对外和 review，调用次数少；worker 负责批量执行，调用次数多。贵模型不能既当总理又当苦力；如果主代理把执行也包了，成本会重新变成单 Agent 的账单。

单 Agent 场景里，“主力模型”是执行模型，应该便宜；Team 场景里，“主代理”是协调模型，可以贵。两个“主力”不是同一个东西。

### 概念对照

| DeepSeek Super-agent | ZETA Team | 现状 |
| --- | --- | --- |
| Router / Eval | main agent + Team 房间 + IM 绑定 | PARTIAL |
| Ticket / work item | worker 任务 + session tracking | PARTIAL |
| Executor | worker / subagent session | 可用，但 Team 编排仍不完整 |
| Panel（三问） | Team Hub + Agent Hub | Team Hub 为持久化 TUI split view，并为 ACP/IM 提供 headless plain-text projection；Work Studio Team 页已归档 |
| Attention 原则 | 显式投递、默认不扇出、worker 卡片 | PARTIAL |
| Source / Plugin | 插件层 + IM 三种接法（房间 / 一级 worker / main） | PARTIAL |
| Work unit | 一代理一仓库；跨仓库由主代理总理 | 内部工况已用，产品 PARTIAL |

ZETA 的差异在“工作台”形态：它是 terminal-first 的 ADE，session 是工作单位；Team 模式只是 session 之上的一层协调，不是另起一个引擎。它还有 Agent Hub（看子代理）、mesh（跨 workspace 的 main 之间通信）、IM 绑定（把外部请求接进 main/worker/room），这些是 DeepSeek 原型没有直接对应的部分。

但它也明确不是完成品：

- Team 模式状态是 **OFFICIAL/PARTIAL**；入口跟踪骨架、canonical summary/revision/hash 还不完整。
- Personal Harness 也是 **OFFICIAL/PARTIAL**；多个 personal main agents 的统一呈现和持久化 chat→agent binding 仍缺。
- Team Hub 是持久化 TUI split view，同时为 ACP/IM 提供读取同一 read model 的 headless plain-text projection；不是只有 TUI。Work Studio 的 Team 页面已随 ADR-0100 归档，不再是发布面。
- 主代理与一级 worker 的群聊界面，以及对应的 `@` 寻址/呈现仍在收口；不要把它当成已完全收口。
- 没有 DeepSeek 那种完整的主动 Router/Eval/Admission 管线；ZETA 的 Team 更偏“主会话协调 worker”，不是“常驻机器人盯一个仓库”。
- mesh 只支持单机；跨机器不在范围内。

## 三、3–5 个窗口怎么落到 ZETA

```mermaid
flowchart LR
  H[人：注意力预算 3–5] --> M[主会话 / Team 房间]
  M --> W1[worker 1]
  M --> W2[worker 2]
  M --> W3[worker 3]
  W1 --> M
  W2 --> M
  W3 --> M
```

在 ZETA 里，3–5 不是“开 3–5 个 zetacode”，而是：

- **一个主会话**是人的唯一窗口；main 负责把 worker 的状态压成可读的汇总。
- **3–5 个对用户可见的群聊/窗口** 是上限；worker 可以更多，但都由 main 汇总，不直接占用户的窗口；超过就先让 main 收束、关闭、合并。
- **Team 房间**是共享上下文，不是聊天群；默认只到 main，避免每个 worker 都来抢一次注意力。
- **升级只在被卡住时发生**：worker 需要决定、越权、失败，才升级到 main/人；日常进度不刷屏。
- **人看的是 main 的汇总和 diff**，不是每个 worker 的完整 transcript；需要时才用 Agent Hub 下钻。

这也解释了为什么“3–5”不是硬性产品限制，而是注意力预算。主会话如果压不住 5 个窗口对应的状态，就不该再开第 6 个；先把房间收干净。

### 3–5 个群聊，不是 3–5 层组织

ZETA 的假设再具体一点：**用户只接触 3–5 个群聊/窗口，所有对话都交给主代理；主代理是唯一对用户负责的人。** 3–5 是人的注意力预算，不是 agent 的组织层级，也不是“开 3–5 层 manager”。

接入点少时，主代理直接接 IM；接入点多、同时有多个群聊/私聊时，一级 worker 承接：它先把消息整理、归类、补上下文，再交给主代理；对用户的回复仍然由主代理统一发出，而且是精简后的版本。一级 worker 是主代理的直接子代理，不是“部门经理”，不管理其他 worker。

| 场景 | 用户接触 | 承接 | 对外回复 |
| --- | --- | --- | --- |
| 接入点少 | 3–5 个群聊/窗口 → 主代理 | 主代理 | 主代理 |
| 接入点多/复杂 | 多个群聊/私聊 → 一级 worker | 一级 worker 整理 → 主代理 | 主代理统一回复 |
| 反模式 | 用户 → 多层 agent 管理链 | 层层转述 | 信息损耗、延迟、责任模糊 |

这里要警惕一个反模式：**把三省六部制搬到 agent 上。** 人类官僚制的低效不是偶然——层层汇报、层层转述、责任分散；更意外的是，agent 自发组织架构时也很容易往这个方向走：规划者下面再挂协调者，协调者下面再挂执行者，最后每一层都在重新总结上一层的总结。每多一层，就多一次上下文损耗、一次延迟、一次“谁负责”的模糊。

所以 ZETA Team 的结构是扁的：

- 用户 → 主代理：唯一对人窗口；
- 主代理 → 一级 worker：直接派活/收结果；
- 一级 worker 不再向下设“管理层”；需要拆任务时，由主代理拆，或者 worker 直接执行。

3–5 个群聊可以并存，但不要变成 3–5 层组织。

## 四、现在还缺什么

把 DeepSeek 的文章和 ZETA 的现状放在一起，差距主要在五个地方：

1. **主动 Router/Eval**：DeepSeek 有 Trigger、Admission、Eval、Ticket 的完整链路；ZETA 的 Team 更偏主会话内协调，外部请求靠 IM 绑定，不是同一套主动准入。
2. **面板统一**：DeepSeek 的 Panel 用三问压住所有状态；ZETA 目前是 Team Hub（TUI split view + headless plain-text projection）+ Agent Hub（TUI），Work Studio 的 Team 页已归档，还没有一个“只看需要人”的统一面板。
3. **完成度**：Team 模式是 OFFICIAL/PARTIAL，Personal Harness 也是 OFFICIAL/PARTIAL；具体缺口见上（入口跟踪、canonical summary、chat→agent binding、群聊 `@` 寻址等仍未收口）。
4. **入口适配与 IM 承接**：插件层预留了接口，但 Gitee/GitHub/企业平台的具体适配器、一级 worker 的 intake 细节还要按部署收口；三种 IM 接法不是开箱即用的产品承诺。
5. **Team 房间与 TSP SDK**：Team 房间的交互/渲染工作线仍在推进；TSP 线格式遵循 Zeta 维护的开源 TSP v1 SDK/线协议（TSP = Terminal Surface Protocol），产品 host 是 Zeta Terminal，不追求闭源 Tern host parity；加上 Team 的内部治理/状态核对缺口仍需补齐，所以房间这部分不能按“已完成”写。

这些是产品完成度，不等于内部没有用法：我们自己的仓库组织已经按“一代理一仓库、主代理总理”在跑，但 Team 模式的产品化仍是 OFFICIAL/PARTIAL。

所以现在不能说 ZETA Team 是“DeepSeek Super-agent 的等价实现”。更准确的说法是：ZETA 在 session/ADE 这一层做了自己的 Team 协调，方向相同，完成度不同。

## 五、结论

DeepSeek 的 3–5 讲的是人的注意力上限；Super-agent 的答案是 Router + Ticket + Executor + 一个只显示“需要人”的面板。Grok Bot、ChatGPT dots、Claude Duet 把 personal agent 放到独立云电脑；OpenCode、Orca、Hex 分别做 team 控制面、bot 运行时和 local-first 工具；ZETA Team 选的是 personal agent + 自己的机器 + 外接接口。

ZETA 的答案是：一个主会话、一个 Team 房间、3–5 个对用户可见的群聊/窗口、显式投递、Agent Hub 下钻。它想解决的是同一个问题——**别让人用 5 个 tab 追 5 个 agent**。

在我们自己的工况里，这套结构已经落成：一代理一仓库，主代理用贵模型做总理，worker 用便宜模型执行，teacher 做监督，Luna 管资料；但产品化仍是 OFFICIAL/PARTIAL。

3–5 是用户的窗口预算，不是 agent 的层级预算；三省六部制不要搬进来。真正的验收标准不是“能开多少 agent”，而是：主会话能不能把 3–5 个群聊/窗口和若干 worker 的状态压成一个人能读的汇总；人能不能不开新 tab 就做出决定。做不到，Team 模式就只是更多窗口。

> 参考：
> - DeepSeek Harness《Exploring Super-agent Design: Towards a More Autonomous Agent System》：<https://x.com/DeepSeekHarness/article/2116857257245987236>
> - 原型仓库：<https://github.com/deepseek-ai/dsh-superagent-prototype>（研究原型，非官方产品）
> - Grok Bot：<https://x.ai/news/grok-bot-1-0>；ChatGPT dots：<https://chatgpt.com/features/dots/>；Claude Duet：<https://claude.com/product/claude-duet>；Meta Muse：<https://ai.meta.com/muse/>
> - Cursor → Grok Build（SpaceX 收购/改名）：<https://grok.com/news/cursor-is-now-grok-build>
> - Google Gemini Spark（2026-10 改名 Task）：<https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app>；背景：<https://everpod.ai/guides/what-is-gemini-spark>
> - OpenCode Console：<https://opencode.ai/console/teams>；Orca Bots：<https://orca.dev/bots>；Hex：<https://anoma.ly/hex/>
> - 模型名参考：OpenAI Models <https://developers.openai.com/api/docs/models>；Anthropic Models <https://platform.claude.com/docs/en/models/overview>；DeepSeek API Docs <https://api-docs.deepseek.com/>
> - 个人 agent 的隔离方式对比（Firecracker microVM / sandbox / Secure VM）：<https://www.digitalocean.com/resources/articles/grok-bot-vs-dots-vs-muse>
> - ZETA Team 文档：<https://github.com/Linxira-OS/linxira-zeta/blob/main/docs/agent-modes.md>、<https://github.com/Linxira-OS/linxira-zeta/blob/main/docs/team-hub.md>、<https://github.com/Linxira-OS/linxira-zeta/blob/main/docs/vibe-mode.md>、<https://github.com/Linxira-OS/linxira-zeta/blob/main/docs/agent-hub.md>
> - TSP SDK：<https://github.com/Linxira-OS/TSP-sdk>
