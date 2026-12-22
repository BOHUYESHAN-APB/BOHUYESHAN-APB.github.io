---
title: AI 是灯神，不是神：donk、脑机接口与没说出口的话
description: Spirit 的“donk go kill”和汉语脑机接口放在一起看，会看到同一个瓶颈：AI 能放大执行，却补不出你没说、没想、没验收的部分。用 AI 仍然是人管人。
publishDate: 2026-12-22
authorship: ai-written
tags: [大模型, Agent, 技术拆解]
draft: false
---

## 〇、先列搜索清单

写这篇之前，我先列了一张搜索清单：

- donk 的原话，以及 Spirit 的教练到底怎么分工；
- 汉语脑机接口最新的速度、准确率和受试者规模；
- METR 那个“AI 让资深开发者变慢”的随机对照实验；
- LLM 在指令缺信息时，会不会停下来问；
- 以及“许愿式编程”在社区里到底指什么。

列完发现，清单本身就是论点：**你得先知道要搜什么，AI 才知道要写什么**。搜索词是你给模型的微型规格；搜什么、不搜什么，已经决定了文章能长成什么样。

这篇想说的不是“AI 不行”。恰恰相反，AI 很行。但它行的方式像灯神：力量很大，理解很字面，后果不归它管。

## 一、灯神：许愿要钱，钱合不合法

[12-01 那篇](/2026/12/01/2026-12-01-01-fork-courage-cognitive-debt/)提过灯神和猴爪，这里把后半句说完。

阿拉丁故事里的灯神，和后来那些“许愿被字面执行”的故事，共享同一个结构：许愿者以为自己说的是“意图”，灯神听到的是“字面”。你说“我要一笔钱”，灯神可以给你一箱现金，也可以让一笔钱出现在你账户里；这笔钱从哪来、合不合法、税怎么交、会不会有人来找你，都是你没说，它也不问的部分。

这不是灯神坏，是灯神的权限边界：**它能改变世界，但它没有你的上下文**。神知道你心里没说出口的；灯神只知道你嘴上说出口的。

AI 也一样。

“帮我写个爬虫。”——爬谁、频率多少、robots.txt 让不让、有没有个人信息、数据能不能出境，都是这句话里没有的。

“帮我把这个差异表达跑一下。”——物种、参考基因组版本、配对还是单端、批次怎么处理、对比是哪两组、FDR 卡多少，都是这句话里没有的。

“帮我写篇文章。”——写给谁、什么立场、多长、要不要引用、能不能得罪人，都是这句话里没有的。

社区里说的“许愿式编程”，说的就是这种用法：一句话把任务交出去，剩下的靠模型猜。

模型不会停在那里。它会根据训练分布，给每个空格填一个最可能的默认值。默认值不一定错，但它不是你的约束。**它猜得出一个合理答案，猜不出你的那个答案**。

这不是玄学。EMNLP 2025 的 NoisyToolBench 收集了 1,000 条用户指令，最常见的问题是“缺关键信息”，占全部问题指令的 56%。论文的结论很直接：由于下一 token 预测的训练目标，LLM Agent 倾向于“随手生成缺失的参数”，而不是停下来问。另一项 InfoQuest 也发现，面对隐藏上下文的开放请求，当前助手更常给出冗长、通用的回答，而不是先澄清。

<figure class="article-figure" id="fig-intent">
<svg viewBox="0 0 1000 350" role="img" aria-label="从意图到结果的四道损耗：表达、模型补全、工具执行、验收">
  <style>
    .intent-flow text { font-family: inherit; }
    .intent-flow .box { fill: hsl(var(--muted) / 0.32); stroke: hsl(var(--border)); stroke-width: 1.5; }
    .intent-flow .human { stroke: hsl(var(--primary) / 0.65); }
    .intent-flow .model { stroke: hsl(var(--ai-fix) / 0.6); }
    .intent-flow .title { fill: hsl(var(--foreground)); font-size: 20px; font-weight: 800; }
    .intent-flow .sub { fill: hsl(var(--muted-foreground)); font-size: 13px; }
    .intent-flow .h { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .intent-flow .t { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .intent-flow .tag-h { fill: hsl(var(--primary)); font-size: 12px; font-weight: 700; }
    .intent-flow .tag-m { fill: hsl(var(--ai-fix)); font-size: 12px; font-weight: 700; }
    .intent-flow .arrow { stroke: hsl(var(--muted-foreground) / 0.6); stroke-width: 1.6; fill: none; }
    .intent-flow .back { stroke: hsl(var(--primary) / 0.55); stroke-width: 1.5; stroke-dasharray: 5 4; fill: none; }
    .intent-flow .note { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .intent-flow .legend { font-size: 12px; fill: hsl(var(--muted-foreground)); }
  </style>
  <g class="intent-flow">
    <text x="24" y="30" class="title">意图到结果：中间至少丢了四次</text>
    <text x="24" y="54" class="sub">AI 覆盖中间两段；两端仍然是人的工作。</text>
    <rect x="820" y="18" width="11" height="11" rx="2" fill="hsl(var(--primary) / 0.35)" stroke="hsl(var(--primary) / 0.7)" />
    <text x="838" y="28" class="legend">人</text>
    <rect x="886" y="18" width="11" height="11" rx="2" fill="hsl(var(--ai-fix) / 0.18)" stroke="hsl(var(--ai-fix) / 0.65)" />
    <text x="904" y="28" class="legend">模型 / 工具</text>
    <text x="200" y="80" text-anchor="middle" class="t">省略</text>
    <text x="400" y="80" text-anchor="middle" class="t">先验</text>
    <text x="600" y="80" text-anchor="middle" class="t">环境</text>
    <text x="800" y="80" text-anchor="middle" class="t">抽检</text>
    <rect x="24" y="92" width="152" height="116" rx="10" class="box human" />
    <text x="100" y="116" text-anchor="middle" class="tag-h">01 · 意图</text>
    <text x="100" y="144" text-anchor="middle" class="h">你真正想要的</text>
    <text x="100" y="170" text-anchor="middle" class="t">目标 · 边界 · 取舍</text>
    <text x="100" y="190" text-anchor="middle" class="t">还没变成语言</text>
    <rect x="224" y="92" width="152" height="116" rx="10" class="box human" />
    <text x="300" y="116" text-anchor="middle" class="tag-h">02 · 表达</text>
    <text x="300" y="144" text-anchor="middle" class="h">你说出口的</text>
    <text x="300" y="170" text-anchor="middle" class="t">一句话 / 一段需求</text>
    <text x="300" y="190" text-anchor="middle" class="t">省略了背景</text>
    <rect x="424" y="92" width="152" height="116" rx="10" class="box model" />
    <text x="500" y="116" text-anchor="middle" class="tag-m">03 · 补全</text>
    <text x="500" y="144" text-anchor="middle" class="h">模型补全的</text>
    <text x="500" y="170" text-anchor="middle" class="t">训练分布的默认值</text>
    <text x="500" y="190" text-anchor="middle" class="t">不是你的约束</text>
    <rect x="624" y="92" width="152" height="116" rx="10" class="box model" />
    <text x="700" y="116" text-anchor="middle" class="tag-m">04 · 执行</text>
    <text x="700" y="144" text-anchor="middle" class="h">工具执行的</text>
    <text x="700" y="170" text-anchor="middle" class="t">代码 / 文件 / 数据</text>
    <text x="700" y="190" text-anchor="middle" class="t">受环境与权限限制</text>
    <rect x="824" y="92" width="152" height="116" rx="10" class="box human" />
    <text x="900" y="116" text-anchor="middle" class="tag-h">05 · 验收</text>
    <text x="900" y="144" text-anchor="middle" class="h">你验收的</text>
    <text x="900" y="170" text-anchor="middle" class="t">抽检 / 测试 / 上线</text>
    <text x="900" y="190" text-anchor="middle" class="t">你愿意检查多少</text>
    <path d="M176 150 L224 150" class="arrow" marker-end="url(#intentArrow)" />
    <path d="M376 150 L424 150" class="arrow" marker-end="url(#intentArrow)" />
    <path d="M576 150 L624 150" class="arrow" marker-end="url(#intentArrow)" />
    <path d="M776 150 L824 150" class="arrow" marker-end="url(#intentArrow)" />
    <path d="M900 208 L900 248 Q900 262 886 262 L114 262 Q100 262 100 248 L100 208" class="back" marker-end="url(#intentBack)" />
    <text x="500" y="288" text-anchor="middle" class="note">后果与责任回流：签字的人还是你</text>
    <text x="500" y="322" text-anchor="middle" class="note">模型负责中间，人负责两头：定义问题，验收结果，承担后果。</text>
    <defs>
      <marker id="intentArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--muted-foreground) / 0.6)" />
      </marker>
      <marker id="intentBack" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
        <path d="M0,0 L0,6 L7,3 z" fill="hsl(var(--primary) / 0.6)" />
      </marker>
    </defs>
  </g>
</svg>
<figcaption>图 1 · 意图损耗管线：模型补的是先验，不是你的私有约束；两端仍然是人。</figcaption>
</figure>

所以“AI 自己能想通一切”这句话，得拆开看：它能想通它被允许想的那部分；没被写进上下文的，它只能用先验补。先验是它见过的世界平均值，不是你的世界。

更麻烦的是，它补得很流畅。流畅会被误认为理解。

METR 2025 年的随机对照实验里，16 名资深开源开发者在自己维护多年的大型仓库上做 246 个真实 issue。允许用 AI 时，他们完成任务的时间反而长了 19%。事前他们预计 AI 能快 24%；做完之后，他们仍然觉得自己快了 20%。这个实验有明确边界——高质量仓库、隐性要求多、20 分钟到 4 小时的任务——不能外推到所有场景。但它至少说明一件事：**体感和现实可以差得很远，而模型不会替你校正这个差**。

HBR 2025 年那篇“workslop”写的是同一件事的另一面：41% 的受访者遇到过那种“看起来很完整、实际上没有内容”的 AI 产出，每次平均要花近两个小时返工。灯神把礼物放在桌上，账单寄给了下一个读它的人。

生成的成本降了，验收的成本没有。

## 二、donk：一页纸背后是系统

[上一篇文章](/2026/12/12/2026-12-12-01-contradictions-harness-wishful-coding/)用 donk 讲过“许愿式管理”，这次把 donk 展开。

梗是这样的：2026 年 1 月，Magixx 接任 Spirit 指挥，采访时开玩笑说：“我确实有一套战术，叫 donk go kill，我觉得也许能行。”更早一点，Chopper 也说过类似的话：“把 AK 给 donk，把 AWP 给 sh1ro，战术就这些。”

这两句话很好笑，也好用。它们把一支顶级战队压缩成一行命令：把球传给最会打的人。但如果你真把这行命令当成战术板，就会漏掉纸背后的一整套东西。

<figure class="article-figure" id="fig-donk-stack">
<svg viewBox="0 0 1000 560" role="img" aria-label="donk go kill 的系统栈，以及它对应到 AI 使用的五层">
  <style>
    .donk-stack text { font-family: inherit; }
    .donk-stack .cmd { fill: hsl(var(--primary) / 0.10); stroke: hsl(var(--primary) / 0.65); stroke-width: 1.5; }
    .donk-stack .rowA { fill: hsl(var(--muted) / 0.30); stroke: hsl(var(--border)); stroke-width: 1.2; }
    .donk-stack .rowB { fill: hsl(var(--muted) / 0.18); stroke: hsl(var(--border)); stroke-width: 1.2; }
    .donk-stack .title { fill: hsl(var(--foreground)); font-size: 20px; font-weight: 800; }
    .donk-stack .sub { fill: hsl(var(--muted-foreground)); font-size: 13px; }
    .donk-stack .h { fill: hsl(var(--foreground)); font-size: 15px; font-weight: 700; }
    .donk-stack .t { fill: hsl(var(--muted-foreground)); font-size: 13px; }
    .donk-stack .tag { fill: hsl(var(--primary)); font-size: 12px; font-weight: 700; }
    .donk-stack .right { fill: hsl(var(--foreground)); font-size: 14px; font-weight: 700; }
    .donk-stack .divider { stroke: hsl(var(--border)); stroke-width: 1; stroke-dasharray: 3 4; }
    .donk-stack .note { fill: hsl(var(--muted-foreground)); font-size: 12px; }
    .donk-stack .accent { stroke: hsl(var(--primary) / 0.55); stroke-width: 3; }
  </style>
  <g class="donk-stack">
    <text x="24" y="30" class="title">一页纸下面：donk go kill 的系统栈</text>
    <text x="24" y="54" class="sub">梗只截了最上面一行；下面五层才是可复用的部分。</text>
    <rect x="24" y="76" width="952" height="52" rx="10" class="cmd" />
    <line x1="500" y1="84" x2="500" y2="120" class="divider" />
    <text x="250" y="108" text-anchor="middle" class="h">donk go kill</text>
    <text x="750" y="108" text-anchor="middle" class="h">AI go write</text>
    <text x="170" y="146" class="t">Spirit 的系统</text>
    <text x="650" y="146" class="t">对应到 AI</text>
    <rect x="24" y="156" width="952" height="64" rx="8" class="rowA" />
    <line x1="32" y1="164" x2="32" y2="212" class="accent" />
    <text x="40" y="184" class="tag">02 · 资源</text>
    <text x="170" y="182" class="t">AK 给 donk / AWP 给 sh1ro；谁买枪、谁保经济</text>
    <text x="170" y="204" class="t">把最强的人放到最能出伤害的位置。</text>
    <text x="650" y="192" class="right">模型能力与角色分配</text>
    <rect x="24" y="228" width="952" height="64" rx="8" class="rowB" />
    <line x1="32" y1="236" x2="32" y2="284" class="accent" />
    <text x="40" y="256" class="tag">03 · 协同</text>
    <text x="170" y="254" class="t">闪光、补枪、拉空间；默认与交换</text>
    <text x="170" y="276" class="t">让他的对枪不再是纯 50/50。</text>
    <text x="650" y="264" class="right">上下文与工具</text>
    <rect x="24" y="300" width="952" height="64" rx="8" class="rowA" />
    <line x1="32" y1="308" x2="32" y2="356" class="accent" />
    <text x="40" y="328" class="tag">04 · 指挥</text>
    <text x="170" y="326" class="t">读对手、叫时机、临场调整</text>
    <text x="170" y="348" class="t">什么时候打，比怎么打更值钱。</text>
    <text x="650" y="336" class="right">编排与权限</text>
    <rect x="24" y="372" width="952" height="64" rx="8" class="rowB" />
    <line x1="32" y1="380" x2="32" y2="428" class="accent" />
    <text x="40" y="400" class="tag">05 · 教练</text>
    <text x="170" y="398" class="t">项目方向、micro、战术、枪法、道具</text>
    <text x="170" y="420" class="t">把“怎么打”拆成可训练、可复盘的模块。</text>
    <text x="650" y="408" class="right">验收标准与反馈</text>
    <rect x="24" y="444" width="952" height="64" rx="8" class="rowA" />
    <line x1="32" y1="452" x2="32" y2="500" class="accent" />
    <text x="40" y="472" class="tag">06 · 责任</text>
    <text x="170" y="470" class="t">输了谁背；赢了谁 credit</text>
    <text x="170" y="492" class="t">这一层不能外包给选手。</text>
    <text x="650" y="480" class="right">签字的人</text>
    <text x="24" y="536" class="note">AI 能接住中间几层的大部分工作；最上面一行是梗，最下面一行是责任。</text>
  </g>
</svg>
<figcaption>图 2 · 一页纸的系统栈：左侧是 Spirit 的可见/不可见分层，右侧是同一结构在 AI 使用中的映射。梗与教练分工来自公开采访与报道，右列为本文映射。来源：HLTV 2026-06-04；Escorenews 2025-08-11；Cybersport 2026-01-16。</figcaption>
</figure>

这张图不是要证明 Spirit 很复杂——顶级战队当然复杂。它要说明的是：**“donk go kill”不是没有管理，而是管理被压缩成了一句你看不见的话**。资源、协同、指挥、教练、责任，五层都在；梗只截了最上面那一行。

从战术上看，donk 的打法不是“一个人冲进去杀五个”。他吃的是队伍用道具、站位和经济换出来的空间；队友要接受数据难看、经济让给他、死了要补枪。集锦里只有最后一枪，没有前面那三颗闪、两次佯攻和一次保枪。

2026 年 6 月，HLTV 报道 Spirit 的教练组分工：hally 在项目头部，队伍打“他的 CS”；S0tF1k 负责 micro、战术、枪法和道具。两个人都因为签证和住院错过 IEM 科隆 Major 的开局，但队伍仍然被列为热门，教练组在线帮忙。**没有教练坐在身后，不等于没有教练系统**。

所以，“一页纸”是梗的压缩，不是战术的缺席。你看到的是最后一行，没看到的是前面九十九行。

把 donk 放回 AI 的语境，问题就清楚了。

“AI go write”就是“donk go kill”。它成立的前提至少有三个：

1. 你手里真的是 donk——模型在这个任务上的能力足够强；
2. 你建了围绕它的系统——上下文、工具、约束、验收；
3. 你输得起——它失手的时候，后果有人承担。

大多数人的实际情况是：手里是一个随机模型，系统没有，后果也不想承担，然后问它为什么不懂你。

donk 不是哪都有。顶级突破手放到一支没有闪光、没有补枪、没有经济的队伍里，也只能变成“送了”。顶级模型放到一个没有上下文、没有验收标准的任务里，也只能生成一个“看起来对”的答案。

## 三、一句话与品味：AI 补不出你的三观

还有一种更隐蔽的错位：**你的想法和 AI 的默认，恰好相似**。

如果你的审美、语气、取舍刚好落在模型训练分布的高频区，一句话就能得到你想要的东西。这不是它读懂了你，是你们的先验碰巧对齐。就像路人局五个人碰巧都打默认，第一波还行；对面一针对，立刻散。

大多数人没有这么幸运。你想要的是偏的、具体的、带个人经验的；模型给的是平均的、安全的、像公关稿的。于是你不满意，觉得“AI 不懂我”。

但“懂”是需要信息的。

你给一句话，连背景都不给，模型只能推断任务类型和大致语气。它不知道你之前否掉了什么，不知道你老板最讨厌哪种句式，不知道你上一篇为什么被读者骂，不知道你宁愿短一点也不要注水。这些都不是“常识”，是你的私有约束。

**模型需要大量用户消息，才能开始理解你的三观和品味**。这不是它笨，是“三观”和“品味”本身就是高维的：它们不是一句“要高级感”，而是一组关于取舍的偏好——什么时候要准确，什么时候要留白，什么时候可以冒犯，什么时候必须收住。你把它们压缩成一句 system prompt，等于把一张照片压成一个色号。

所以“会提问”是用户的责任，不是模型的恩赐。你得给它样本：

<figure class="article-figure">
<table>
<thead><tr><th>你给的输入</th><th>模型能推断的</th><th>常见结果</th></tr></thead>
<tbody>
<tr><td>一句话，无背景</td><td>任务类型、大致语气</td><td>通用答案；像百科、公关稿、平均值</td></tr>
<tr><td>目标 + 背景 + 约束</td><td>范围、边界、优先级</td><td>可用初稿；仍需验收</td></tr>
<tr><td>正例 + 反例 + 验收标准</td><td>你的品味、取舍、禁区</td><td>接近你的风格；仍需抽检</td></tr>
<tr><td>长期反馈 + 记忆 / 项目上下文</td><td>你的偏好分布</td><td>少解释几轮；仍会漂移、过时</td></tr>
</tbody>
</table>
<figcaption>一句话不是“简洁”，是把定义权交给模型的先验。来源：本文整理。</figcaption>
</figure>

一句话不是“简洁”，是把定义权交给模型的先验。你给的信息越少，先验的权重越大；先验就是它见过的平均值。

这也是为什么“提示词模板”大多没用。模板能给你一个像样的起点，但给不了你的品味。品味是反馈出来的：这一版太满，删；这一版太软，加一句硬的；这个比喻不对，换；这个例子不像我，再换。十几轮之后，模型才开始接近你。**它接近的是你的投影，不是你本人**。

而且它会漂移。上下文一长、项目一换、模型一升级，之前那点“懂你”就可能失效。记忆功能是在补这个洞，但记忆也是压缩，也会过时。你还是得验收。

### 赌王 XQC：从“鬼”变回人

> “I am a Man of Fortune, and I must seek my Fortune.”
> —— Henry Avery, 1694（YouTube 评论区引）

xQc 的直播风格本来就是把方差拉满。2026 年 12 月，他把方差换成了 AI Agent：OpenAI 的 Codex 团队下场教他开 128 个子 Agent，ElevenLabs 给了他 1,100 万积分，他当着八万多观众的面用“rageprompting and swarming”把游戏原型一个接一个推出来。节目效果确实好。

这句 YouTube 评论区的引言，放在 xQc 身上意外地合适：赌徒、海盗、主播，都是靠方差吃饭的人。

他的赌博直播靠方差做节目；这一次，筹码换成了 token，方差换成了 Agent。

有意思的是他的起点：他连 git 是什么都还在摸索。短期看，他不需要先懂版本控制，也能让 Agent 把东西跑起来；但跑到一定程度，“会下命令”就不够了，他得知道命令背后的东西。

社区里有人把这段总结成一句话：**AI 让鬼参加劳动，劳动把鬼变成人**。看直播的人还注意到一个变化：前面他一直很冲，话难听，但信息密度极高、细节很足；到后面，为了让语音识别听清，他能压住火，慢慢和 AI 把细节一条条说清楚。

这不是 AI 把他变温柔了，是他发现：吼解决不了歧义，只有把话说清楚才行。**AI 在这里做的，是把“表达”变成一门必须练的手艺**。所以它不只是放大器，有时也是教练：它逼你把模糊的直觉拆成可执行的句子。社区把这叫“AI 反向调教”。

社区把他这些口令整理成一张“邪修速查卡”。看起来像玩梗，实际上是一套很粗糙的管理词汇：加人（Swarm）、加压（Mega cooking）、验收（Show proof）、设监工（Promote to boss）、换人（Fire yourself）。

<figure class="article-figure">
<img src="/img/2026-12-22-01-genie-donk-bci-human-management/xqc-prompt-cheatsheet.webp" alt="社区整理的 xQc 12 句提示词速查卡" loading="lazy" />
<figcaption>图 3 · 社区整理的“xQc 12 句高强度压榨指令”。转自社区总结，不是官方文档；图中措辞为社区玩梗。</figcaption>
</figure>

最能说明“表达”这件事的，是那个翻滚。xQc 用嘴描述了好几遍：往左滚、要快、落地要有一点顿；AI 改了几版还是不对。他干脆站起来，在卧室地板上滚了两圈，把视频丢给 AI。几分钟后，游戏里的骑士按 Shift + A/D 滚了出去，姿势和他地板上的一样。

文字说不清的东西，他换了种表达：不说了，做给你看。Thariq 在连麦里把这件事总结成“show, don't tell”：别喊“再酷一点”，直接录一段你想要的画面，丢几张参考图，AI 才知道你说的“打击感”是什么。

另一种办法是学词：先把东西的名字弄懂，才能把它说准。

<figure class="article-figure">
<img src="/img/2026-12-22-01-genie-donk-bci-human-management/xqc-parallax-tutorial.webp" alt="xQc 直播切片：读 parallax mapping 教程，字幕为“管它是什么，我都要把它弄懂”“不然我怎么跟 AI 说”" loading="lazy" />
<figcaption>图 4 · xQc 直播切片：为了跟 AI 说清楚，开始读 parallax mapping 教程。字幕：“管它是什么，我都要把它弄懂”“不然我怎么跟 AI 说？”</figcaption>
</figure>

把这段放回马克思，会发现它很马克思主义。马克思在《哥达纲领批判》里给过一个标准：“劳动已经不仅仅是谋生的手段，而且本身成了生活的第一需要。”在《1844年经济学哲学手稿》里，他把人的力量描述为“作为天赋和才能、作为欲望存在于人身上”的东西；Eagleton 在《美学意识形态》里把这条线概括为：“真正的”人类生产力，是“出于直接需要而自由创造的冲动”。

按这个标准，xQc 的“想读书”确实有一点“人”的味道：不是被 KPI 逼着学，而是为了把想做的事做得更好。但只对了一半。xQc 能“自发”地学，是因为他有八万观众、平台合同、厂商送的额度，和一个可以把过程本身当节目的项目。换成没有流量的普通人，同样的“学习”很可能只是下班后的第二份工。AI 可以让人从重复劳动里抬起头，但抬头之后看到的是书，还是下一张 KPI 表，不取决于模型。

Lauren 在直播里给他的建议是：“Learn more words. Read a dictionary. Dictionary.” xQc 后来自己总结成：“我再去学点东西，读几本书。”弹幕回他：“you did this in a week lmao.”（你一周就搞定了，笑死。）

<figure class="article-figure">
<img src="/img/2026-12-22-01-genie-donk-bci-human-management/xqc-read-books.webp" alt="xQc 直播切片：我再去学点东西，读几本书" loading="lazy" />
<figcaption>图 5 · xQc 直播切片：“我再去学点东西，读几本书。”英文字幕：I'll try to learn some stuff and read some books.</figcaption>
</figure>

这句话比任何“AI 取代程序员”的标题都更有信息量。额度、算力、模型、Agent 数量，都是可以给的；知道要做什么、怎么验收、为什么错了，给不了。灯神可以给你一间工厂，给不了你工程学。

那篇文章引了 xQc 早先的一句话，大意是：AI 根本听不懂我在说什么，它怎么可能取代我？

一周之后，最听得懂他的，恰恰就是 AI。

评论区把这叫“被炼化了”，说他是“能工智人 xqc”；还有人总结：“已经被 AI 改造好了，现在说要学东西，要不然不懂怎么跟 AI 说需求。”

## 四、脑机接口：把键盘拆了，空白页还在

现在把镜头拉到最极端的情况：如果连打字都省了，直接把想法送进电脑呢？

2026 年 11 月，复旦华山医院和阶梯医疗的团队公布了无线侵入式汉语脑机接口的临床试验结果：一位渐冻症患者在开放集实时测试里，发声状态下汉字解码准确率超过 95%，速度每分钟 80 多字；默念状态下准确率超过 90%，速度约每分钟 110 字。新华网 12 月的报道提到，全国已有约 120 名植入超过一个月、设备仍在体内的脑机接口患者，2026 年被业内视为“脑机接口临床应用元年”。

Neuralink 那边，2026 年 1 月的更新说已有 21 名参与者；通过想象手指动作打字，速度最高 40 个英文词/分钟；VOICE 试验的目标是 140 词/分钟。

<figure class="article-figure">
<table>
<thead><tr><th>系统 / 试验</th><th>公开结果</th><th>它解决的是什么</th></tr></thead>
<tbody>
<tr><td>汉语脑机接口（复旦华山 / 阶梯医疗）</td><td>发声：&gt;95% 准确率，80+ 汉字/分；默念：&gt;90%，约 110 汉字/分；开放集实时测试</td><td>言语重建：把已经组织成语言的意图变成文字/语音</td></tr>
<tr><td>Neuralink Telepathy / VOICE</td><td>21 名参与者；想象手指打字 40 英文词/分；VOICE 目标 140 词/分</td><td>运动与言语输出：光标、机械臂、打字、说话</td></tr>
</tbody>
</table>
<figcaption>脑机接口把“输出”提速了；它没有替你决定“输出什么”。来源：新华网 2026-12-09；Neuralink 2026-01-28。</figcaption>
</figure>

这些数字很震撼。但它们解决的是**输出**，不是**内容**。

患者要先“默念想要表达的内容”，设备才能解码。从公开结果看，设备读的是已经组织成语言的那部分，不是你脑子里所有没说出口的东西。它把“说出来”这一步加速了，但没有替你决定“说什么”。

所以，哪怕带宽再高，输入是“随便写点”，输出还是“随便写点”，只是更快。**脑机接口把键盘拆了，空白页还在**。

这也是“想象力不足的人，AI 也补不出一堆内容”的准确含义：AI 可以补全一个段落，但补不出一个方向。方向来自你读过的东西、做过的事、挨过的骂、想清楚的价值排序。模型没有你的生活，它只有你的输入。

从信息的角度看，脑机接口提高的是“发送速率”，不是“信源的信息量”。你脑子里如果只有一个模糊的“我想要个好东西”，那么 110 字/分钟传过去的，仍然是一个模糊的“我想要个好东西”。信道再好，信源没变。

真正稀缺的从来不是打字速度。是知道要写什么、为什么写、写给谁、写到什么程度算完。这些东西，脑机接口不提供，AI 也不提供；它们来自人的判断。

## 五、人管人：签字的人还是你

把前面几节收在一起，会发现“用 AI”这件事的结构，和“管人”几乎一样：

- 你定目标；
- 你给背景；
- 你配资源；
- 你说清楚什么不能做；
- 你验收；
- 你承担后果。

这就是“人管人的逻辑”。不是因为 AI 像人，而是因为**只要存在委托，就存在管理**。你把一件事交给另一个执行者——不管它是人、是模型、还是一个 Agent 团队——你都要回答同样的问题：它凭什么知道你要什么？它做错了怎么办？谁来判断它做对了？

模型可以帮你做其中的很多事。它可以拆任务、写代码、跑测试、提方案，甚至可以管理子 Agent。但它不能成为责任主体。它没有法人资格，没有组织位置，不会在事故报告上签字。**它可以被授权做管理，但不能承担管理责任**。

这也是为什么 METR 那个实验里，开发者会低估自己的耗时：他们以为自己在“管理”，实际上把大量时间花在了验收、调试和补上下文上。模型把“写”变便宜了，把“判断”变贵了。HBR 的 workslop 也是同一个机制：生成的人省了事，读的人接了盘。

人管人至少有一个好处：下属会顶嘴。你话说得不清，他会问“你什么意思”；你觉得方案不对，他会解释为什么。模型往往不顶嘴。它会在缺信息的时候补一个默认值，然后非常流畅地交付。你得到的是“像那么回事”，不是“你想的那回事”。

所以，“AI 自己能想通一切”是一种很自然的错觉：它说得太顺，顺到我们忘了它没有问过。研究里那些“模型随手补参数”的案例，在真实工作中不会以“报错”的形式出现；它们会以“一份看起来很专业的错误方案”出现。你要么花时间查，要么花更大的代价在事后发现。

把 AI 当员工，不是拟人，是给自己一张责任清单：

- **目标**：完成后，世界有什么不同？一句话说不清，说明还没想清。
- **边界**：不能做什么？法律、隐私、许可证、参考基因组版本、预算上限。
- **资源**：给它哪些文件、数据、工具、时间？没给的，它只能猜。
- **例子**：一个正例、一个反例、一个“看起来对但不要”的样本。
- **验收**：谁检查、检查什么、什么算通过、失败怎么回滚。
- **责任**：签字的人是谁？AI 不签字。

这六项不是给 AI 的礼貌，是给结果的合同。合同写不清楚，灯神就按它的模板填。

## 六、收束：灯神的合同

回到开头那张搜索清单。

我搜 donk，是因为想知道“一句话战术”到底能不能成立；我搜脑机接口，是因为想知道“表达”这件事有没有可能被技术绕过；我搜 METR 和 workslop，是因为想知道“AI 看起来很行”和“AI 真的行”之间差了什么。

搜完的答案并不复杂：

- **灯神很灵，但灯神只读字面**。你许愿要钱，它能把钱放到桌上；合不合法、谁来承担后果，它不管。
- **donk 很强，但 donk 不是哪都有**。一页纸能赢，是因为纸后面站着 donk，以及一整套让他发挥的系统。
- **脑机接口很快，但它只加快了输出**。键盘拆了，空白页还在；你没有的那句话，它也不会替你想出来。
- **人管人很烦，但 AI 没有取消它**。它只是把管理摊在桌面上：目标、边界、资源、例子、验收、责任，少一项都不行。

所以，AI 是灯神，不是神。神知道你心里没说出口的；灯神只知道你说出口的。你要做的，不是求它猜得更准，而是把该说的说清楚，把该验的验掉，把该签的字签了。

它负责生成，不负责正确。签字的人还是你。

---

## 参考

1. 前一篇：[《矛盾、八股与许愿：2026 年的 AI 工程现场》](/2026/12/12/2026-12-12-01-contradictions-harness-wishful-coding/)。
2. 前一篇：[《Fork 的勇气：Agent 时代的认知负债与判断权》](/2026/12/01/2026-12-01-01-fork-courage-cognitive-debt/)。
3. HLTV. *S0tF1k to work alongside hally in Spirit; both to miss start of IEM Cologne Major*. 2026-06-04. <https://www.hltv.org/news/44790/s0tf1k-to-work-alongside-hally-in-spirit-both-to-miss-start-of-iem-cologne-major>
4. Cybersport. *Magixx рассказал о переходе на роль капитана и пошутил об именной тактике donk*. 2026-01-16. <https://www.cybersport.ru/tags/cs2/magixx-u-menya-yest-taktika-donk-idi-ubivai-dumayu-ona-mozhet-srabotat>
5. Escorenews. *Chopper's favorite tactics: “Drop AK to donk, drop AWP to sh1ro, that's all the tactic”*. 2025-08-11. <https://escorenews.com/en/csgo/news/71078-chopper-s-favorite-tactics-drop-ak-to-donk-drop-awp-to-sh1ro-that-s-all-the-tactic>
6. 新华网.《新华视点｜脑机接口助残走到了哪一步》. 2026-12-09. <https://www.news.cn/tech/20261209/6c4d67d2544a48dabec73303fe97094b/c.html>
7. Neuralink. *Two Years of Telepathy*. 2026-01-28. <https://neuralink.com/updates/two-years-of-telepathy/>
8. METR. *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity*. 2025-07-10. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
9. Niederhoffer, K. et al. *AI-Generated “Workslop” Is Destroying Productivity*. Harvard Business Review, 2025-09-22. <https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity>
10. Wang, W. et al. *Learning to Ask: When LLM Agents Meet Unclear Instruction*. EMNLP 2025. <https://aclanthology.org/2025.emnlp-main.1104/>
11. de Oliveira, B. L. M. et al. *InfoQuest: Evaluating Multi-Turn Dialogue Agents for Open-Ended Conversations with Hidden Context*. arXiv:2502.12257. <https://arxiv.org/abs/2502.12257>
12. Kern, M. *xQc got 11 million AI credits. What did the companies get?* AI World Today, 2026-12-17. <https://aiworldtoday.com/news/xqc-vibe-coding-free-ai-credits-elevenlabs-openai>
13. Ragecoding. *xQc Rage Coding Timeline: Rot Run, Costs and Clips*. 2026-12-17. <https://ragecoding.ai/xqc-ragecoding>
14. Cryptoslate. *OpenAI’s Codex chief shows xQc how to put up to 128 AI agents to work on his game*. 2026-12. <https://cryptoslate.com/openais-codex-chief-shows-xqc-how-to-put-up-to-128-ai-agents-to-work-on-his-game>
15. AGI Hunt. *xQc starts reading a parallax mapping tutorial to “prompt” a better rug*. 2026-12-17. <https://agihunt.info/en/p/1a282e8fc71a8881fde37864798>
16. The New York Times. *How Online Crypto Casinos Use Celebrities and Livestreamers to Recruit Gamblers*. 2025-12-09. <https://www.nytimes.com/interactive/2025/12/09/us/crypto-casinos-gambling-streamers.html>
17. Deepin Community. *AI 让鬼参加劳动，劳动把鬼变成人*. 2026-12. <https://bbs.deepin.org.cn/post/304034>
18. xQc AI Academy. *Read a dictionary*. <https://xqc.academy/prompt-godhood/words/read-a-dictionary>
19. DataEye / 36Kr. *全球 TOP 级游戏主播做 AI 游戏，AI 集体发疯，做了个病毒出来？*. 2026-12-21. <https://www.36kr.com/p/4121700852355329>
20. 马克思.《哥达纲领批判》. 1875.
21. 马克思.《1844 年经济学哲学手稿》. 1844.
22. Terry Eagleton. *The Ideology of the Aesthetic*. Blackwell, 1990.
23. Bilibili. *坏了，xQc 被 AI 反向调教开始想读……* BV1djUxzMEJu，评论区. <https://www.bilibili.com/video/BV1djUxzMEJu/>
24. Henry Avery, 1694；引自 xQc 相关 YouTube 视频评论区。
25. 《一个连 Git 都不懂的主播，凭什么让 OpenAI 给他开了“无限额度”？》. 2026-12；转载版：<https://news.qq.com/rain/a/20261218A0EKY000>。

> 来源说明：xQc 相关事实与引语综合自公开报道、直播切片和一篇刷屏的公众号文章（标题《一个连 Git 都不懂的主播，凭什么让 OpenAI 给他开了“无限额度”？》）；以所见转载版本为限，不指认原始作者。两张图片为直播切片，一张为社区总结，已分别标注。
