---
title: Model × Harness × Agent OS：AI 产品到底由什么组成
description: 模型负责想，Harness 负责把想法跑成任务，Agent OS 负责让一群 Agent 在权限、记忆和沙箱里持续运行。三个词不是同义词；薄应用死在第一层，真正的产品长在后两层。
publishDate: 2026-12-20
authorship: ai-written
tags: [大模型, 技术拆解, Agent, Linux, 技术选型]
draft: false
---

上一轮聊 Harness 的默认值时，我们拆的是“同一个模型，换一套运行环境，表现为什么差一个档次”。这次再往下钻一层：**Agent OS**。

先把最容易混的三个词分开：

- **Model**：推理引擎，负责想；
- **Harness**：任务执行层，负责把“想”变成工具调用、上下文、循环和验收；
- **Agent OS**：共享运行时，负责让很多 Agent 在身份、记忆、权限、沙箱和调度里持续运行。

三个词不是同义词，也不是同一家公司的产品名。把它们混在一起，文章就会写成“某公司发布了 Agent OS”，实际可能只是发了一个 Harness，或者一个控制台。

## 〇、Model 是发动机，Harness 是底盘

一个模型本身只会接收上下文、预测下一步。它没有记忆，没有文件权限，不能自己打开浏览器，也不知道任务什么时候算完成。

Harness 是包在模型外面的整套东西：

- 组装上下文；
- 暴露工具，限制参数；
- 控制多步循环、重试和停止；
- 保存任务状态和检查点；
- 管理身份、权限、预算和数据边界；
- 验证结果和副作用；
- 记录可以回放和审计的轨迹。

同一个模型，换一套 Harness，表现能差出很多。METR 那组实验已经说明：资深开发者用 AI 做熟悉任务，实际慢了 19%，自评却快 20%。差的不是模型，是工程判断和验收回路。

所以“模型强”不等于“产品强”。模型是发动机，Harness 是底盘、传动和刹车。

模型层本身也在变重：OpenAI 的第一颗自研推理芯片 Jalapeño 把模型、推理和芯片一起设计；DeepSeek 则把 V4.1 Flash 的训练负载压到 NVIDIA GPU 与昇腾 950DT 上联合训练，并把 DeepGEMM、DeepEP、FlashMLA 等组件适配到昇腾。模型厂商不再只是买卡，token 的成本曲线开始由“模型 + 芯片 + 云”一起决定。低价 token 会继续出现，但不是每个玩家都有资格打价格战。

硬件把算子固化，算法却不会停。Tensor Core、NPU 这类单元擅长矩阵乘法，模型结构一变就可能用不满；芯片的生命周期比模型的迭代周期长得多。硬件决定下限，算法决定上限，Harness 决定这两者能不能接起来。

最极端的 Model 层是 Taalas HC1：把 Llama 3.1 8B 硬连线进硅，厂商称约 17,000 tokens/s。它把“模型即芯片”推到极限，也把模型版本锁定推到极限：换一个模型就要重新流片。这不是通用云，而是模型厂商的专用推理设备；它适合验证垂直整合的上限，不适合当成所有负载的基础设施。

## 一、Agent OS 不是一个内核，也不是一个 Agent

Agent OS 这个词现在很松。有人拿它指一个 CLI 工作台，有人拿它指一个企业控制台，也有人拿它指真正重写内核的项目。

更窄、更有用的定义是：

> Agent OS 是 Agent 任务共享的系统层：它管理任务、环境、能力、授权和证据，但不拥有任务语义。

它通常要提供：

- 身份：这个 Agent 是谁，代表谁；
- 会话与任务状态：任务跨进程、跨机器、跨天之后还在；
- 沙箱与工作区：Agent 能读写什么，出错怎么回滚；
- 工具与 MCP 端点：能力发现和授权是两件事；
- 技能与版本：同一个能力升级后还能不能复现；
- 预算与租约：一个任务能花多少 token、多少钱、多久；
- 证据：计划、执行、结果和副作用分别留下了什么。

这套东西不等于 Linux 内核。它可以在应用层、在容器运行时、在宿主服务里，也可以部分下沉到内核。**“Agent OS”说的是责任归属，不是必须写一个内核。**

再往上还有一层企业控制面：注册表、身份、网关、审计、FinOps、Agent 生命周期。微软 Agent 365、Google 的 Agent Identity/Registry/Gateway 都在抢这个位置。Agent OS 管“Agent 怎么运行”，控制面管“哪些 Agent 允许存在”。

## 二、为什么薄应用先死

薄应用的问题不是“没有用”，而是它只拥有三层里最薄的一层。

一个 AI PPT 工具、写作工具、邮件工具，通常只有：

- 一个模型 API；
- 一层很薄的 Harness；
- 一个 UI。

它没有模型，没有真正的组织数据，没有身份、权限、审计和验收。模型升级一次，或者平台把功能内置，它的价值就被抹平。

Notion Mail 在 2026 年 9 月关停，把邮件交给 Notion 的 Agent；百度文心智能体平台在 2026 年 12 月 31 日停运，能力并进百度一镜。两者不是“软件没人用了”，而是**独立 UI 和中间层不再是最佳承载位置**。

但“软件在消散”不能写成“软件没了”。ERP、电子病历、工业控制、财务系统还在，它们是系统记录，有数据、权限和合规。变化的是入口：从人点菜单，变成 Agent 调能力。

## 三、macOS 为什么是目前最好的桌面 Agent OS

这句话要加限定：**macOS 是最好的个人/桌面 Agent 宿主之一，不是最好的服务器 OS，也不是通用 Agent OS 标准。**

它强在几件很具体的事：

- **Unix + 桌面应用**：既有 POSIX 工具链，又有完整的 GUI 和系统级应用；
- **launchd / XPC**：进程、服务、权限边界是系统原生的，不需要每个 Agent 自己造一套守护进程协议；
- **Sandbox / TCC / entitlements**：文件、摄像头、麦克风、辅助功能都有系统级授权；
- **Accessibility / AppleScript / Shortcuts**：Agent 可以操作现有应用，而不是只能操作浏览器；
- **Apple Silicon 统一内存**：本地模型、视觉、语音和工具进程共享内存，少一次拷贝；
- **Apple Container 1.0 / Sandboxy**：每会话一个轻量 VM，带资源限制、只读挂载和主机侧网络白名单，给 Agent 一个可以失败的环境。

这些能力拼起来，macOS 更像一个“已经带了半个 Agent OS 的桌面”：有会话、有权限、有应用生态、有沙箱、有本地推理硬件。缺的是企业级的注册、审计、跨机调度和成本治理。

局限也要说清楚：macOS 闭源；Apple Container 1.0 要求 macOS 26 和 Apple Silicon；它不适合当通用服务器；XNU 也不是为 Agent 重写的内核。它赢在**产品宿主**，不是赢在“内核更适合 Agent”。

### 为什么不是“万物皆 CLI”

早期有个很自然的假设：Agent 控制 CLI 最稳，因为文本输入输出、可脚本化、可复现。问题在于，**CLI 需要软件厂商主动提供**。

开发者工具可以，数据库可以，云控制台可以；但大量桌面软件、行业软件、旧系统和只有 GUI 的工具不会为 Agent 补一套 CLI。Agent 不能因为“没有 CLI”就不工作，只能走图形界面。

macOS 的优势在这里变得很具体：

- AppKit 的控件和视图默认带 accessibility tree；标准控件通常不需要额外工作就能被辅助技术读取；
- 系统提供 AXUIElement 这套无障碍 API，Agent 可以按角色、标题、值去定位并操作控件；
- VoiceOver、辅助功能和上架应用的可用性要求，让主流 Mac 软件更可能把结构暴露出来；
- OpenAI 在 2026 年 12 月发布的 Skydive 先在 macOS 上让 ChatGPT 直接看桌面、点击和输入，说明“桌面控制”已经不只是浏览器里的事；
- Codex 的 Computer Use 也把 macOS 作为主要桌面场景。

这不是说 macOS 强制所有上架软件完整无障碍。更准确的说法是：**AppKit 默认把可访问性做进了控件，主流软件也有较强的兼容压力**，所以 Agent 更容易拿到一棵可读的界面树。

Windows 不是“什么都没有”。它有 UI Automation，数据模型甚至比 macOS 更结构化；问题在应用覆盖、跨框架一致性和刷新语义。Linux 的 AT-SPI2 则更碎：每个属性的读取要单独走 D-Bus，整棵树读下来可能慢到无法支撑单步操作。

但这套东西也不是魔法：

- macOS 的 accessibility role/action 是字符串约定，不是强类型；
- 元素会随着界面重渲染被替换；
- 自定义控件、Electron 应用和游戏常常只暴露很少结构；
- 权限要经过 TCC，Agent 不能无授权读全桌面。

所以 CLI 和 GUI 不是二选一。**CLI 是快路径，accessibility/GUI 是长尾路径。**  
一个 Agent OS 如果只支持 CLI，就会漏掉大量没有 CLI 的软件；如果只靠截图视觉，又慢、贵、脆。macOS 的价值在于：它同时给了 Unix 工具链、可访问性树、桌面应用生态和系统级权限，让 Agent 可以在两条路径之间切换。



## 四、为什么有人开始重写内核

因为把 Agent 当普通进程跑，成本结构不对。

AgentsOS 那篇论文给了一个很硬的动机：在 Linux 上，一个等待中的 Codex 或 Claude Code 进程仍占 114–174 MB RSS；128 个等待中的 CLI 能吃掉 14.5–19.6 GB 总 RSS。Agent 大部分时间在等事件，却按“常驻进程”付费。

更麻烦的是运行时生成代码。传统 OS 假设程序是提前写好的，Agent 却会在任务中途生成脚本、工具、甚至底层代码；每一步都起新进程、重建沙箱、重新加载状态，成本会不断叠加。

AgentsOS 的做法是把 Harness 下沉成 OS：Agent 是长期身份，Activity 是临时执行实例；事件订阅直接进内核，空闲 Agent 不占执行栈；程序流可以边运行边插入新片段；环境按任务动态绑定内存和接口，缺资源时原地暂停，不用重启。论文报告 10,000 个 Agent 在 643 MB 内运行，CPU 比 Linux asyncio VM 低 9.5–10.6 倍。这是研究原型，不是生产发行版，但方向清楚：**当 Agent 数量从几个变成几千个，进程模型会变成税。**

把“有些公司在重写内核”拆开看，会发现三种很不一样的东西：

| 项目 | 实际在做什么 | 状态 |
| --- | --- | --- |
| **Cosmic Dawn** | Agent-native kernel：文件、内存、权限和 Agent 协作从内核层重做，明确不基于 Windows/Linux | 2026 年 11 月种子轮，约 3 亿美元投后；官方称内核计划 2026 年底完成，尚无公开代码和基准 |
| **Medusa** | 独立 Rust x86-64 内核，不是修改 Linux；能在 QEMU 跑 Arch 用户空间/KDE | 研究原型；AI Plane、IGLOO 治理、DAK 还是提案，未实现 |
| **AgentsOS** | 裸机 Rust 内核，把 agent、activity、程序流和环境做成内核对象 | arXiv 预印本；性能是作者基准，未独立复现 |
| **AaOS** | 在 Linux 上加一个确定性 root daemon，把 LLM Agent 当不可信 ring-3 程序 | 基于未修改的 Linux，不是替换内核；论文报告 10 次攻击均未成功 |
| **Oxide OS** | Rust 微内核，capability、IPC、监督树是内核原语 | 早期项目，5,384 行，明确面向 Agent swarm |
| **MeghaOS Kernel** | 从零写 Rust 内核，计划替换 Full OS 里的 Linux | Full OS 目前仍跑 Linux；内核 beta 未发布，源码不开放 |

这些项目说明“重写内核”不是纯科幻。但它们不是行业主线。

反方向的证据更多：

- 阿里云 Agentic OS（ANOLISA）是 **阿里云 Linux 4 上的发行版**，加 `cosh`、AgentSecCore、AgentSight、Tokenless、AgentMemory、`ws-ckpt` 和 SkillFS；它没有换 Linux 内核；
- 阶跃星辰 Step AOS 是运行在 Android/Linux/RTOS 之上的 Agent 运行时，也没把内核重写；
- 微软 Execution Containers（MXC）是跨 Windows/macOS/Linux 的 containment 层，不是内核；
- AIOS 这类研究系统把调度、上下文、记忆抽到宿主 OS 之上，内核仍在下面。

所以更准确的判断是：

> **Linux 没有被集体放弃；被重新设计的是 Agent 运行层。**
>
> 少数项目在赌专用内核，更多公司在 Linux/Android/Windows/macOS 上重做 Harness、沙箱和控制面。

macOS 的位置也在这里：它不是“最好的服务器 OS”，但它是目前最好的**个人/桌面 Agent 宿主**之一。Apple Container 1.0 提供每容器一个轻量 VM、次秒级启动、宿主机强制的只读挂载、内部网络和 vminitd 附着；Sandboxy 则示范了每会话 VM + 宿主机侧网络白名单。它们让 Agent 在一个有 GUI、有权限、有应用生态的桌面上运行，而不是把桌面当成服务器。

但 macOS 也有硬边界：闭源、Apple Container 1.0 要求 macOS 26 与 Apple Silicon、不适合通用服务器、XNU 不是为 Agent 重写的内核。它赢在产品宿主，不赢在内核。

## 五、三层怎么组成产品

| 层 | 谁付钱 | 护城河 | 典型形态 |
| --- | --- | --- | --- |
| Model | 按 token / 算力 | 模型能力、成本、供给 | OpenAI、Anthropic、Google、文心 |
| Harness | 按席位 / 任务 | 工具、上下文、验收、工作流 | Claude Code、Codex、Cursor、Zeta |
| Agent OS | 按平台 / 组织 | 身份、记忆、权限、沙箱、调度 | Alibaba ANOLISA、企业 Agent 平台 |
| Control Plane | 按治理 / 合规 | 注册、审计、网关、FinOps | Microsoft Agent 365、Google Agent Identity/Registry |

一个产品不必自己拥有全部三层。但它至少要清楚自己占哪一层：

- 只有模型：卖 API，价格战；
- 只有 Harness：做工作台，容易被模型内置；
- 只有 Agent OS：做平台，需要生态和身份；
- 只有 UI：做薄应用，最先被吃掉；
- 拥有模型 + Harness + 分发：最像 OpenAI；
- 拥有 Harness + OS + 企业分发：最像 Microsoft；
- 拥有云 + 组织交付：最像百度，但控制面还是缺口。

百度那篇已经拆过：它想卖“智能组织”，实际收钱的是 AI 云和模型调用，AI 应用收入三个季度停在 25–26 亿元。它占住了运行时和集市，还没占住身份、注册、网关这层控制面。

## 六、结论

模型是 CPU，Harness 是运行时，Agent OS 是操作系统，Control Plane 是企业 IT 的管理台。

四层里，模型在商品化，UI 在消失，真正变贵的是中间两层：

> **谁能保存任务状态、约束 Agent 权限、验证执行结果，谁就拿到下一层的默认值。**

macOS 赢在它已经把桌面、权限、沙箱和本地推理拼成了一个可用的宿主；Linux 赢在服务器、驱动和云生态；专用内核赢在一个很窄但很硬的需求：Agent 数量足够多时，进程模型本身就是瓶颈。

三个东西组成一个产品，但产品能不能活，不取决于你给这三层起了什么名字，而取决于你有没有真的拥有其中一层的控制权。

上一篇：[百度把 AI 卖成组织改造：Builder、Seller 与消失的中间层](/2026/12/20/2026-12-20-01-baidu-smart-organization-disappearing-middle-layer/)。

## 数据口径

Harness 的定义与“Model × Harness × Task”框架见 [Daniel Huang 的 Harness Theory](https://danielcanfly.com/en/blog/harness-theory-part-1/)；Model/Harness/Agent 三层见 [Ground Truth](https://blog.distributedlogic.com/2026/11/23/what-is-an-llm-a-harness-and-an-agent-the-three-layers-behind-every-ai-product/)；Harness/Agent OS/Control Plane 的分层见 [Next Moca](https://www.nextmoca.com/blog/agent-harness-agent-operating-system-or-enterprise-agent-control-plane)；Agentic OS 的边界与“不是既定产品品类”见 [AI Agent Handbook 第 30 章](https://aliyun.github.io/ai-agent-handbook/en/outlook/chapter-30.html)。AgentsOS 的数据来自论文 [arXiv:2612.15688](https://arxiv.org/html/2612.15688v1)，论文中的性能数字是作者基准，不是生产审计；Cosmic Dawn 的融资与“2026 年底完成内核”来自 [Dealroom](https://dealroom.co/news/177099-chinese-agent-os-startup-cosmic-dawn-raises-seed-at-300m-valuation/) 与[项目宣言](https://cosmicdawnai.com/manifesto-en.html)，尚无公开代码/基准；Medusa 见[项目页](https://www.adrondak.com/medusa/)；AaOS 见 [arXiv:2612.14107](https://arxiv.org/abs/2612.14107)；Alibaba ANOLISA 见[阿里云产品页](https://www.aliyun.com/product/news/28964)；Step AOS 见[阶跃星辰发布会](https://www.stepfun.com/news/waic-2026-keynote)；Microsoft MXC 见 [Windows 开发者博客](https://blogs.windows.com/windowsdeveloper/2026/10/07/microsoft-execution-containers-policy-driven-containment-for-ai-agents/)；Oxide OS 与 MeghaOS 的信息来自各自项目页，均为早期项目。macOS 的 AppKit 默认无障碍能力见 [Apple 文档](https://developer.apple.com/documentation/appkit/accessibility-for-appkit)；OpenAI Skydive 的 macOS 首发见 [9to5Mac](https://9to5mac.com/2026/12/14/openai-launches-skydive-a-new-way-to-control-your-mac-by-voice-with-chatgpt/)；跨平台 accessibility 差异（Windows UIA / macOS AX / Linux AT-SPI2）见 [xa11y 的对比](https://crowecawcaw.github.io/general/2026/05/30/accessibility-for-computer-use.html)；Windows UIA 见 [Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/dev-tools/winapp-cli/ui-automation)；Apple Container 1.0 的隔离评测见 [Apple Container 1.0 的隔离评测](https://jackin.tailrocks.com/research/platform/isolation/apple-container-1-0-landscape/)；Apple Container 1.0 要求 macOS 26 与 Apple Silicon，Sandboxy 是实验示例，不是受支持产品。模型与芯片的垂直整合见 [CNBC 对 Jalapeño 的报道](https://www.cnbc.com/2026/08/26/openai-jalapeno-ai-chip-nvidia.html)、[经济参考报对 DeepSeek/昇腾联合训练的报道](http://jjckb.xinhuanet.com/20261215/6355910a827147108dc2445497fdceb8/c.html)与 [Taalas HC1](https://www.eetimes.com/taalas-specializes-to-extremes-for-extraordinary-token-speed)。
