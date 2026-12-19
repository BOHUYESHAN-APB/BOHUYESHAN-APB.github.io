---
title: 一人公司、token 中转站与孵化器：AI 中间商的三种生意
description: 企业不想养人，个人注册 OPC；OPC 卖便宜 token、占孵化器工位、打代理人竞赛；DeepSeek 的 Infra 派与竞赛派之争，也是同一件事的另一面。
publishDate: 2026-12-13
authorship: ai-written
tags: [职场, 技术拆解, 大模型]
draft: false
---

> 本文整理自 2026-12-13 的多段补充对话。DeepSeek 内部路线之争为网传，未获官方确认；token 中转站的利润与孵化器条款来自作者个人经历和观察，不构成操作建议。

## 〇、GPT-6.3 之后，谁在卖 token

12 月 11 日，OpenAI 发布 GPT-6.3 Astra。第二天，我写了《矛盾、八股与许愿》，里面提到 OPC 是“贱卖 token”的一种形式——贱卖国外的 token。

那篇文章的重点是评价系统，不是生意。但有一个角色没展开：**当模型越来越强，卖模型的人未必最赚钱，卖 token 的中间商反而可能最赚钱。**

这不是因为中间商技术更强，而是因为中间商掌握了一种成本结构：不养团队、不建机房、不承诺长期 HC，只做价差。企业下行的时候，这种结构比“招一个人”更合身。

所以这篇单独写 OPC、token 中转站和孵化器。它们看起来是三个东西，其实是同一条产业链上的三个收费口。

## 一、OPC 不是一个人的公司，是一种成本结构

OPC 是 one person company，一人公司。但它的关键不在“一个人”，在“一个人可以随时停”。

企业为什么愿意把活给 OPC？不是因为 OPC 更专业，而是因为：

- 不用交社保、公积金、长期合同；
- 不用给工位、电脑、工牌、团建；
- 有项目就买，没项目就停；
- 出问题按合同结算，不进入正式组织。

这和前面说的“企业宁愿相信一个本科生开出来的 OPC，也不愿招这个本科生”是同一件事。不是那个本科生突然变强了，是 OPC 的成本结构更符合下行期：需要时买，不需要时停；不用培养，不用长期养。

企业不是不知道 OPC 的质量参差。它只是算过账：**招一个人的固定成本，比买一个项目贵。**

再往下还有一层：企业裁部门，很多时候也不是因为“AI 已经能替代”，而是因为“这个部门该不该继续存在”本身没想清楚。AI 只是给了一个更便宜的理由，让“先砍掉再说”显得顺理成章。

很多公司允许员工用 AI，但不一定报销；就算报销，专门设一个 AI 部门，对大多数公司也太重。绝大多数还在观望：不反对用，但不愿意为“用 AI”重新搭一套组织。它们更愿意把活拆成项目，外包给 OPC。说到底，还是成本和消费下行。

<figure class="article-figure">
<svg viewBox="0 0 900 280" role="img" aria-label="企业、OPC 与三条现金流的关系图">
  <style>
    .fig-opc text { font-family: inherit; }
    .fig-opc .box { fill: hsl(var(--muted) / 0.4); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .fig-opc .hot { fill: hsl(var(--primary) / 0.08); stroke: hsl(var(--primary) / 0.5); stroke-width: 1.5; }
    .fig-opc .t { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .fig-opc .d { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .fig-opc .arrow { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 1.5; fill: none; }
    .fig-opc .tag { fill: hsl(var(--ai-fix)); font-size: 11px; font-weight: 700; }
  </style>
  <g class="fig-opc">
    <text x="24" y="26" class="t">OPC 不是“一个人的公司”，是一个成本结构</text>
    <text x="24" y="46" class="d">企业买项目，OPC 卖交付；中间商从三条缝里收费。</text>
    <rect x="24" y="84" width="200" height="92" rx="10" class="box" />
    <text x="44" y="112" class="t">企业项目</text>
    <text x="44" y="136" class="d">不想养人 / 不想建部门</text>
    <text x="44" y="156" class="d">按单结算</text>
    <rect x="284" y="84" width="180" height="92" rx="10" class="hot" />
    <text x="304" y="112" class="t">OPC</text>
    <text x="304" y="136" class="d">一个人 / 一个主体</text>
    <text x="304" y="156" class="d">可随时停</text>
    <rect x="520" y="40" width="340" height="44" rx="8" class="box" />
    <text x="540" y="68" class="t">token 价差</text>
    <text x="756" y="68" class="d">贱卖 / 套利</text>
    <rect x="520" y="108" width="340" height="44" rx="8" class="box" />
    <text x="540" y="136" class="t">孵化器工位 / 地址</text>
    <text x="756" y="136" class="d">租金 / 补贴 / 股权</text>
    <rect x="520" y="176" width="340" height="44" rx="8" class="box" />
    <text x="540" y="204" class="t">竞赛 / 一等奖信号</text>
    <text x="756" y="204" class="d">包装 / 代理人战争</text>
    <path d="M224 130 L284 130" class="arrow" marker-end="url(#opcArrow)" />
    <path d="M464 118 L520 62" class="arrow" />
    <path d="M464 130 L520 130" class="arrow" />
    <path d="M464 142 L520 198" class="arrow" />
    <defs>
      <marker id="opcArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.55)" />
      </marker>
    </defs>
    <text x="24" y="250" class="tag">固定成本 ↓</text>
    <text x="112" y="250" class="d">不等于价值 ↑；它只是更适合下行期的账本。</text>
  </g>
</svg>
<figcaption>图 1 · OPC 的三条现金流 <span class="ai-generated">AI 绘制</span>：企业不养人，OPC 接项目，再从 token、工位和竞赛信号里找收入。</figcaption>
</figure>

## 二、token 中转站：利润远高于 300%

我自己开过中转站，所以这件事不是听来的。

中转站的生意很简单：一边接海外的模型额度，一边按国内用户习惯的方式卖出去。中间的价格差、汇率差、补贴差、试用额度差，叠在一起，利润可以远高于 300%。

那句被引用烂了的话，完整版大意是：“有 50% 的利润，它就铤而走险；有 100% 的利润，它就敢践踏一切人间法律；有 300% 的利润，它就敢犯任何罪行，甚至冒绞首的危险。” 中转站的利润比这还高，所以它从来不缺人做。中文叫“杀头的买卖有人做，赔本的买卖没人做”，英文叫 “high risk, high reward”——翻译成大白话：只要价差够大，总有人愿意把风险当成本。

这里不展开具体操作，也不建议任何人去做灰产。只说结构：

- 它卖的不是模型能力，是**价差**；
- 它不需要训练模型，只需要找到更便宜的入口；
- 它的风险不在技术，在合规、封号和现金流；
- 它的客户不是“不懂 AI 的人”，很多是知道官方价格、但愿意为便宜和方便买单的人。

GPT-6.3 这种旗舰模型发布，对中转站是利好：模型越强，需求越大；需求越大，价差越有空间。但中转站本身不创造模型，它只是把“模型很贵”这件事，做成了一个可以倒卖的生意。

正规订阅和灰产中转站的区别，不在“有没有价差”，在“价差是否透明、额度是否合规、服务是否可持续”。很多 OPC 卡在中间：比个人用户懂行，比正规服务便宜，比灰产安全一点，但也仅此而已。

## 三、孵化器：工位、会议室与“被孵化”的成本

企业不想养人，但 OPC 也不是真的“一个人就能干”。

你要见甲方，不能永远线上开会；你要谈项目，总得有一个线下会议室；你要打印合同、放样品、接待客户，总得有一个地址。于是 OPC 需要：

- 办公场地；
- 会议室；
- 工位；
- 打印机、水机、网络；
- 打扫卫生、前台、门禁。

这些成本，单个 OPC 承担不起，也不值得承担。孵化器出现，就是把这些成本打包，再卖给 OPC。

所以企业积极处理 OPC，不只是因为“支持创业”。OPC 能带动一条很具体的产业链：**办公场地、会议室、工位、设备、物业、保洁、注册地址、代账、政策申报。** 公司不愿意开的成本，被一群 OPC 勉勉强强凑出来，又变成了一套新的维护成本和维护费。

今年下半年，我把自己的个体工商户注销了。但直到现在，我仍然能收到很多 OPC 孵化单位的电话：

- 有的是纯粹催业绩，问有没有意向；
- 有的是直接骚扰；
- 有的是愿意提供地点、认真孵化，然后仔细谈资金和分成；
- 有的条款很诡异，附加条件、股权分红、指定办公场所，一项比一项恶心。

绝大多数无一例外，要求你去他们指定的线下办公场所。不是因为你真的需要那个工位，而是因为**工位本身就是他们的收入。**

这就是 OPC 的另一面：它被包装成“自由”“轻资产”“一个人也能创业”，但真正赚钱的，往往是卖工位、卖地址、卖注册服务、卖补贴申报的人。羊毛出在羊身上：工位、地址、代账、申报，最后都要 OPC 自己买单。

## 四、竞赛：一等奖的通货膨胀

OPC 还需要信号。竞赛就是最便宜的信号之一。

但现在，很多企业看到“某某创新创业比赛一等奖”，已经有点一抽一抽的。不是一等奖不值钱，是一等奖太多了，而且很多一等奖和真实能力之间的关系越来越弱。

竞赛也有“代理人战争”：资源战、指导老师战、包装战。普通学生硬卷，性价比很低。

算法类竞赛稍微好一点，因为它至少要求你真的写出东西、跑出结果，代理人战争的难度高一些。但也不是绝对：AI 已经能把很多竞赛题做得七七八八，真正能区分人的，变成了“你是不是理解为什么这么做”“你能不能在没有标准答案的时候判断”。

所以竞赛信号没有完全失效，但它正在分层：

- 低层：PPT、商业计划书、包装、关系；
- 中层：能跑通、能交付、能复现；
- 高层：能定义问题、能判断边界、能在真实约束下做取舍。

企业如果只看“一等奖”三个字，很容易招到一个只会打比赛的人；但如果它愿意看作品、看复盘、看真实交付，竞赛仍然是一个入口。

## 五、模型能力越强，OPC 越像“自证”

未发布的 Claude Opus 5.6 灰测演示，和已经发布的 GPT-6.3 Astra，展示了同一种趋势：3D 审美和建模能力在快速抬高。它们已经能把面数要求不高的二次元、二游角色做得基本准确；真实人物还差一点，但差距在缩小。

更值得注意的不是“现在能做到什么”，而是“进步速度”。今年上半年还基本做不清楚，9 月还在宣传高级前端，12 月已经能把低面数角色做得有模有样。按公开讨论里常说的口径，海外头部算力大约是国内的 10 倍——这个数字未必精确，但迭代速度的差距是真实的。

这件事对 OPC 的意义，比“模型会建模”更大。

企业为什么敢把项目交给 OPC？不只是因为便宜。OPC 只要有一两个真实客户，企业就知道：**这个人已经自己培养过自己了。** 他不需要公司再投入培训、管培、试错；他有案例，能交付，按单结算。OPC 的形式又让企业省下固定成本。模型越强，一个人能覆盖的交付面越宽，这种“自证”就越容易。

所以模型能力提升，不一定让“招人”变多；它可能让“买一个已经自证过的 OPC”变得更有吸引力。个人被模型放大，但组织仍然不想承担长期成本。**被放大的是个体产能，不是个体的议价权。**

## 六、生物：通用模型开始做 AlphaFold 的活

一份网传的社媒盘点列了 14 条“AI + 生物”的进展，数字不一定都准确，但方向值得看：

- AlphaFold Kinome 绘制了超过 1.5 亿个细胞信号开关图谱；
- Apple 的 SimpleFold2 用标准 Transformer 架构，把蛋白质、DNA 与药物分子折叠预测提速最高 10 倍；
- Orbital 从量子第一性原理出发，直接模拟蛋白质折叠；
- OpenAI 与 Ligo Biosciences 把原始冷冻电镜图像，在数小时内转成 3D 分子结构；
- 20 个 AI 智能体在 49 小时内重写了一套 GPU 物理引擎；
- Meta 开源脑科学模型、开源脑部 MRI 模型；Mandrake Bio 开放 15.8 万亿个 DNA 碱基、11 亿种蛋白质；Benchling 对 2,685 种 AI 设计的纳米抗体完成湿实验验证；开源工具把 AI 智能体接入 132 种实验室仪器；Vitrify-0 不用实验数据训练，却能吻合真实实验结果。

这些条目来自网传盘点，未附原图；具体论文和数据需要逐条核。但趋势很清楚：**通用模型 + 工具 + 自动化实验，正在把“生物专用模型”的护城河压薄。**

Claude 和 OpenAI 认真在生物上发力，也就是今年的事；如果年中就能用通用模型做 AlphaFold 该做的活，那“会调 AlphaFold”很快就不再是壁垒。

对生物信息从业者，这意味着：

- 会调模型不再稀缺；问题定义、数据质量、湿实验验证、合规、可复现结论才是；
- 纯干实验的“预测”更便宜，但生物不是纯软件，湿实验、监管和责任仍然要人；
- 一个人 + 通用模型 + 一两个客户案例，可以覆盖以前小团队的交付——这正是 OPC 自证的另一面。

<figure class="article-figure">
<svg viewBox="0 0 900 250" role="img" aria-label="生物专用模型到通用模型加验证的迁移示意图">
  <style>
    .fig-bio text { font-family: inherit; }
    .fig-bio .box { fill: hsl(var(--muted) / 0.4); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .fig-bio .hot { fill: hsl(var(--primary) / 0.08); stroke: hsl(var(--primary) / 0.5); stroke-width: 1.5; }
    .fig-bio .warn { fill: hsl(var(--ai-fix) / 0.055); stroke: hsl(var(--ai-fix) / 0.55); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .fig-bio .t { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .fig-bio .d { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .fig-bio .arrow { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 1.5; fill: none; }
  </style>
  <g class="fig-bio">
    <text x="24" y="26" class="t">生物模型的护城河，正在从“会用工具”转向“能验证结果”</text>
    <text x="24" y="46" class="d">示意图；网传盘点里的具体数字需逐条核。</text>
    <rect x="24" y="76" width="220" height="100" rx="10" class="box" />
    <text x="44" y="104" class="t">专用模型时代</text>
    <text x="44" y="130" class="d">AlphaFold / 专用结构预测</text>
    <text x="44" y="152" class="d">会调工具 = 稀缺</text>
    <rect x="326" y="76" width="250" height="100" rx="10" class="hot" />
    <text x="346" y="104" class="t">通用模型 + 工具</text>
    <text x="346" y="130" class="d">语言模型 + 结构 / 图像 / 物理</text>
    <text x="346" y="152" class="d">+ 自动化实验</text>
    <rect x="658" y="76" width="218" height="100" rx="10" class="warn" />
    <text x="678" y="104" class="t">真正的壁垒</text>
    <text x="678" y="130" class="d">湿实验 / 验证 / 合规</text>
    <text x="678" y="152" class="d">问题定义 / 责任</text>
    <path d="M244 126 L326 126" class="arrow" marker-end="url(#bioArrow)" />
    <path d="M576 126 L658 126" class="arrow" marker-end="url(#bioArrow)" />
    <defs>
      <marker id="bioArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.55)" />
      </marker>
    </defs>
    <text x="24" y="226" class="d">会调模型不稀缺；能把预测变成可复现、可验证、可负责的结论，才稀缺。</text>
  </g>
</svg>
<figcaption>图 3 · 生物模型的能力迁移 <span class="ai-generated">AI 绘制</span>：通用模型吃掉“专用工具”的活，但吃不掉湿实验、验证与责任。</figcaption>
</figure>

## 七、Astra 之后的网传暴论：稀缺的是 SOTA 和算力

> 网传观点，未附原图，仅转述大意。

网传的六条观点很粗糙，但有几条值得留下：

1. 真正稀缺的是前沿模型和背后的算力，不是“人会用 AI”。
2. 在绝大多数常规任务上，谁用 SOTA，输出都不会有显著差异；厉害的是 AI，不是敲回车的人。
3. 指望靠 SOTA 获得自己原本没有的长期竞争力，是小概率事件。
4. AI 省下的时间，应该拿去休息、生活、恋爱、发呆，而不是继续卷。
5. 别为 AI 焦虑买课；技巧很快过时，直接问 AI 怎么用。
6. 后 AI 时代，好好睡觉、吃饭、运动、与人为善，才是完整的人；有精力就多接触真人、真实生产现场、手工技艺。

这些话不能全信。

“常规任务输出差不多”在方向上是对的，但应用层还有分发、信任、验证、责任和客户关系；同样用 SOTA，有人能交付，有人只能生成一堆看起来像交付的东西。“稀缺的是算力和 SOTA”在前沿模型层面成立，但在应用层，稀缺的是**能把模型输出变成可验证结果的人**。

不过，这组暴论戳中了 OPC 的脆弱处：如果 OPC 的卖点只是“我会用 SOTA”，那这个卖点会很快消失。模型越强，会用模型的人越多；技巧越普及，价差越小。能留下来的，不是“会用 AI”，是案例、客户关系、验证能力、责任承担。

所以“AI 省下的时间拿去生活”这句话，放在个人层面是对的，放在生意层面是奢侈的。英文有句话叫 “There ain't no such thing as a free lunch”；到了生意层面，AI 省下来的时间，最后还是要拿去换现金流。你可以不卷，但房租、社保、客户账期不会因为你不卷就消失。真正能让人不卷的，不是一句“好好睡觉”，是**有可验证的交付、稳定的客户、能承担风险的现金流**。

这组暴论的价值，不是给出一套新鸡汤，而是提醒：别把“会用 AI”当成护城河。护城河可能是算力，可能是数据，可能是客户关系，可能是验证能力；但不太可能是“我知道一个别人不知道的提示词”。

## 八、DeepSeek 的 Infra 派与竞赛派（网传）

最近网上流传一个说法：DeepSeek 迟迟没有拿出下一代 V4.1 Pro，是因为内部在技术路线上有分歧。

一边是“老 Infra 派”：相信数据工程、Infra、规模化训练，用更多高质量数据和算力去突破模型上限。另一边是“新竞赛派”：很多是新招进来的算法竞赛冠军，相信更巧的算法和架构设计，用更少的算力获得更强的模型表现，降低对国内算力紧缺的依赖。

这个说法没有官方确认，只能当网传看。网传的表述也很模糊：有人说“党争”，有人说“路线之争”，有人说是“新老派系”。没有一手信源，不能当事实写。

但如果它为真，它和 OPC、竞赛、token 中转站其实是同一件事的另一面：**算力不够的时候，所有人都要在“堆资源”和“提效率”之间做选择。**

- Infra 派的选择是：既然模型能力靠规模，那就继续堆数据、堆算力、堆工程；
- 竞赛派的选择是：既然算力紧缺，那就用更巧的算法，把每一份算力榨得更干；
- 中间商的选择是：既然模型贵，那就卖价差；
- OPC 的选择是：既然企业不想养人，那就按项目卖。

<figure class="article-figure">
<svg viewBox="0 0 900 260" role="img" aria-label="DeepSeek Infra 派与竞赛派路线分歧的示意图">
  <style>
    .fig-ds text { font-family: inherit; }
    .fig-ds .box { fill: hsl(var(--muted) / 0.4); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .fig-ds .warn { fill: hsl(var(--ai-fix) / 0.055); stroke: hsl(var(--ai-fix) / 0.55); stroke-width: 1.5; stroke-dasharray: 5 4; }
    .fig-ds .t { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .fig-ds .d { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .fig-ds .red { fill: hsl(var(--ai-fix)); font-size: 11px; font-weight: 700; }
    .fig-ds .arrow { stroke: hsl(var(--muted-foreground) / 0.55); stroke-width: 1.5; fill: none; }
  </style>
  <g class="fig-ds">
    <text x="24" y="26" class="t">Infra 派 vs 竞赛派：算力约束下的两种选择</text>
    <text x="24" y="46" class="d">网传，未获官方确认；只当作路线分歧的示意图。</text>
    <rect x="24" y="76" width="280" height="112" rx="10" class="box" />
    <text x="44" y="104" class="t">老 Infra 派</text>
    <text x="44" y="130" class="d">高质量数据 / 数据工程</text>
    <text x="44" y="152" class="d">规模化训练 / 更多算力</text>
    <text x="44" y="174" class="d">用规模突破上限</text>
    <rect x="596" y="76" width="280" height="112" rx="10" class="box" />
    <text x="616" y="104" class="t">新竞赛派</text>
    <text x="616" y="130" class="d">算法 / 架构设计</text>
    <text x="616" y="152" class="d">更少算力 / 更高效率</text>
    <text x="616" y="174" class="d">用技巧绕开资源约束</text>
    <rect x="350" y="94" width="200" height="76" rx="10" class="warn" />
    <text x="370" y="122" class="t">V4.1 Pro 延期？</text>
    <text x="370" y="146" class="d">路线没谈拢</text>
    <text x="450" y="188" class="red">网传，未证实</text>
    <path d="M304 132 L350 132" class="arrow" marker-end="url(#dsArrow)" />
    <path d="M596 132 L550 132" class="arrow" marker-end="url(#dsArrow)" />
    <defs>
      <marker id="dsArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.55)" />
      </marker>
    </defs>
    <text x="24" y="236" class="d">一边继续堆资源，一边想用更巧的算法省资源；这不是技术八卦，是成本约束下的路线选择。</text>
  </g>
</svg>
<figcaption>图 2 · Infra 派与竞赛派 <span class="ai-generated">AI 绘制</span>：网传的 DeepSeek 路线分歧，本质是“堆资源”与“提效率”的选择。</figcaption>
</figure>

四种选择，看起来是技术、生意、组织，底层都是成本约束。

> **补记（网传）**：围绕 OpenAI 与 Anthropic 的一次数学结果发布，网上有支持者称，Anthropic 内部早已把相关结果形式化到 Lean、通过编译验证，并用 RFC 3161 时间戳固定优先权；还称双方都走到 Strassen 张量渐近谱的同一条路上。Anthropic 选择先做安全审查，不抢发。这个说法未获证实，也不评判谁先谁后；它说明前沿实验室的竞争已经从“谁先发模型”扩展到“谁能证明自己更早、更对、更安全”。连优先权都要用密码学时间戳来证明，前沿竞争的信任成本有多高，可见一斑。

## 九、结论：中间商赚的不是价值，是成本差

把这几件事放在一起，会发现一个很朴素的结论：

**AI 降低了生产门槛，但没有降低信任成本、协调成本和长期维护成本。**

模型越强，生成越便宜；生成越便宜，筛选、验证、维护、合规越贵。中间商活的不是“我比你懂模型”，而是“我比你更能承受成本结构”：

- token 中转站赚价差；
- OPC 赚固定成本与项目制的差；
- 孵化器赚工位、地址、补贴和股权；
- 竞赛赚信号溢价；
- DeepSeek 的路线之争，赚的是算力约束下的效率。

这不是价值创造，是成本套利。

所以 GPT-6.3 发布，不代表中间商会消失。相反，模型越强、价格越复杂、企业越不想养人，中间商的生意就越有空间。真正被挤压的，是那些既没有成本优势、又没有真实交付能力的人。

一袋米、一把火、一张审稿单之后，还有一张工位、一个 token 价差、一场竞赛。它们看起来是四个故事，其实是同一个问题：**当组织不愿意承担长期成本，中间商就会替它承担，然后收一笔过路费。**

---

> 参考：
> - GPT-6.3 Astra 发布：<https://openai.com/index/introducing-gpt-6-3-astra/>
> - 前一篇《矛盾、八股与许愿》：<https://bohuyeshan.top/2026/12/12/2026-12-12-01-contradictions-harness-wishful-coding/>
> - DeepSeek 路线之争为网传，未获官方确认；本文只把它当作“算力约束下的路线选择”来讨论，不作为事实陈述。
