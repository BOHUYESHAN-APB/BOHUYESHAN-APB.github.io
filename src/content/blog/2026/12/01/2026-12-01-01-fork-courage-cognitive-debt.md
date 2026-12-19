---
title: Fork 的勇气：Agent 时代的认知负债与判断权
description: 从同步上游到把基线定死在 OMP v19.3.0：三方合并为什么难、Agent 如何积累认知负债、ADR 与上下文工程能补什么，以及为什么最后决定 fork 出一条自己的维护线。
publishDate: 2026-12-01
authorship: human
tags: [Agent, 技术拆解, 编程工具, 技术选型]
draft: false
---

<!-- 标题与 slug 已定；发布前把 draft 改为 false。 -->

> 校订说明：划线部分为初稿原文，红色小字为 AI 校订建议；正文保留原表述，便于对照。

## 〇、Fork 的勇气

我们组织下的 Zeta 仓库其实很早就从上游 OMP（oh-my-pi）fork 了出来，但是一直有一件事情没有想清楚。近期看了 [Feng-H/picord](https://github.com/Feng-H/picord)，我才觉得我们已经给 Zeta 做了大量的产品面补全，是时候有勇气称呼自己是一个真正的产品。前面的文章其实也一直在提及上游 OMP 的作者和几位主要维护者，他们每天的 PR 还有 commit 非常疯狂，很想搭上他们的 Agent 维护机器来降低 bug fix 的强度。结果事实证明这是错误的。因为每次同步上游，无论是先进的模型还是<span class="ai-fix"><span class="ai-fix-original">落后的国产模型，</span><span class="ai-fix-note">改为：能力较弱的模型（不分国内外），</span></span>在进行三方合并的时候都没有大量的经验。三方合并其实是一个非常复杂的事情，Linux 的内核开发组，虽然<span class="ai-fix"><span class="ai-fix-original">他们在 GitHub 上面是有源码的，但是合并基本上是在 Linus 基金会那边进行手动合并，而且他们基本上 git 发明者，</span><span class="ai-fix-note">改为：主线在 kernel.org（GitHub 只是镜像），合并靠维护者用 git pull/merge；Git 是 Linus 为内核协作造的，</span></span>他们其实就是为了解决内核开发时三方合并大量同步来源还有<span class="ai-fix"><span class="ai-fix-original">行号的问题。</span><span class="ai-fix-note">改为：多来源同步与合并冲突。</span></span>他们每次合并都是进行了大量的深度阅读和理解去合并。现在 Agent 干活其实更偏向于主动尝试降低人类的思考负担，但是，这也会增加项目的认知负债。首先，在三方合并这件事情上，Agent 其实很少会有大量的学习经验来研究怎么进行三方合并。一旦进行三方合并，那它就需要很详实的上下文记忆来进行稳妥的处理。先进的模型和能力较弱的模型，无论国内国外，其实都没有在三方合并上做过大量的认知和学习。<span class="ai-fix"><span class="ai-fix-original">读了其他的学校的文章，比如 MIT，</span><span class="ai-fix-note">改为：MIT Media Lab 2025 年的《Your Brain on ChatGPT》把这种代价称为 cognitive debt（认知负债），</span></span>我们还是不能太过度依赖这类工具，会造成认知卸载，因为<span class="ai-fix"><span class="ai-fix-original">相比于编译器给人带来的便捷，更容易造成认知卸载。</span><span class="ai-fix-note">改为：编译器卸载的是底层细节，留下可验证的中间产物；AI 卸载的是判断本身。</span></span>

## 一、认知负债

在绝大多数情况下，我们至少有一个基本的认识，就是<span class="ai-fix"><span class="ai-fix-original">AI 并不会提高人类的平均能力，</span><span class="ai-fix-note">改为：AI 不会自动提高人的平均能力，</span></span>AI 在绝大多数情况下更多的是个人能力的放大器。但是对于前沿开发者而言，大量使用 AI 之后，还是要 review；当产出的速度远远大于吸收的速度，认知负债就越积越多，最后会造成判断权移交给 AI。当 AI 的产出在绝大多数情况下看起来只是通过 CI/CD 测试全都 pass、一路绿灯，这其实是非常严重的事情。我们当然希望开发是十分顺畅的，没有任何报错，但是测试有没有写对，这件事情就是需要仔细去查验的内容。有些情况下，你一句话让 AI 生成的测试用例，很有可能它只是探测这个函数变量存不存在，真正的功能调用以及 smoke test 可能是十分草率的。而且现在的 harness 工程对上下文的管理也会有极大的压力，一个稍微好一点的项目和长期维护的项目，轻轻松松都能耗尽大模型的百万上下文。压缩过后则会变得更加严重。

从大模型发布到现在为止，有一类内容是一直需要人力工程师好好处理的，就是上下文工程。大模型发展以来第一个工程是提示词工程，人们发现适当的词语能够激发模型产出更好的内容。在早期 Stable Diffusion 之类的生图模型上会更为广为人知；其次，对大语言模型来讲，第二个工程就是上下文工程。当一问一答的形式变得普遍起来，人们就发现一问一答的效率实在是太低了。每次它都要向我汇报哪些东西它不知道，那么我再手动把文件发回去；那么我们就通过上下文工程管理，把它需要的工作、知道的背景一并传递过去。但是后面人们又发现，有些情况下，一轮生成的效果其实很差，于是演进到 Agent 工程，让模型主动地参与修改和自我检查。<span class="ai-fix"><span class="ai-fix-original">Agent 工程里边有三个主流的工作路径，ReAct (Reasoning + Acting)、Plan-and-Execute、Loop。</span><span class="ai-fix-note">改为：Agent 工程常见的三种形态：ReAct、Plan-and-Execute，以及带反思的循环（Reflection/Loop）。</span></span>但是其实在实际的过程当中，这三个都是随时都会叠加在一起使用的。但是还是不够用，所以说诞生了 harness 工程；harness 工程把更多的环境工具和外部反馈融合了进来，GitHub 上的 PR 和 issue 的自动获取、IM 软件的连接。<span class="ai-fix"><span class="ai-fix-original">但是无论如何，这些工程都没有解决一个最关键的问题。</span><span class="ai-fix-note">改为：但这些工程解决的都是“给模型足够上下文”，没有解决“人还能不能消化这些上下文”。</span></span>在 Agent 工程和 harness 工程，它们都有意地在引入足够的外部上下文来把工作环境描述清楚。

然而事实上，绝大多数人可能都意识不到自己需要进行有益的上下文管理，而且他也很难在 AI 做出的屎山当中有更严明的项目判断和项目直觉。所以我在后期，在 Zeta 项目里边就引入了 ADR；当然实际上在我们另外一个企业级数据库的开发当中，我就已经有意地引入 ADR 了。ADR 主要是负责记录决策的，它主要是让 Agent 理解和清楚这个地方该怎么做。大多数情况下，AI 写出来的代码如果规范合适，那么它写出的代码理论上不需要注释。好的代码就是没有注释也能读懂，<span class="ai-fix"><span class="ai-fix-original">注释不要去写 ADR，也就是判断类的内容。</span><span class="ai-fix-note">改为：ADR 不要写进代码注释；ADR 记录判断，注释解释局部意图。</span></span>一方面是散在代码里边，管理起来很麻烦，另外一方面是模型不一定会去读注释。而且现在没有有意提及要写注释的情况下，大多数 AI 写的注释其实都很精简，甚至是不写注释。

## 二、Vibe 与 Wish

很多人编程其实是很难说清楚自己的需求的，所以说一个叫氛围，一个叫许愿。有些人就像前一阵子比较火的许愿流一样，做编程的时候说一句话就行了，以为 AI 什么东西都能够想清楚，但事实上不行。有一个很经典的段子，像神灯里的灯神或者说许愿树许愿，说自己要一笔钱，但是这笔钱合不合法、怎么来，它并没有说清楚。所以说，大多数时候，许愿就像是在对猴爪许愿一样，都是有后果的，各种后果。至于氛围编程，大多数情况下，你只要能把你想要的功能说清楚，Agent 一般能够自主管理好加入的功能。当然最后我们发现一个严重的问题，其实和 OMP 上游也有点问题：我们发现上游在新加功能的时候也经常性改掉一些原有的功能，特别是进行 issue 修复、bug fix 的时候，老是会把一些功能给改错掉。<span class="ai-fix"><span class="ai-fix-original">我们已经发现有非常多的修复，昔日经常性的上一个版本这个功能还存在，下个版本修复好之后，在下下个版本又给它加了回来，</span><span class="ai-fix-note">改为：我们见过很多这样的修复：上个版本还在的功能，下个版本修好后，再下个版本又被加回来，</span></span>因为这中间 Agent 修复的时候，它把代码给删了。

所以 OMP 它本身实际上是做了一套流程的，做了一个项目文档。如果使用 OMP 这个 Agent 的时候，一方面 Agent 它能自己读到自己的 QA，还可以读到自己的文档，确保在自己改造自己的时候符合规范。然后项目它也有 docs 这个文件夹，里边装了所有功能设计的文档。大多数时候，参考这些文档去做功能修复，它就能够把原定的设计功能给留下来，仅仅只把异常项给修复。但这其实也是有其他新的问题的：如果说同一个 Agent 开的时间比较长了，那就会出现上下文漂移。但是每次给它新开一个对话，成本和缓存写入又是个严重的问题。所以我们曾经想加入一个新的功能，就是将相同前缀进行 fork 分支对话。但是我们也发现一个问题，假设说前文是读懂的内容，即源码读了一遍，但是多个 fork 后的分支修改的内容还有长期之后，每次都得有一个统一的前缀，也是统一地去做一次上下文读取，然后基于这个去进行前缀命中。每次都有固定的前缀。但引入的问题就是这个方法根本无法实现：代码频繁更改，那这个前缀就得经常性反复读取，那还不如每次 Agent 就针对实际的 issue 自己去复现，然后去维护。

## 三、疲劳与效率

<span class="ai-fix"><span class="ai-fix-original">Agent 能够提高 10 倍以上的开发速度，</span><span class="ai-fix-note">改为：在我们项目里，Agent 常被体感为 10 倍以上的开发速度（尚无统一测量），</span></span>但是对 Agent 的操作者而言，这会带来十分多的疲劳，一方面是认知疲劳，另外一方面是决策疲劳。Agent 会大量地带来短时间内无法消化的新内容，在代码理解以及功能核实上会出现大量的认知负担；其次就是进行决策，当 Agent 能够同时提供多种途径实现，以及多个先进手段来完成一个功能的时候，怎么去做技术取舍，成为了必须考虑的事情。这点其实就是在 Zeta 项目里边反复引入、删除的事情。早期我们在引入一个终端 IDE 的时候，我们就在做取舍：引入了一个 Rust 项目和一个 Go 项目，最后我们保留了 Rust 项目，把 Go 项目给删除了。原因是 Go 上游还有庞大的插件基础，如果我们改了之后再想开放插件生态，可能和上游又会有冲突矛盾；又想强行兼容上游的所有插件生态的话，又会导致开发过于保守以及维护面过大。另一方面就是关于 WebUI 以及桌面软件的情况：我们早期是引入了 OMP WebUI 这个项目，这个项目的语义来源是 Pi Web，十分精简；然后我们基于它进行了一段时间的迭代，对它进行了一些功能的新增，结果我们发现它实际上相比 TUI 还是有大量的信息不够齐全。后来就是近期我们才引入的 OMP Studio，这是一个纯粹的 AI 项目，上游作者是使用 Claude 模型进行编写的。软件非常现代化，功能也十分齐全，但是它的 API 也是变来变去。同时它们适配必须锁死 OMP 的版本，导致我们一方面想同步上游的 OMP，一方面又会因为它这边不支持新的 OMP 基线，导致 API 上的大量冲突和矛盾。促使我们彻底地进行一次 fork 的原因，也是由于上游 OMP 也一直在改动大量的 API，导致同步时出现大量的冲突面。我们要同时解决自己的冲突，还要解决 OMP Studio 的 API 不适配的问题。又由于 OMP Studio 它是一个纯粹的 AI 项目，他们在项目管理以及代码质量上，虽然用的是很先进的模型，但是代码质量较差，性能优化实际上是很麻烦的，可能还会对后期的优化调整产生大量的影响。

<div class="ai-fix-block">
<p class="ai-fix-original">于是我们把目光放回到上游的闭源软件，做了大量的决策之后，我们决定还是用上游心心念念的 TSP 协议去做，于是我们引入了 Wave Terminal。这是一个 Go 原为基底，然后使用 web view 技术做前端渲染的项目。本质上是一个 terminal 管理器，上游其实也是类似的项目，能够分页，有大标签页，还有内置浏览器、文件查看器、编辑器，还能查看性能之类的东西。于是，我们终于能够解决最大的问题，合并产生的开发效率低下的问题。</p>
<p class="ai-fix-note">AI 校订（2026-12-18 更新）：Zeta 不是“引入 Wave”，而是 fork Wave Terminal（Apache-2.0）做成 Zeta Terminal。当前默认是 MyGo Go 原生 UI（1.5.25 起），系统 WebView 仅用于 web 内容，Electron/Chromium 是 P1 legacy fallback；Zeta 已实现自己的开放 TSP host/renderer（React/TSP 前端目录 + native Go MyGo TSP host；TSP = Terminal Surface Protocol，v1 wire/SDK 契约）。TUI 仍是 zetacode 在 Terminal 里的默认，native TSP 为 opt-in、OFFICIAL/PARTIAL，尚有 1.6.0 quality pass。Tern 是闭源协议参考，不是代码上游；Studio 是已归档的 MIT renderer lineage。Wave fork 解决的是终端 UI/产品线独立问题；运行时合并问题由下面固定 OMP v19.3.0 + 只读参考手工移植解决。</p>
</div>

我们一方面要解决上游大量更新的 tag 跨度大的问题，一方面还要解决每次合并遇到的冲突问题，会显著影响开发效率。由于上游 Agent 更改得过于疯狂，造成的 API 漂移对我的认知也产生了严重的干扰，在判断上出现了严重的疲劳。所以我们最后用了最底层的思考，从第一性原理出发：

<div class="ai-fix-block">
<p class="ai-fix-original">我们决定基于当前版本就定死了上游的修复，我们以后看着哪些有用的东西手动拉回就行了，或者说看完它是怎么修复的，我们自己修复好，或者说上游提了之后我们同步修，同步让我们自己的 Agent 来修。这样解，就能保证效率了。</p>
<p class="ai-fix-note">AI 校订（2026-12-18 更新）：把上游基线定死在 OMP v19.3.0。之后不再整包合并 main、分支或官方 release tag，也不机械 cherry-pick 上游 diff；只在上游 release / dev 里挑关键修复，读懂后按 Zeta 的架构手动移植或重写。功能方向由 Zeta 自己决定，上游只作为缺陷参照和修复线索。代价是补丁甄别与语义漂移要自己兜底，不能把“没合并”误当成“没问题”。</p>
</div>

其次的问题是上游的 TSP 协议其实还是有点古早的，而且我们也遇到了现在大家都在争论一个东西：Agent 来了之后，很多厂商都在开发他们自己的 Rust UI，比如说 Zed 编辑器的 GPUI、<span class="ai-fix"><span class="ai-fix-original">OMP 团队推出的 rune，</span><span class="ai-fix-note">改为：anomalyco 的 Rune（不是 OMP 团队），</span></span>以及很经典的 egui。<span class="ai-fix"><span class="ai-fix-original">早期我们自己的 Zeta work 部分也是基于 egui 开发的，</span><span class="ai-fix-note">改为：早期 Rust workbench 已按 ADR-0100 归档/退役在 `retired/zetawork/`（AGPL-3.0-only），不是当前产品；当前产品没有 Rust 桌面 UI，</span></span>但是最后发现 Rust UI 现在大多数都不是很成熟，于是<span class="ai-fix"><span class="ai-fix-original">我们就选择还是走传统的 WebView 技术吧，</span><span class="ai-fix-note">改为：转向 Wave fork（Zeta Terminal）：默认 MyGo Go 原生 UI，系统 WebView 仅用于 web 内容，Electron/Chromium 只是 legacy fallback；Zeta 自己实现开源 TSP host，</span></span>等哪家成熟了，我们之后再迁移过去。

<div class="ai-fix-block">
<p class="ai-fix-original">其次，一个比较典型的现象就是，程序员成为了管理者，那他就需要管理多个 Agent 了，认知负债和产品认知它也需要承担，同时也要解决上一层无法理解 AI 的开发效率，以及正常开发它需要多少时间，哪怕有了 AI 加速之后，如何验证一个项目真正能跑通，也是我们之前提到的 issue 存在但是 test 全绿</p>
<p class="ai-fix-note">AI 校订：另一个典型现象是程序员成了管理者：要管理多个 Agent，也要承担认知负债和产品认知；还要让上一层理解 AI 的开发效率，以及正常开发需要多少时间。即使有 AI 加速，如何验证项目真能跑通，仍是前面说的“issue 还在，但测试全绿”。</p>
</div>

## 四、没救了

<span class="ai-fix"><span class="ai-fix-original">国外的调查结果就是初级程序员反而没少，反而是还活着身兼数职的情况会变得更多，</span><span class="ai-fix-note">改为：需补来源。LinkedIn 2026-11 报告说，AI 渗透高的市场 entry-level 招聘反而滞后，</span></span><span class="ai-fix"><span class="ai-fix-original">前端转前站、</span><span class="ai-fix-note">改为：前端转全栈（“前站”疑为笔误）、</span></span>网络转运维现象会变得比较多一点。但整体上，每个人所承担的认知需求以及学习要求会变得更高。同时<span class="ai-fix"><span class="ai-fix-original">OpenAI 的高管</span><span class="ai-fix-note">改为：OpenAI 科学家 Noam Brown（o1 作者之一）</span></span>也说了，<span class="ai-fix"><span class="ai-fix-original">好学生赶紧辍学，</span><span class="ai-fix-note">改为：顶尖学生最好直接退学进 AI 实验室，</span></span>趁着 AI 时代赶紧去弄，这也是十分需要考虑的事情。无论国内国外，传统教育的滞后问题企业无法承担。企业要的人和学校能培养出来的人差距仍然很大。

## 参考文献

1. Kosmyna, N. et al. *Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task*. MIT Media Lab, 2025. arXiv:2506.08872. <https://arxiv.org/abs/2506.08872>
2. Noam Brown, remarks at the No Limit poker-bot contest, 2026-11-30, reported by 36Kr. <https://eu.36kr.com/en/p/4091422261901700>
3. Linxira-OS. *linxira-zeta* README: OMP v19.3.0 fork point; Zeta Terminal as a Wave fork and TSP host. <https://github.com/Linxira-OS/linxira-zeta>
4. Zeta. *Terminal Surface Protocol (TSP) v1 SDK*. <https://github.com/Linxira-OS/TSP-sdk>；Tern 的闭源 host 仅作协议参考。
5. Wave Terminal. <https://github.com/wavetermdev/waveterm>
6. Linux kernel Git repositories. <https://git.kernel.org/>
7. oh-my-pi. <https://github.com/can1357/oh-my-pi>
8. Michael Nygard. *Documenting Architecture Decisions*. 2011. <https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions>
9. Yao et al. *ReAct: Synergizing Reasoning and Acting in Language Models*. arXiv:2210.03629. <https://arxiv.org/abs/2210.03629>; Shinn et al. *Reflexion: Language Agents with Verbal Reinforcement Learning*. arXiv:2303.11366. <https://arxiv.org/abs/2303.11366>

---

> 声明：认知疲劳后的胡言乱语，表述可能混乱。本文保留初稿原文与 AI 校订标注，便于对照；引用与事实以文末参考文献为准。
