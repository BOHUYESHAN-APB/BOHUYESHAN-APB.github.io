---
title: 矛盾、八股与许愿：2026 年的 AI 工程现场
description: 从 DeepSeek IPO、GPT-6.3 Astra 与 Qwen-SVG 的矛盾现场写起：课程、八股、OPC、信息爆炸与许愿式编程，最后落到指挥和判断。
publishDate: 2026-12-12
updatedDate: 2026-12-12
authorship: human
tags: [Agent, 技术拆解, 大模型, 职场]
draft: false
---

<!-- 标题与 slug 已定；本次升级见文末“本次升级记录”。 -->

> 校订说明：正文保留初稿表述；划线部分为原文，红色小字为 AI 校订。新增的图表、数据整理和 AI 生成内容均标注来源与原始提示词；文末附本次升级记录。

## 〇、矛盾

现在有非常多的非常矛盾的点，一方面头部企业在大力投入AI的发展，像最近DeepSeek<span class="ai-fix"><span class="ai-fix-original">即将在明年2月份提交IPO，预估价值也是1.2万亿以上，</span><span class="ai-fix-note">据路透 2026-12-10：计划 2027 年 2 月上旬递交上海科创板申请，目标估值约 2500 亿美元（约 1.67 万亿元人民币）；是“递交申请”，不是已确定 IPO。</span></span>另一方面则是仍有部分从业人员<span class="ai-fix"><span class="ai-fix-original">不愿意使用AI，</span><span class="ai-fix-note">Stack Overflow 2026：83% 开发者至少用一款 AI 工具；Stepstone 2026：35% 员工担心岗位被 AI 淘汰。“用”与“怕”要分开。</span></span>哪怕到2026年已经快2027年了，他们仍然认为使用AI就会让AI更快地代替自己。在今天<span class="ai-fix"><span class="ai-fix-original">2026年12月22日，</span><span class="ai-fix-note">应为 2026-12-12；GPT-6.3 Astra 于 12-11 发布。</span></span>GPT发布了GPT-6.3 Astra，演示的测试视频已经展现出，它在3D工具当中能够生成相当多具有高复杂性的3D场景，以及CG动画。让非常多的人认为<span class="ai-fix"><span class="ai-fix-original">视频生成模型的冬天马上就要来了，</span><span class="ai-fix-note">这是判断，不是事实；Astra 是通用模型，不是纯视频生成模型。</span></span>并且<span class="ai-fix"><span class="ai-fix-original">GPT-6.3 Ultra它是具备音画同步生成的。</span><span class="ai-fix-note">截至 12-12，OpenAI 官方只有 GPT-6.3 Astra；它原生理解音视频，能生成/编辑视频和动画。没有 GPT-6.3 Ultra 的模型页，也没有“Ultra 音画同步生成”的官方说法。</span></span>

<span class="ai-fix"><span class="ai-fix-original">昨天阿里的千问发布了一个SVG模型，它可以通过代码编写SVG绘制出音频图谱，也就是说通过图片转化为音频的形式。</span><span class="ai-fix-note">Qwen-SVG 于 12-10 发布，是技术方案/样例：同一份 SVG 可以表达图像、视频、文字和音频。音频用 &lt;cosine&gt; 余弦系数编码，再由浏览器里的 JS 解码成波形；不是音频频谱图，也不是图片转音频。</span></span>

## 一、课程

国内有个比较典型的现象，其实就是各高校开课的时候总得要带本教材才能够开课，或者说这是一种习惯性上的制度。绝大多数时候教的东西在课堂上都是那种点一点的工具，少部分工科类的可能确实会教一下Codex、Claude这类工具怎么用。

或者说现在DeepSeek Harness有了，他们至少可以明确地有一个教学对象，但是你看看他们的那个关于DeepSeek Harness的教材，其实就会觉得很抽象。还有一些特别喜欢出书、出实体书的单位，什么邮电出版社、人民邮电出版社，最喜欢出一堆奇奇怪怪的小书了。

比如说它有本书就叫做《DeepSeek Harness：从零到一实战教程》，DeepSeek Harness技术入门与架构原理，不教你调模型，教你造Harness。一切插插接插件，不是口号，是主线。Skills toool Hook三层动手改，深入cordis运行时，把黑盒调试变成有据可查，最终项目是亲手写出第五套Preset。而且很多时候他还在教什么叫agent，什么是harness，很多人都没有分清楚，行业内估计也不大会去仔细区分。

毕竟我在各个AI的飞书群、微数群混了好久，发现很多正在使用的编程人员其实自己也摸不清楚，大部分程序员使用估计就是“它能跑通哎”。

面试的时候有些HR倒是会问一些比较合理的题目，但是主要是技术面，比如说他会问你：“凭什么认为agent AI写出来的代码你可以使用？”如果一般的人回答“AI写完之后我会跑一遍”，那基本上就是没希望。很多人其实还没有意识到该如何制定规范，当执行变成一件简单的事情，验收、判断、决策需要补的知识面会更多。

但是大多数人又会忽略一个问题：从古至今，做好一套复杂的系统工程等东西往往都需要足够的知识面，但是很可惜，不论是国内还是国外的学校都不会教。每一次工具的升级往往都要伴随着认知面、知识面以及技术面的改进。举一个最简单的例子，纸带机器码、初代的汇编语言、到后面的高级语言、到最后的普通话让AI写高级语言。很多人都还不知道为什么有些编程语言叫做自举的编程语言，甚至还不知道编译器是什么。就举一个简单的例子，在高级语言推广之后，程序员还会去学汇编的，但是更多的主要是了解，因为他们手上已经有一个比较好的工具——编译器，编译器做检查的时候已经能够把一些显著的问题提前汇报出来。技术一层层堆叠起来，那么对更古早的技术手段主要就是一个掌握和了解，而不是一定要求完全全才。如果硬要说你现在必须搞懂汇编语言是什么，必须搞懂机器语言是什么，那我要发一个提问：你在使用所有的现代金属设施之前，是不是应该先自己尝试下矿、挖矿、筛矿、冶炼？你还会去做更古早的男耕女织的那种采集耕种事业吗？用最古早的工具吗？到现在为止有多少人还能够做出打制石器和磨制石器？

> **AI 评议**：教材滞后不是“有没有书”的问题，而是课程采购、审稿周期和工具版本之间的错位：教材要可采购、可审阅、可批量发放，Agent 工具却三个月换一代。能进课堂的应该是可替换的工具链和验收标准，而不是一本“从零到一”。

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：AI 评议</summary>
<p class="ai-prompt-body">AI评议：</p>
</details>

## 二、八股

> **先看结论**：极简 Agent 是研究基线，不是生产教条；harness 的必要性取决于模型能力、任务场景和约束是否匹配。下面的长论证保留原文，只把结构压成一张图。

<figure class="article-figure">
<svg viewBox="0 0 960 300" role="img" aria-label="极简 Agent、生产 harness 与固定场景约束的关系图">
  <style>
    .arg-map text { font-family: inherit; }
    .arg-map .box { fill: hsl(var(--muted) / 0.55); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .arg-map .accent { stroke: hsl(var(--primary)); }
    .arg-map .warn { stroke: hsl(var(--ai-fix) / 0.65); }
    .arg-map .title { fill: hsl(var(--foreground)); font-size: 18px; font-weight: 700; }
    .arg-map .body { fill: hsl(var(--muted-foreground)); font-size: 14px; }
    .arg-map .tag { fill: hsl(var(--primary)); font-size: 13px; font-weight: 700; }
    .arg-map .arrow { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 1.5; fill: none; }
  </style>
  <g class="arg-map">
    <text x="20" y="28" class="title">极简 Agent 与 harness：三分法</text>
    <text x="20" y="50" class="body">不是“工具越少越好”，而是“约束是否匹配”。</text>
    <rect x="20" y="78" width="280" height="150" rx="12" class="box accent" />
    <text x="40" y="106" class="tag">01 · 研究基线</text>
    <text x="40" y="134" class="title">一个 Bash 循环</text>
    <text x="40" y="160" class="body">测的是模型原生能力</text>
    <text x="40" y="182" class="body">和脚手架贡献的边界</text>
    <text x="40" y="210" class="body">分数 ≠ 生产能力</text>
    <rect x="340" y="78" width="280" height="150" rx="12" class="box accent" />
    <text x="360" y="106" class="tag">02 · 生产 harness</text>
    <text x="360" y="134" class="title">执行 / 验证 / 治理</text>
    <text x="360" y="160" class="body">渲染、CI、生产状态</text>
    <text x="360" y="182" class="body">原理上无法完全内化</text>
    <text x="360" y="210" class="body">工具从“堆数量”转向“接口”</text>
    <rect x="660" y="78" width="280" height="150" rx="12" class="box warn" />
    <text x="680" y="106" class="tag">03 · 固定场景</text>
    <text x="680" y="134" class="title">约束对了才是优势</text>
    <text x="680" y="160" class="body">客服 / NPC / 角色扮演</text>
    <text x="680" y="182" class="body">需要可枚举工具与时机</text>
    <text x="680" y="210" class="body">不是开放 Bash 的“发现”</text>
    <path d="M300 153 L340 153" class="arrow" marker-end="url(#argArrow)" />
    <path d="M620 153 L660 153" class="arrow" marker-end="url(#argArrow)" />
    <defs>
      <marker id="argArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.55)" />
      </marker>
    </defs>
    <text x="20" y="272" class="body">结论：极简框架适合做尺子和微调基座；生产里该砍的是错配的约束，不是 harness 本身。</text>
  </g>
</svg>
<figcaption>论证地图 <span class="ai-generated">AI 整理</span>：把第二节的长论证压成“研究基线 / 生产 harness / 固定场景”三层。</figcaption>
</figure>

<details class="long-argument">
<summary>展开原文长论证（保留原顺序，约 2,000 字）</summary>

微软亚研院联合西安交大、浙大、复旦推出的Freehand，以及普林斯顿与斯坦福团队（SWE-bench原班人马）推出的mini-swe-agent。两者都主张把Agent脚手架砍到极致，只留一个Bash工具。北航、复旦等8家机构联合完成的 《Theory of Agent》综述。为前提背景。

从极简Agent到场景化Harness：必要性的重新定位
围绕近期极简Agent框架的讨论，真正需要区分的不是“工具多还是少”，而是“约束是否与模型能力和任务场景匹配”。Freehand、mini-swe-agent、Pi 等工作的价值，在于用近乎裸奔的循环提供一个未被复杂脚手架污染的基线，让人看清模型原生能力与脚手架贡献之间的边界；它们是对“复杂脚手架八股”的压力测试，而不是“所有Agent都应退化为一个Bash”的工程教条。Pi 默认只启用 read、write、edit、bash 四个工具，但这是一个可扩展内核的产品姿态，不是能力上限；Codex 更常被“极简”叙事误读，它主张的是相对意义上的“厚模型、薄框架”，砍掉过度的人类编排和流程约束，而非把工具数量压到四个。把 Pi 和 Codex 塞进同一个“极简即更好”的标签，既误读了各自设计，也掩盖了一个关键判断：脚手架的必要性从来不是数量问题，而是匹配问题。

Terminal-Bench 一类基准则暴露出另一种更具体的过拟合：不是模型对题目分布的普通过拟合，而是对“Bash-only”这一评测接口约束的过拟合。基准维护方自己承认多数模型已经过拟合并拟合到不正确解法，研究也指出大量任务可被奖励黑客；更关键的是，与源自真实人类终端操作记录的 TerminalWorld 对比，模型在 Terminal-Bench 上的分数向真实任务转移很弱，失败轨迹中超过一半从未调用参考方案使用的领域特定工具，反而用手工方式在Bash里“造轮子”。这说明在“工具真空”沙盒中测得的能力，不能直接等同于“在丰富工具生态中选择工具”的能力。Bash-only 基准作为研究尺子是有效的，但把它当作生产能力的证明，就会把对接口约束的适应误认为通用终端能力。

国内关于“模型内化harness能力”的研究同样容易被简化成“极简主义的胜利”，但其核心结论有清晰边界：稳定、反复使用的知识和程序适合内化进模型，实时事实、精确计算、可验证执行、可编辑记忆和环境状态则必须外化在harness中，以便更新、追溯和控制。EvoIn 证明特定决策程序可以被重写进模型推理轨迹并在推理时卸下演化后的harness，但它也指出，不精确剥离外部引用的内化会让模型引用不存在的指令和工具，导致外域收益丢失。所谓“模型偏好某种工具形式或框架”，以及“极少工具下发挥更好”，都是有条件、可逆的现象：当模型内化了某些低风险决策程序，原本由harness承担的提醒和编排变得冗余，这是能力溢出带来的效率提升，而不是对工具生态的否定；一旦任务超出已内化程序，极简环境的短板就会暴露。

通才化模型进一步改变了harness的存在理由，但没有取消它。GPT-6.3 Astra 能在 Blender 中自行建模、渲染并输出可编辑3D资产，Qwen-SVG 能用纯SVG代码统一编码图像、动画、文字和音频，这些例子说明模型正在内化过去必须由领域专用工具承担的生成逻辑；但模型仍然依赖可执行、可验证的环境，渲染结果是否正确、补丁是否通过CI、生产状态是否安全，这些在原理上无法被完全内化。因此，通才化杀死的是“工具越多越好的堆砌式harness”，而不是harness本身；harness的重心从“提供工具”转向“提供不可内化的执行、验证、治理与干预接口”。

DSH 社区“养大飞鱼”的实践恰好给出了场景化判断的工程确认：当人们用 coding agent 框架做角色扮演时，第一件事就是系统性屏蔽框架自带的工具、身份句和运行时上下文，dsh-roleplay 甚至用 tools.restrict({ allow: [] }) 清零继承工具，并覆盖编码agent人设。这不是“角色扮演不需要harness”，而是用一套场景匹配的极简约束去抵消另一套场景错配的约束。固定场景中的“八股”之所以合法，不是因为它固定，而是因为它约束的正是模型在该场景中本来就不该做的事：客服、NPC对话、角色扮演需要的是在正确叙事时机稳定调用可枚举的工具，而不是让模型面对开放Bash去“发现”或“创造”工具。反过来，在通用模型的能力要求上，模型确实不应偏好任何一个框架，应能在不同harness之间迁移；但在具体部署的设计要求上，恰恰需要为场景选择或构造匹配的框架。由此可以收束为一个二分法：通用模型不偏好任何框架，部署设计必须为场景构造匹配框架；极简框架作为研究尺子和微调基座有必要，作为生产教条则危险；固定场景中的结构化约束只有在约束对了对象时才是产品优势，约束错了才是需要砍掉的噪声。

</details>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：至于第二节的八股保持现有的长论证……</summary>
<p class="ai-prompt-body">至于第二节的八股保持现有的长论证，你可以在那里给它精简成一些图表，然后把原文弄成下拉或者说其他的效果，看一下我们有哪些效果可以选择，如果全部变成下拉展开的话，我觉得会有点不美观。</p>
</details>

之前MIT CSAIL 团队在2026年11月2日发布的一项实验，并非“操控”，而是让 GPT-6 Astra 直接读取并修改了 Qwen3.5-0.8B 的底层权重。这件事情展现出通用大语言模型在高参数的情况下对小模型具有更强的控制力。

一方面，大模型对小模型的自进化能力已经是现有的通用认知。各个模型厂商内部都有一些超大模型供内部使用，以提供更快、更便捷、更高智力的模型水平，加速下一代对外公开的闭源、开源模型的训练。比如说，最近Minimax就已经发过新闻他们这么做，然后OpenAI和Anthropic都是内部有超大模型的，这件事情已经是绝大多数都可以有社区普遍认知的。OpenAI之前在发布5.6系列的模型的时候就说了，<span class="ai-fix"><span class="ai-fix-original">Luna模型是他们内部使用Sol这个大模型来调出来的</span><span class="ai-fix-note">公开的 GPT-6 Sol / Luna 发布材料只说明 Luna 是高效模型；没有“用 Sol 调出来”的官方说法，按传闻处理。</span></span>

所以我在这里大胆断言，2027年到2028年，一些更为疯狂的200B以下的垂类小模型会变得很疯狂。一方面是内存涨价的因素下，128G统一内存的部署机器可能仍然会是主要的部署场景。但凡内存涨价的潮降下来，可能就类似于AIX395的升级款495，它们最大能跑到192G内存，甚至是后面干到256G的统一内存，只要带宽上去。像英特尔的话也推出了基于LPDDR5X的D270的卡，OEM则是可以把它的显存做到480G。35B、3B以及27B左右的稠密模型是主要的竞争点，像<span class="ai-fix"><span class="ai-fix-original">GPT-120B-OSS</span><span class="ai-fix-note">模型名应为 gpt-oss-120b；OpenAI 的 120B 开源权重模型。</span></span>这种可能会在更多场景下有更泛用的能力。<span class="ai-fix"><span class="ai-fix-original">qwen3.8 FLASH</span><span class="ai-fix-note">模型名写作 Qwen3.8 Flash。</span></span>是120多B的社区上本地部署的机器也非常的疯狂，各种自发的架构加速方案能够把推理成本压在6000元一台机器，那当然使用的是一些二手硬件以及显卡。

这类小模型就很符合企业里边想跑但是又不想买API，哪怕DeepSeek Flash这种便宜模型，像企业内部的数据库用小模型基本上就够了。

## 三、WORK

我今年面试遇到最好玩的点就是有几家面试公司认认真真地在线上面试题里边好好做了一些数学能力的题，认真考察了面试人员的数学能力。那毕竟这还是很重要的，理工科很看重这点，数学能力是非常重要的。不过很可惜，我跟进了20几家吧，有部分提早停止沟通了，有部分长期沟通，有一部分装死不回复我，还有一部分一直高频保持联系。但是绝大多数在12月年末HC的时候，决定把他们部门的Agent或者说人工智能岗位显著裁员。一方面可以肯定的是，绝大多数一般的公司其实对AI的需求是不高的。专门有对应的人工智能部门可能反而是一个负担，像现在OPC反而更多了，而且OPC大多数都在接这些企业的内容。河北和北京周边有非常多的OPC企业成立，还有深圳这边也在大力扶持，一方面是个人公司后期长期成长起来，其实也算是企业孵化，但是这类公司最主要的特点是前期只需要极少员工，甚至就只是一个人，完美符合个人公司OPC这3个字母的标准定义。像是之前在昆明呈贡举办的本地的一些OPC活动，有现场招募环节：一方面是招募有意向的人来开设公司。另一方面是有意向做大的OPC可以现场招募现场观众作为员工。就是担心开OPC有负担，但是又有能力使用好AI工具。像云南本地其实最主要的就是短视频出海。

我今天其实也才刚刚把我工商注册的个体经商户给它注销，因为实在是受不了OPC的孵化单位有非常多，经常性打电话还有发邮件来询问，更多的时候是一种打扰。不过相反，其实大多数公司的运作形式可能更接近于卖token。这类大多数公司可能更接近于贱卖token。有相当一部分单位实际上就是买国内token，然后用国外token买国内的，是因为能够吃到政府补贴，但是用国外可能是因为国外的更高效，甚至更廉价一些，比较厉害的GPT中转站甚至能做到0.04的倍率。相当于是什么呢？他们在充值的时候一般会有一个特别点：如果说是按API付费，就是充多少用多少，那么1元=1虚拟美元，同时再乘上系数。那我们可以算这种情况，那么就是1元=虚拟的1美元，也就是1美元除以0.04，那是多少美元呢？是25美元。然后这些中转站对于长期使用的人还会有9折优惠，25再除以0.9，最后相当于1人民币获得了27.8美元的额度，实际上其实就只有OpenAI比较吃大亏，毕竟它的试用账号特别多，黑灰产中转站就很喜欢这么做，用一大堆账号注册试用账号。像GPT、Gemini正规的价格普遍是在0.3到0.6之间，那么相当于是一人民币兑换一美元，这一美元再除以对应的系数，等于实际一元等于的虚拟真实的换算到对应渠道的真实美元额度。中转站的暴利其实是比较多的，我们这里不展开细谈。毕竟这一批是灰灰产的非正规中转站，接下来我们要在第三栏这里谈的是正规中转站。

就以OpenCode为例，OpenCode是一个agent，那它自己也有自己的模型服务，它就是一个很大的中转站，类似于其他的模型服务厂商。他们自己有些有自己的agent，有些是其他的agent的外层辅助层，有些的话则是专门类的agent，有些则纯粹只是第三方服务商，比如说CommandCode、OpenDesign，还有 OpenKodo——它是 StablyAI 的 Orca（MIT）的 fork，把 OpenKodo 订阅塞进同一套 agent IDE——和 OpenRouter。OpenCode的主要算力是海外的GB300，他们在部署的时候进行了推理优化以及一些高性能框架，那么他们就能够让DeepSeek V4.1 Flash和GLM5.3相较于官方API（也是国内价格）能够有60%的优惠，也就是说打4折。打4折的情况下他们还有得赚。早期他们已经说他们<span class="ai-fix"><span class="ai-fix-original">56%</span><span class="ai-fix-note">OpenCode 2026-11-19 自己公布的是 54% 的 token 由自有 GPU 服务；另有 44% 的口径。这里写“约一半 / 54%”更稳。</span></span>的流量都已经是经过他们自己自托管的服务器，而他们使用量最多的就是DeepSeek V4.1 Flash（数据：[opencode.ai/data](https://opencode.ai/data/)，2026-12-12 抓取）

<figure class="article-figure">
<svg viewBox="0 0 900 260" role="img" aria-label="Orca 与 OpenKodo Code 的关系图">
  <style>
    .ok-map text { font-family: inherit; }
    .ok-map .box { fill: hsl(var(--muted) / 0.55); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .ok-map .fork { stroke: hsl(var(--ai-fix) / 0.6); }
    .ok-map .t { fill: hsl(var(--foreground)); font-size: 16px; font-weight: 700; }
    .ok-map .d { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .ok-map .arrow { stroke: hsl(var(--muted-foreground) / 0.6); stroke-width: 1.8; fill: none; }
    .ok-map .tag { fill: hsl(var(--primary)); font-size: 12px; font-weight: 700; }
  </style>
  <g class="ok-map">
    <text x="24" y="26" class="t">Orca（MIT）→ OpenKodo Code：一个 fork，两种产品面</text>
    <text x="24" y="46" class="d">Orca 是 agent IDE / bots；OpenKodo Code 把 OpenKodo 订阅塞进同一套 IDE。</text>
    <rect x="24" y="78" width="360" height="128" rx="12" class="box" />
    <text x="44" y="106" class="tag">原项目 · StablyAI/Orca</text>
    <text x="44" y="132" class="t">agent IDE + bots</text>
    <text x="44" y="158" class="d">Slack / Linear / GitHub 接活；Chat 或 CLI；</text>
    <text x="44" y="178" class="d">并行 worktree；远程 / 手机接手。</text>
    <rect x="516" y="78" width="360" height="128" rx="12" class="box fork" />
    <text x="536" y="106" class="tag">fork · OpenKodo Code</text>
    <text x="536" y="132" class="t">订阅 + IDE 入口</text>
    <text x="536" y="158" class="d">OpenKodo 订阅、模型与额度；</text>
    <text x="536" y="178" class="d">开箱登录仍在开发中（roadmap）。</text>
    <path d="M384 142 L516 142" class="arrow" marker-end="url(#okArrow)" />
    <text x="450" y="132" text-anchor="middle" class="d">fork</text>
    <defs>
      <marker id="okArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.6)" />
      </marker>
    </defs>
    <text x="24" y="236" class="d">OpenKodo 订阅：Lite $4.99 / $40 额度；Go $9.9 / $100；Pro $19.9 / $250；Max $99 / $1,250（美元/月，按官方价计量）。</text>
  </g>
</svg>
<figcaption>Orca 与 OpenKodo Code <span class="ai-generated">AI 整理</span>：Orca 是 MIT 的 agent IDE / bots；OpenKodo Code 是它的 fork，用来承载 OpenKodo 订阅。来源：两个项目的 README 与 OpenKodo Pricing。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：openkodo{orca 项目的 fork……}</summary>
<p class="ai-prompt-body">openkodo{orca项目的fork，Agent在这里补一次一图流的介绍，介绍原项目以及新项目}</p>
</details>

<figure class="article-figure">
<svg viewBox="0 0 900 320" role="img" aria-label="OpenCode 上 DeepSeek V4 Flash 与 V4.1 Flash 的周 token 用量对比">
  <style>
    .oc-chart text { font-family: inherit; }
    .oc-chart .axis { stroke: hsl(var(--border)); stroke-width: 1; }
    .oc-chart .grid { stroke: hsl(var(--border) / 0.55); stroke-width: 1; stroke-dasharray: 3 4; }
    .oc-chart .label { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .oc-chart .title { fill: hsl(var(--foreground)); font-size: 17px; font-weight: 700; }
    .oc-chart .old { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 3; fill: none; }
    .oc-chart .new { stroke: hsl(var(--primary)); stroke-width: 3; fill: none; }
    .oc-chart .dot-old { fill: hsl(var(--muted-foreground) / 0.65); }
    .oc-chart .dot-new { fill: hsl(var(--primary)); }
    .oc-chart .note { fill: hsl(var(--muted-foreground)); font-size: 12px; }
  </style>
  <g class="oc-chart">
    <text x="24" y="24" class="title">OpenCode 周 token 用量：V4 Flash → V4.1 Flash</text>
    <text x="24" y="44" class="label">单位：T tokens / 周；数据抓取于 2026-12-12</text>
    <line x1="60" y1="250" x2="860" y2="250" class="axis" />
    <line x1="60" y1="40" x2="60" y2="250" class="axis" />
    <line x1="60" y1="145" x2="860" y2="145" class="grid" />
    <line x1="60" y1="92" x2="860" y2="92" class="grid" />
    <text x="24" y="148" class="label">110T</text>
    <text x="24" y="95" class="label">165T</text>
    <text x="24" y="253" class="label">0</text>
    <polyline class="old" points="60,148 220,229 380,245 540,250 700,250 860,250" />
    <polyline class="new" points="60,250 220,232 380,206 540,93 700,53 860,90" />
    <circle cx="60" cy="148" r="4" class="dot-old" />
    <circle cx="220" cy="229" r="4" class="dot-old" />
    <circle cx="380" cy="245" r="4" class="dot-old" />
    <circle cx="540" cy="250" r="4" class="dot-old" />
    <circle cx="700" cy="250" r="4" class="dot-old" />
    <circle cx="860" cy="250" r="4" class="dot-old" />
    <circle cx="60" cy="250" r="4" class="dot-new" />
    <circle cx="220" cy="232" r="4" class="dot-new" />
    <circle cx="380" cy="206" r="4" class="dot-new" />
    <circle cx="540" cy="93" r="4" class="dot-new" />
    <circle cx="700" cy="53" r="4" class="dot-new" />
    <circle cx="860" cy="90" r="4" class="dot-new" />
    <text x="60" y="272" class="label">8/10</text>
    <text x="220" y="272" class="label">9/7</text>
    <text x="380" y="272" class="label">10/5</text>
    <text x="540" y="272" class="label">11/2</text>
    <text x="700" y="272" class="label">11/30</text>
    <text x="860" y="272" class="label" text-anchor="end">12/7</text>
    <text x="70" y="135" class="note">V4 Flash 峰值 107T</text>
    <text x="230" y="220" class="note">V4.1 发布 19T</text>
    <text x="710" y="44" class="note">V4.1 峰值 206T</text>
    <text x="24" y="296" class="note">12/1–12/11 日均 30.5T，合计 335T；</text>
    <text x="24" y="314" class="note">12/6–12/12 过去 7 天 194T（含 12/12 部分）。</text>
  </g>
</svg>
<figcaption>OpenCode 的 DeepSeek 用量迁移 <span class="ai-generated">AI 整理</span>：V4 Flash 在 2026-08-10 当周达到 107T 后回落；V4.1 Flash 从 9/7 当周 19T 起步，11/30 当周达到 206T。数据来自 OpenCode Data。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：这里模型以 12 月 1 号到 11 号的平均用量……</summary>
<p class="ai-prompt-body">这里模型以12月1号到11号的平均用量，以及DeepSeek V4.1 Flash发布和早期DeepSeek V4 Flash的用量，做一个简要的、可查的，在这里加上一段AI汇报。</p>
</details>

他们每天都有相当多的DeepSeek V4.1的流量。就连近期以极简 agent 框架的 Pi，团队也推出了自己的订阅服务：Earendil Works 的 Radius，Light $15/月（$18 额度）、Pro $35/月（$42）、Heavy $95/月（$114）、Max $195/月（$234）；pi.dev 顶部 banner 直接链到 radius.earendil.com/pricing。Pi 软件本身免费，也仍然可以接 ChatGPT、GitHub Copilot 等外部订阅。再比如 Open Design，一个专注于设计的 harness 工具，它能够用非常多的模型和一些其他 agent 里边用不到的，比如说视频生成模型、图片生成模型、音频生成模型。他们的订阅则更夸张<span class="ai-fix"><span class="ai-fix-original">，部分档位订阅甚至有7天甚至30天；部分模型的无限量使用虽然会限流；部分视频生成模型和图片生成模型是不开源的。</span><span class="ai-fix-note">Open Design 实际是 Go / Go Plus / Go Pro / Go Max 四档月付或年付；7 天只是“每 7 天预估请求次数”的窗口，不是 7 天订阅；页面没有“无限量”承诺；低档位还会把部分旗舰/图像音视频模型标成“暂不支持”。</span></span>

<figure class="article-figure">
<svg viewBox="0 0 900 250" role="img" aria-label="Pi 软件免费，团队另卖 Radius 订阅，同时接外部订阅">
  <style>
    .pi-flow text { font-family: inherit; }
    .pi-flow .box { fill: hsl(var(--muted) / 0.55); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .pi-flow .hot { stroke: hsl(var(--primary)); }
    .pi-flow .t { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .pi-flow .d { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .pi-flow .arrow { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 1.5; fill: none; }
    .pi-flow .chip { fill: hsl(var(--primary) / 0.1); stroke: hsl(var(--primary) / 0.35); stroke-width: 1; }
    .pi-flow .ct { fill: hsl(var(--primary)); font-size: 11px; }
  </style>
  <g class="pi-flow">
    <text x="24" y="26" class="t">Pi：软件免费，团队另卖 Radius 订阅</text>
    <text x="24" y="46" class="d">你的 prompt → Pi agent → Radius / 已有订阅 / API → 模型</text>
    <rect x="24" y="78" width="150" height="86" rx="10" class="box" />
    <text x="44" y="108" class="t">你的 prompt</text>
    <text x="44" y="132" class="d">目标 / 上下文 / 工具</text>
    <rect x="220" y="78" width="170" height="86" rx="10" class="box hot" />
    <text x="240" y="108" class="t">Pi agent</text>
    <text x="240" y="132" class="d">CLI / TUI / 工具循环</text>
    <rect x="436" y="68" width="250" height="108" rx="10" class="box" />
    <text x="456" y="94" class="t">Radius / 已有订阅</text>
    <rect x="456" y="106" width="94" height="22" rx="6" class="chip" /><text x="464" y="121" class="ct">Radius</text>
    <rect x="556" y="106" width="110" height="22" rx="6" class="chip" /><text x="564" y="121" class="ct">ChatGPT</text>
    <rect x="456" y="134" width="94" height="22" rx="6" class="chip" /><text x="464" y="149" class="ct">Copilot</text>
    <rect x="556" y="134" width="110" height="22" rx="6" class="chip" /><text x="564" y="149" class="ct">OpenCode Go</text>
    <rect x="732" y="78" width="144" height="86" rx="10" class="box" />
    <text x="752" y="108" class="t">模型</text>
    <text x="752" y="132" class="d">按订阅额度计费</text>
    <path d="M174 121 L220 121" class="arrow" marker-end="url(#piArrow)" />
    <path d="M390 121 L436 121" class="arrow" marker-end="url(#piArrow)" />
    <path d="M686 121 L732 121" class="arrow" marker-end="url(#piArrow)" />
    <defs>
      <marker id="piArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.55)" />
      </marker>
    </defs>
    <text x="24" y="214" class="d">Radius：Light $15 / $18 额度；Pro $35 / $42；Heavy $95 / $114；Max $195 / $234。</text>
    <text x="24" y="236" class="d">Pi 软件免费，也接 ChatGPT / Copilot / Google AI Ultra / Kimi / Meta Muse / SuperGrok / OpenCode Go 等外部订阅。</text>
  </g>
</svg>
<figcaption>Pi 的订阅接法 <span class="ai-generated">AI 整理</span>：Pi 软件本身免费；Earendil 的 Radius 是团队自己的订阅，pi.dev 顶部 banner 链到 radius.earendil.com/pricing。来源：Pi 首页与 Radius Pricing。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：这里插一下，agent AI 在这里补一段 AI 的订阅价格……</summary>
<p class="ai-prompt-body">这里插一下，agent AI在这里补一段AI的订阅的价格，还有意图流用SVG绘制。</p>
</details>

<figure class="article-figure">
<svg viewBox="0 0 900 340" role="img" aria-label="Open Design 四档订阅的月费与额度对比">
  <style>
    .od-chart text { font-family: inherit; }
    .od-chart .title { fill: hsl(var(--foreground)); font-size: 17px; font-weight: 700; }
    .od-chart .label { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .od-chart .name { fill: hsl(var(--foreground)); font-size: 14px; font-weight: 700; }
    .od-chart .bar { fill: hsl(var(--primary) / 0.22); stroke: hsl(var(--primary) / 0.55); stroke-width: 1; }
    .od-chart .grid { stroke: hsl(var(--border) / 0.6); stroke-width: 1; stroke-dasharray: 3 4; }
    .od-chart .note { fill: hsl(var(--muted-foreground)); font-size: 12px; }
  </style>
  <g class="od-chart">
    <text x="24" y="26" class="title">Open Design：四档订阅，按月总额度排</text>
    <text x="24" y="46" class="label">月付价格 / 每月最高总额度；年付另计。数据抓取于 2026-12-12。</text>
    <line x1="260" y1="70" x2="260" y2="286" class="grid" />
    <line x1="400" y1="70" x2="400" y2="286" class="grid" />
    <line x1="540" y1="70" x2="540" y2="286" class="grid" />
    <line x1="680" y1="70" x2="680" y2="286" class="grid" />
    <line x1="820" y1="70" x2="820" y2="286" class="grid" />
    <text x="24" y="92" class="name">Go</text>
    <text x="24" y="110" class="label">$8 首月 / $10 月付</text>
    <rect x="260" y="76" width="82" height="28" rx="4" class="bar" />
    <text x="352" y="96" class="label">$220 · 10 并发</text>
    <text x="24" y="142" class="name">Go Plus</text>
    <text x="24" y="160" class="label">$16 首月 / $20 月付</text>
    <rect x="260" y="126" width="116" height="28" rx="4" class="bar" />
    <text x="386" y="146" class="label">$310 · 20 并发</text>
    <text x="24" y="192" class="name">Go Pro</text>
    <text x="24" y="210" class="label">$80 首月 / $100 月付</text>
    <rect x="260" y="176" width="291" height="28" rx="4" class="bar" />
    <text x="561" y="196" class="label">$780 · 30 并发</text>
    <text x="24" y="242" class="name">Go Max</text>
    <text x="24" y="260" class="label">$160 首月 / $200 月付</text>
    <rect x="260" y="226" width="526" height="28" rx="4" class="bar" />
    <text x="796" y="246" class="label">$1,410 · 50 并发</text>
    <text x="24" y="312" class="note">“7 天”是每 7 天的请求估算窗口，不是 7 天订阅；低档位仍会把部分旗舰/图像音视频模型标为“暂不支持”。</text>
  </g>
</svg>
<figcaption>Open Design 订阅档位 <span class="ai-generated">AI 整理</span>：Go / Go Plus / Go Pro / Go Max 四档，月付或年付；图中金额为月付，年付有折扣。来源：Open Design Pricing。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：open-design.ai/zh/pricing/……部分档位订阅甚至有 7 天甚至 30 天……</summary>
<p class="ai-prompt-body">https://open-design.ai/zh/pricing/ AI用这一个页面的内容来做一下处理：它的部分档位订阅甚至有7天甚至30天。部分模型的无限量使用虽然会限流。而且部分视频生成模型和图片生成模型它是不开源的。也是做一个SVG的一图流。</p>
</details>

毕竟绝大多数人实际上还在面临抽卡的问题，哪怕是大语言模型也在抽卡，相当多的token其实是被浪费了的。而且最重要的一点是，很多人没有意识到什么是缓存命中。有些人可能完全不理解大语言模型调用的本质：你永远在和模型进行一次的对话，永远是一次性对话，你每次都要带着前文的所有内容再返回给模型，所以说这就叫做一次对话。他们不理解缓存命中的意义。无脑拉大上下文不做工作流优化，其实在AI时代你把AI说得这么便宜，但是很多人又不愿意舍得钱去试错，导致绝大多数人其实根本没办法总结出一个有效的使用工具，就是看谁牛逼谁好用。更重要在于，AI产生的垃圾更是一大堆。每个人的实际工况以及需求不同，对AI的理解及掌握不同，最后产出的效果天差地别，每个人的工作环境甚至是电脑上的软件环境都有很大差异。

所以对模型厂商来讲，他们可能赚钱了，大部分使用模型进行工作的人也许真的没办法提好速。毕竟原本一个大模块开发可能要30个天左右，现在模型一个小时写完了，我剩下的时间干嘛呢？一天工作8小时，第一个小时模型写完东西了，剩余7个小时和模型逐步逐步排错。好，我一天干完30天的活，然后还做了大量的判断，一天的时间就判断了更多的模块。精力累，第二天又会紧跟着新的工作。每次工具变了，说实话，开发流程进度工作都会有一段时间的阵痛期，只是我们不知道这段时间要过渡多久。所以怎么利用AI继续code review又是个问题，不过最大的问题还是你的老板愿意不愿意给你报销这个token费用。

## 四、信息爆炸

互联网时代爆发后，大量的信息充斥互联网，人们的精力在逐步逐步地消退。现在很多人沉迷于短视频，又有多少人能够静下心来看完一本书、学完一个技能呢？新的学习方法、新的注意力分配形式，也是这一段阵痛期需要适应以及发现的。至于学校里教的东西评测标准是什么，以及评测方法好不好，还有企业的需求这件事情，我们也讨论不了。每天在互联网上冲浪，一方面是乱七八糟生成的AI短视频、AI信息，今天这个爆炸，那个爆炸，很多人其实就怯懦了，不愿意去尝试一些东西。这个怯懦的点情有可原，因为不是所有人都有精力分配在各种试错上。这还是回到试错的问题上，在各种信息良莠不齐的情况下，谁能够把这个东西试错、解决、验证，仍然会消耗很多人的精力。

厂商们在推出personal agent，其实在一定程度上，一方面他们要赚钱，另外一方面是时候该给每个人配一个机器助理来解决更多的问题。Agent的推出其实还是比较重要的。你想想，大模型厂商的服务器其实利用率是不完善的，大部分时候CPU还有部分内存其实是没有人在用的。那么把这部分捅出来，还有部分硬盘捅出来，那其实能够进一步提高他们的闲置利用率的。毕竟现在大量的GPU承担了CPU的任务，高性能计算普遍建立在GPU集群上。CPU能干的事情虽然很多，但是在部分事情上效率确实没有GPU好。那么CPU现在的工作，或者说早期遗留下了大量多线程的CPU计算，是闲置下来了。国内其实这个现象更明显，早期建的各种超算中心几乎都是CPU为主导。

个人助理的应用其实就是AI消化垃圾吧，AI消化AI生成的垃圾。然后再把揉碎的垃圾找到关键的信息，再喂给人类，过滤一层信息。毕竟确实互联网上多了给人的一种感觉就是头脑发胀，各种信息矛盾对立冲突，沮丧负面的积极的都有。但是平台算法又经常性地推一些令人焦虑的视频以及令人感兴趣的视频，一方面把人困在信息茧房中。但是我们这个章节是信息爆炸，你哪怕在茧房里边，你一天要经历的信息仍然是非常疯狂的。对于很多不在信息茧房里的人来说，每天要涉及的信息就会更庞大。

现在很多人说实话看视频都是快进加倍速，视频平台也少见的普遍推广出了长按模式下是3倍速。所有人都想快进获得他自己最感兴趣的地方，这种多巴胺的正面奖励，其实和一部分vibe coding一样，及时反馈过于强烈，所以现在很多二游也是这个现象：一个东西推出了一个新的世界观和一套新的说辞，那么第二个游戏要是再用类似的哲学思想以及表述形式，那会给人强烈的不满。初看的时候看见这个游戏深度地使用了某些哲学思想以及表达形式，那么再看的时候就会觉得平平无奇，创新变成了一个更加稀缺的事情。或者说在信息爆炸的现在，看到一点超脱意料之外的信息是个稀缺的事情。

近期实际上有些信息爆出，部分生物科技公司在他们自己内部使用的AI agent平台，连自己人的内部评估甚至使用都没有进行。内部员工更愿意去用传统的coding agent工具。传统的agent很多时候立这么多的信息，根本没有办法让人或公司做出一个更准确的决策。很多时候就是为了agent而agent，重复造轮子。每天在视频平台上经常能看到“今天我做了一个什么架构”、“明天他又发明了一个什么架构”，但是回过头来去GitHub上搜一搜，会发现好多东西都是已经有的。

其实在某一点上是比较悲观的，如果你混DeepSeek的harness社区，你会发现今天这个在养鱼，那个说：“我给大肥鱼提供了真正的情感能力，提供了真正的生动性的能力，让它真正拥有了自我，让它真正拥有了灵魂。”结果呢，你要是细细数一数框架，会发现还不如早些时候的一些 <span class="ai-fix"><span class="ai-fix-original">agent 框架，比如说 AIRI 之类的项目。</span><span class="ai-fix-note">AIRI 不是 coding-agent 框架，而是自托管的 AI companion / runtime：实时语音、Live2D/VRM、Minecraft / Factorio，Web / macOS / Windows。它和 coding harness 解决的不是同一个问题。</span></span>很多人其实不懂数据库怎么用。很多人甚至对外公开的一些商业项目，他居然在用SQLite，说自己做了一个企业级的什么什么，然后最后用的一些技术手段各种并发瓶颈。甚至是安全性能的考量确实，最可怜的一点在于，他居然用的是Python。对于企业使用来说，你最起码用一个高性能的安全语言。Python最大的问题还是供应链攻击以及性能低下。

<figure class="article-figure">
<table>
<thead><tr><th>维度</th><th>AIRI（moeru-ai/airi）</th></tr></thead>
<tbody>
<tr><td>定位</td><td>自托管的 AI companion / agent runtime，不是 coding-agent 框架</td></tr>
<tr><td>能力</td><td>实时语音、Live2D / VRM、Minecraft / Factorio 等环境交互</td></tr>
<tr><td>平台</td><td>Web / macOS / Windows</td></tr>
<tr><td>参照</td><td>开源版 Neuro-sama / Grok Companion 方向的“有灵魂的容器”</td></tr>
<tr><td>边界</td><td>它解决陪伴与角色运行时；不负责仓库、diff、CI 那套 coding harness</td></tr>
</tbody>
</table>
<figcaption>AIRI 一页纸 <span class="ai-generated">AI 整理</span>：它不是“还不如”的 coding agent 框架，而是另一类产品。来源：<a href="https://github.com/moeru-ai/airi">moeru-ai/airi</a>。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：Agent 读到这一段的时候，在这里加一个一图流介绍这个 AIRI 的项目。</summary>
<p class="ai-prompt-body">Agent读到这一段的时候，在这里加一个一图流介绍这个Airi的项目。</p>
</details>

不过我觉得其实和模型厂商是有点关联的。DeepSeek在发布DeepSeek V4.1 Flash的时候就说“许愿式编程”，当然对大多数人来说是说是许愿式的，他们脑海中的编程可能非常的复杂。虽然AI让很多人都能够体验到编程的乐趣，实际上其实是及时反馈的多巴胺在作祟。还是回到之前的，他们无法在这么多的信息当中判断到他们哪些信息该学习、该了解、该在一开始的时候就和AI沟通商量。上前沿模型也会犯这个问题，你对他许愿的时候，他也有考量不周全的问题。或者说其实就跟老板对员工一样，现在老板对员工其实都缺乏了一定的能力，很多时候老板确实跟许愿式员工执行一样。

## 五、指挥和许愿

<figure class="article-figure">
<svg viewBox="0 0 1100 740" role="img" aria-label="正经指挥与许愿式领导的对比">
  <style>
    .fig-cmd { --fg: hsl(var(--foreground)); --dim: hsl(var(--muted-foreground)); --line: hsl(var(--border)); --card: hsl(var(--muted)); --acc: hsl(var(--primary)); --warn: hsl(var(--ai-fix)); --gold: hsl(38 92% 50%); }
    .fig-cmd text { font-family: inherit; }
    .fig-cmd .panel { fill: hsl(var(--muted) / 0.35); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .fig-cmd .ok { stroke: hsl(var(--primary) / 0.7); }
    .fig-cmd .bad { stroke: hsl(var(--ai-fix) / 0.7); }
    .fig-cmd .title { fill: hsl(var(--foreground)); font-size: 24px; font-weight: 800; }
    .fig-cmd .sub { fill: hsl(var(--muted-foreground)); font-size: 15px; }
    .fig-cmd .h { fill: hsl(var(--foreground)); font-size: 19px; font-weight: 700; }
    .fig-cmd .t { fill: hsl(var(--muted-foreground)); font-size: 15px; }
    .fig-cmd .acc { fill: hsl(var(--primary)); }
    .fig-cmd .warn { fill: hsl(var(--ai-fix)); }
    .fig-cmd .gold { fill: hsl(38 92% 50%); }
    .fig-cmd .map { fill: hsl(var(--muted) / 0.55); stroke: hsl(var(--border)); }
    .fig-cmd .box { fill: hsl(var(--ai-fix) / 0.06); stroke: hsl(var(--ai-fix) / 0.5); }
  </style>
  <g class="fig-cmd">
    <text x="28" y="38" class="title">当领导把“战术指挥”理解成“许愿”</text>
    <text x="28" y="64" class="sub">CS:GO / Dust2 默认夹 A：一眼看懂谁干什么。</text>
    <rect x="28" y="88" width="510" height="560" rx="14" class="panel ok" />
    <text x="52" y="122" class="h acc">正经指挥：战术板</text>
    <rect x="52" y="144" width="462" height="170" rx="10" class="map" />
    <rect x="380" y="162" width="110" height="62" rx="8" fill="hsl(var(--primary) / 0.16)" stroke="hsl(var(--primary) / 0.6)" />
    <text x="435" y="200" text-anchor="middle" class="h acc">A 点</text>
    <rect x="76" y="254" width="92" height="44" rx="8" fill="hsl(38 92% 50% / 0.12)" stroke="hsl(38 92% 50% / 0.55)" />
    <text x="122" y="282" text-anchor="middle" class="h gold">B 区</text>
    <rect x="250" y="162" width="44" height="150" rx="8" fill="hsl(var(--muted) / 0.7)" stroke="hsl(var(--border))" />
    <text x="272" y="242" text-anchor="middle" class="t">中</text>
    <path d="M168 270 L380 190" stroke="hsl(var(--primary) / 0.7)" stroke-width="3" stroke-dasharray="7 5" />
    <text x="245" y="218" class="t acc">A 大</text>
    <path d="M294 200 L370 200" stroke="hsl(var(--primary) / 0.8)" stroke-width="2.5" marker-end="url(#cmdArrow)" />
    <path d="M168 250 L240 230" stroke="hsl(38 92% 50% / 0.65)" stroke-width="2.5" stroke-dasharray="4 4" />
    <text x="176" y="238" class="t gold">佯攻</text>
    <text x="52" y="352" class="h">分工与协同</text>
    <text x="52" y="382" class="t">• A 大：突破手 + 补枪手，先烟后闪</text>
    <text x="52" y="410" class="t">• 中路：控中夹 A，盯警家 / 短箱</text>
    <text x="52" y="438" class="t">• B 区：1 人佯攻牵制，别真送</text>
    <text x="52" y="466" class="t">• 自由人：断后看屁股，防绕后</text>
    <text x="52" y="494" class="t">• 道具：A 大烟、过点闪、警家烟</text>
    <text x="52" y="522" class="t">• 节点：1:30 控中，1:00 爆 A</text>
    <text x="52" y="550" class="t">• 异常：遇狙先报，不硬冲</text>
    <rect x="562" y="88" width="510" height="560" rx="14" class="panel bad" />
    <text x="586" y="122" class="h warn">许愿式领导：我只说目标</text>
    <rect x="586" y="144" width="462" height="94" rx="12" class="box" />
    <text x="817" y="182" text-anchor="middle" class="h warn">15:00 前拿下 A 点。</text>
    <text x="817" y="210" text-anchor="middle" class="t">怎么打？不说。谁去？你看着办。</text>
    <text x="586" y="278" class="h">员工想问：</text>
    <text x="586" y="310" class="t">谁突破？</text>
    <text x="790" y="310" class="t">谁补枪？</text>
    <text x="586" y="340" class="t">谁给闪？</text>
    <text x="790" y="340" class="t">谁断后？</text>
    <text x="586" y="370" class="t">经济呢？</text>
    <text x="790" y="370" class="t">对面几个？</text>
    <text x="586" y="400" class="t">B 区佯攻吗？</text>
    <text x="790" y="400" class="t">异常找谁？</text>
    <rect x="586" y="434" width="462" height="80" rx="12" class="box" />
    <text x="817" y="466" text-anchor="middle" class="h warn">“别问，执行。我只看结果。”</text>
    <text x="817" y="494" text-anchor="middle" class="t">—— 然后把“怎么打”全甩给员工</text>
    <text x="586" y="552" class="h gold">结果：</text>
    <text x="586" y="582" class="t">赢了：领导指挥有方</text>
    <text x="586" y="610" class="t">输了：执行力不行</text>
    <rect x="28" y="674" width="1044" height="42" rx="10" fill="hsl(38 92% 50% / 0.08)" stroke="hsl(38 92% 50% / 0.5)" />
    <text x="550" y="700" text-anchor="middle" class="h">指挥意图 ≠ 手把手教；但至少要有：目标 / 边界 / 资源 / 协同 / 节点 / 验收</text>
  </g>
</svg>
<figcaption>图 1 · 指挥与许愿 <span class="ai-generated">AI 重绘</span>：原图由 DeepSeek 网页版生成，模型 DeepSeek V4.1 Flash；重绘改为跟随站点主题。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">原图</span> 查看作者提供的原图（DeepSeek V4.1 Flash 生成）</summary>
<p class="ai-prompt-body"><img src="/blog-assets/2026-12-12/command-vs-wish-original.svg" alt="作者原图：当领导把战术指挥理解成许愿" loading="lazy" /></p>
</details>

<figure class="article-figure">
<svg viewBox="0 0 1100 740" role="img" aria-label="Spirit 的一页纸与普通领导的厚书对比">
  <style>
    .fig-book { --fg: hsl(var(--foreground)); --dim: hsl(var(--muted-foreground)); --line: hsl(var(--border)); --card: hsl(var(--muted)); --acc: hsl(var(--primary)); --warn: hsl(var(--ai-fix)); --gold: hsl(38 92% 50%); }
    .fig-book text { font-family: inherit; }
    .fig-book .panel { fill: hsl(var(--muted) / 0.35); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .fig-book .ok { stroke: hsl(var(--primary) / 0.7); }
    .fig-book .neutral { stroke: hsl(var(--border)); }
    .fig-book .title { fill: hsl(var(--foreground)); font-size: 24px; font-weight: 800; }
    .fig-book .sub { fill: hsl(var(--muted-foreground)); font-size: 15px; }
    .fig-book .h { fill: hsl(var(--foreground)); font-size: 19px; font-weight: 700; }
    .fig-book .t { fill: hsl(var(--muted-foreground)); font-size: 15px; }
    .fig-book .acc { fill: hsl(var(--primary)); }
    .fig-book .warn { fill: hsl(var(--ai-fix)); }
    .fig-book .gold { fill: hsl(38 92% 50%); }
    .fig-book .paper { fill: hsl(38 92% 50% / 0.08); stroke: hsl(38 92% 50% / 0.55); }
    .fig-book .book { fill: hsl(38 92% 50% / 0.1); stroke: hsl(38 92% 50% / 0.45); }
  </style>
  <g class="fig-book">
    <text x="28" y="38" class="title">许愿式管理的终极形态：一页纸，一个 donk，剩下全靠命</text>
    <text x="28" y="64" class="sub">梗：IEM 科隆 Major 2026，Spirit 的“青蛙教练”与一页战术。</text>
    <rect x="28" y="88" width="510" height="560" rx="14" class="panel ok" />
    <text x="52" y="122" class="h acc">Spirit / 青蛙教练：一页纸</text>
    <g transform="translate(200,160)">
      <ellipse cx="85" cy="96" rx="62" ry="50" fill="hsl(var(--primary) / 0.14)" stroke="hsl(var(--primary) / 0.6)" stroke-width="2.5" />
      <circle cx="58" cy="52" r="20" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary) / 0.6)" stroke-width="2" />
      <circle cx="112" cy="52" r="20" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary) / 0.6)" stroke-width="2" />
      <circle cx="58" cy="52" r="7" fill="hsl(var(--foreground))" />
      <circle cx="112" cy="52" r="7" fill="hsl(var(--foreground))" />
      <path d="M66 112 Q85 128 104 112" stroke="hsl(var(--primary) / 0.8)" stroke-width="2.5" fill="none" />
      <path d="M20 52 Q85 -18 150 52" stroke="hsl(var(--muted-foreground) / 0.6)" stroke-width="4" fill="none" />
      <rect x="10" y="42" width="14" height="22" rx="5" fill="hsl(var(--muted-foreground) / 0.6)" />
      <rect x="146" y="42" width="14" height="22" rx="5" fill="hsl(var(--muted-foreground) / 0.6)" />
    </g>
    <text x="285" y="340" text-anchor="middle" class="t">蛙蛙 / Jab Jabich</text>
    <rect x="120" y="368" width="330" height="116" rx="8" class="paper" />
    <text x="285" y="398" text-anchor="middle" class="h gold">战术纸（仅一页）</text>
    <line x1="150" y1="416" x2="420" y2="416" stroke="hsl(var(--border))" stroke-width="1.5" />
    <text x="166" y="452" class="h">1. Rush B</text>
    <text x="166" y="478" class="h">2. donk go kill</text>
    <text x="52" y="530" class="h">结果：</text>
    <text x="52" y="560" class="t">• 无教练连胜，青蛙胜率“100%”</text>
    <text x="52" y="588" class="t">• 不是因为管理科学，是因为 donk 是 donk</text>
    <text x="52" y="616" class="t warn">⚠ 普通团队照搬 = 纯许愿</text>
    <rect x="562" y="88" width="510" height="560" rx="14" class="panel neutral" />
    <text x="586" y="122" class="h">其他教练 / 领导：一本厚书</text>
    <g transform="translate(690,160)">
      <rect x="0" y="0" width="230" height="260" rx="8" class="book" />
      <rect x="14" y="16" width="202" height="228" rx="4" fill="hsl(var(--muted) / 0.6)" stroke="hsl(var(--border))" />
      <line x1="34" y1="52" x2="196" y2="52" stroke="hsl(var(--border))" stroke-width="1.5" />
      <line x1="34" y1="82" x2="196" y2="82" stroke="hsl(var(--border))" stroke-width="1.5" />
      <line x1="34" y1="112" x2="196" y2="112" stroke="hsl(var(--border))" stroke-width="1.5" />
      <line x1="34" y1="142" x2="196" y2="142" stroke="hsl(var(--border))" stroke-width="1.5" />
      <line x1="34" y1="172" x2="196" y2="172" stroke="hsl(var(--border))" stroke-width="1.5" />
      <line x1="34" y1="202" x2="196" y2="202" stroke="hsl(var(--border))" stroke-width="1.5" />
    </g>
    <text x="805" y="448" text-anchor="middle" class="t">复杂战术 / 流程 / 模块 / 接口</text>
    <text x="586" y="502" class="h">问题不是厚书没用，是：</text>
    <text x="586" y="532" class="t">• 给厚书，员工至少知道怎么打</text>
    <text x="586" y="560" class="t">• 给“许愿”，员工只能猜，猜错背锅</text>
    <text x="586" y="590" class="t warn">Spirit 的一页纸能赢，是因为纸后面站着 donk。</text>
    <rect x="28" y="674" width="1044" height="42" rx="10" fill="hsl(var(--ai-fix) / 0.06)" stroke="hsl(var(--ai-fix) / 0.45)" />
    <text x="550" y="700" text-anchor="middle" class="h">你领导不是 Spirit，你也不是 donk。</text>
  </g>
</svg>
<figcaption>图 2 · 一页纸与厚书 <span class="ai-generated">AI 重绘</span>：原图由 DeepSeek 网页版生成，模型 DeepSeek V4.1 Flash；重绘改为跟随站点主题。</figcaption>
</figure>

<details class="ai-prompt">
<summary><span class="ai-chip">原图</span> 查看作者提供的原图（DeepSeek V4.1 Flash 生成）</summary>
<p class="ai-prompt-body"><img src="/blog-assets/2026-12-12/one-page-vs-book-original.svg" alt="作者原图：一页纸、一个 donk，剩下全靠命" loading="lazy" /></p>
</details>

<details class="ai-prompt">
<summary><span class="ai-chip">AI</span> 原始提示词：这里插入 2 张图，如果可以的话……</summary>
<p class="ai-prompt-body">这里插入2张图，如果可以的话，你可以把这2个SVG画得更细致一点，同时用下拉菜单的形式保留我给的原图，并标注原图是我利用DeepSeek网页版生成的，模型是DeepSeek V4.1 Flash。</p>
</details>

绝大多数人在做指挥和许愿式编程的时候，其实更接近于Donk那版,2件事Rush B，然后donk go kill。不是所有员工手下的模型都能够做到兜底，没有那么多洞可，当然其实更多的是上层和下层执行面无法意料到的一点。很多时候，比如说近期的裁员，裁掉的普遍是底层干事的那一批人。干事谁都可以干，实习生可以干，老员工可以干，但是中间管理层很少会被裁。为什么？因为最上层需要下一层能够向上管理的同时，还能够说人话。底层的技术人员讲技术，可能上面一点都不带听的。那么把一堆技术人集合起来，做实际底层干技术的那一群人，三个臭皮匠至少凑出了，半个诸葛亮吧。所以说更多的时候，下面执行得过于顺畅，上面完全不知道下面到底遇到了什么瓶颈和困难，以为自己手下的是DONK。至少要知道手下是什么货色，要了解很多人用AI编程或者做事情的时候也是这样，一点都不细致。所以为什么说，这个小红书上“今天我分享一个好用的提示词，明天我分享一个好看的提示词，这个东西能够让你变得更什么什么样，让你用AI更轻松什么什么的”？

把话说清楚，这里又又又回到了上面提到的信息的问题。如果你完全不知道一这个东西它是怎么跑起来的，就是对AI瞎说“我要一个那个”，AI不是神。虽然后面可能真的有AI能够帮人考虑到方方面面，但是换到人类世界上来讲，AI真的能超越人这一点是暂时无法确定，以及无法只想这件事情。在现实里的三省六部制的人类管理体系当中也是类似的。所以职业经理人和技术转管理的管理层之间的理解差异会更有问题。职业经理人该做的，技术管理员可能不认可；但是技术管理员懂得技术，职业经理人又不一定完全知晓。两边都只能站在自己的经验以及知识上去做一些管理和判断。

例如一些家族企业，家族企业让自己的小儿子来经营，先到部门里边从普通员工做起，以销售场景慢慢做到管理层。那么公司引入职业经理人来把关来看，那他就要和公司内部的领导层来对着干，因为两边的需求和视野是不一致的：一方面要求的是锻炼能力，另外一方面要让他把关。<!-- 作者手写：家族企业小故事（小红书段子），待补；配一张网络拓扑图。 -->

## 六、xbug

这一节留给勘误：发布后如果发现事实、数据或表述问题，按“日期 / 原文位置 / 更正”追加；保留原文时间戳，不悄悄改旧文。

| 日期 | 位置 | 更正 |
| --- | --- | --- |
| 2026-12-12 | 全文 | 本次升级记录见文末；正文中的事实校订已用 AI 标注。 |

<!-- 作者按：后续勘误条目由作者补写。 -->

## 附：本次升级记录（2026-12-12）

<span class="ai-generated">AI 整理</span> 本次升级把事实校订、数据图表和原始提示词都留在正文里；作者原声保留，不把文章改成 AI 综述。

| 位置 | 升级内容 | 依据 / 备注 |
| --- | --- | --- |
| 〇、矛盾 | 时间线改为 12-12；Astra 12-11；Qwen-SVG 12-10 | OpenAI / Qwen 官方发布 |
| 〇、矛盾 | DeepSeek 改为“计划 2027 年 2 月上旬递交科创板申请，目标约 2500 亿美元（约 1.67 万亿元）” | Reuters / Bloomberg 2026-12-10 |
| 〇、矛盾 | 把“GPT-6.3 Ultra 音画同步生成”标为无官方依据；改为 Astra 的原生音视频理解 + 视频/动画生成 | OpenAI GPT-6.3 Astra 发布页 |
| 〇、矛盾 | Qwen-SVG 改为“技术方案/样例，一份 SVG 表达图像/视频/文字/音频；音频是余弦系数编码” | Qwen-SVG GitHub |
| 一、课程 | 新增 AI 评议：教材滞后是采购/审稿/工具版本错位 | AI 评议，原始提示词已归档 |
| 二、八股 | 新增“三分法”论证地图；原文保留，放入下拉 | 原文不删，只改呈现 |
| 二、八股 | Luna/Sol 说法标为传闻；GPT-120B-OSS → gpt-oss-120b；Qwen3.8 Flash 写法修正 | OpenAI 模型页 / 原文核对 |
| 三、WORK | 新增 Orca → OpenKodo Code 一图流；OpenKodo 订阅价格 | 两个项目 README / Pricing |
| 三、WORK | 新增 OpenCode 周 token 图：V4 Flash 107T → V4.1 Flash 206T；12/1–12/11 日均 30.5T | OpenCode Data 2026-12-12 |
| 三、WORK | 自托管流量 56% → 54%（另有 44% 口径） | OpenCode 2026-11-19 |
| 三、WORK | 补正 Pi 团队自己的订阅：Earendil 的 Radius，$15–$195/月；pi.dev 顶部 banner 链到 radius.earendil.com/pricing | Pi 首页 / Radius Pricing / Earendil 公告 |
| 三、WORK | 修正 Open Design“7/30 天订阅”说法：四档月付/年付，7 天只是请求估算窗口 | Open Design Pricing |
| 四、信息爆炸 | AIRI 一页纸：它是 companion/runtime，不是 coding-agent 框架 | moeru-ai/airi |
| 五、指挥和许愿 | 两张 SVG 重绘为跟随站点主题；原图放入下拉菜单，标注 DeepSeek V4.1 Flash | 作者原图 + AI 重绘 |
| 全文 | AI 校订标记升级：原文划线 + AI 胶囊；每个 AI 任务下方保留原始提示词摘要 | 本次样式升级 |
| 全文 | AI 校订卡片后的逗号/句号移入原文，消除行首标点；卡片改为可读块 | 本次排版修正 |
| 六、xbug | 建立勘误表格式，后续按日期追加 | 作者后续手写 |

> 参考：
> - DeepSeek IPO：<https://www.bloomberg.com/news/articles/2026-12-10/deepseek-plans-ipo-at-250-billion-valuation-reuters-reports>；中文估值换算：<https://www.21jingji.com/article/20261210/herald/854ea2af1309f342cff50fd04ea5a90a.html>
> - GPT-6.3 Astra：<https://openai.com/index/introducing-gpt-6-3-astra/>；模型页：<https://developers.openai.com/api/docs/models/gpt-6.3-astra>
> - Qwen-SVG：<https://github.com/QwenLM/Qwen-SVG>；发布帖：<https://x.com/Alibaba_Qwen/status/2130971078004724007>
> - OpenCode Data：<https://opencode.ai/data/>
> - Pi 首页（顶部 Radius banner）：<https://pi.dev/>；Radius Pricing：<https://radius.earendil.com/pricing>；Earendil 公告：<https://earendil.com/posts/radius/>；Pi 外部订阅文档：<https://docs.pi.dev/latest/subscriptions>
> - Open Design Pricing：<https://open-design.ai/zh/pricing/>
> - Orca：<https://github.com/StablyAI/orca>；OpenKodo Code：<https://github.com/OpenKodo/openkodo>；OpenKodo Pricing：<https://openkodo.ai/pricing>
> - AIRI：<https://github.com/moeru-ai/airi>
> - Stack Overflow 2026 AI 数据：<https://survey.stackoverflow.co/2026/ai/data>；Stepstone 2026：<https://www.thestepstonegroup.com/english/newsroom/press-releases/fear-of-becoming-obsolete-more-than-one-in-three-employees-worry-that-ai-could-make-their-jobs-obsolete>
> - MIT CSAIL Weight-Space Programming（2026-11-02）：<https://venturebeat.com/technology/like-gene-editing-for-neural-networks-mit-researchers-used-gpt-6-astra-to-edit-qwens-open-weights-directly-boosting-math-performance>
