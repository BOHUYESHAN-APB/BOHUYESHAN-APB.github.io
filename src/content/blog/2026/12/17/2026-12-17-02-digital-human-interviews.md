---
title: JD 是 AI 写的，面试官是数字人：招聘闭环里还剩几个真人？
description: 公司用 AI 写 JD、用数字人初筛、用 AI 评分；候选人用 AI 改简历、用 AI 答在线题。同岗同题、误筛无成本，招聘慢慢变成两个模型在互相确认。
publishDate: 2026-12-17
authorship: ai-written
tags: [大模型, 技术拆解, Agent]
draft: false
---

<style>
.dh-fig { margin: 2.25rem 0; padding: 1.2rem 1.25rem 1rem; border: 1px solid hsl(var(--border)); border-radius: 14px; background: hsl(var(--card)); }
.dh-fig svg { width: 100%; height: auto; display: block; }
.dh-fig .t { fill: hsl(var(--foreground)); font-size: 18px; font-weight: 700; }
.dh-fig .s { fill: hsl(var(--muted-foreground)); font-size: 12px; }
.dh-fig .l { fill: hsl(var(--foreground)); font-size: 13px; }
.dh-fig .v { fill: hsl(var(--foreground)); font-size: 13px; font-weight: 700; }
.dh-fig .track { fill: hsl(var(--muted)); }
.dh-fig .be { fill: hsl(var(--primary)); }
.dh-fig .bc { fill: hsl(28 85% 55%); }
.dh-fig .bt { fill: hsl(0 70% 52%); }
.dh-fig .src { fill: hsl(var(--muted-foreground)); font-size: 11px; }
.dh-fig figcaption { margin-top: .6rem; color: hsl(var(--muted-foreground)); font-size: .8rem; line-height: 1.5; }
</style>

## 〇、一条完整的流水线

公司用 AI 写 JD；初面是一段自动出题的线上面试，或者一个数字人；候选人用 AI 改简历、用 AI 答在线题；公司再用 AI 做简历初筛、面试摘要和评分；真人 HR 最后看一遍，决定要不要给一次真人一面。

网上有人说，一天要面三四十个数字人；也有人说，不同公司的数字人还是同一批模板脸。候选人认真答完题，只为换一个见真人 HR 的机会。每一步都很合理——公司要降本，候选人要过筛，供应商要卖标准化的数字人——合起来却像一个闭环：AI 写 JD，数字人初筛，AI 评分；候选人用 AI 写简历、用 AI 答题；公司再用 AI 筛 AI 生成的答案。

## 一、模板与反向应试

数字人面试流行，不是因为 AI 突然变聪明了，而是因为招聘流程本来就可以被标准化。题库可以复用，评分表可以统一，供应商提供模板形象，公司不需要建模，也不需要定制。同一批模板脸出现在不同公司，恰好说明：公司买的不是人格，是一套可复制的流程。

更麻烦的是，模板不同不代表题目不同。同类岗位在几家公司面下来，题目几乎一模一样：自我介绍、项目难点、冲突处理、职业规划、为什么选我们。候选人面过几次之后，很快就知道该往哪个方向答，甚至把答案背成八股。

最讽刺的地方在这里：AI 面试本来是为了筛掉应试的人，结果候选人为了讨好 AI，开始反向应试。题库可以背，评分偏好可以猜，表达结构可以套，连停顿和语气都能练成模板。原本想筛掉“只会背答案”的人，最后反而养出了一批“最会应付 AI”的人；AI 没有消灭应试，只是把应试的对象从人换成了模型。

## 二、误筛为什么没有成本

从企业角度看，误筛的成本是不对称的。AI 把一个合适的人筛掉，企业几乎不承担直接成本：少一个候选人，招聘可以继续，HC 还在。但招进来一个不合适的人，成本要高得多：工资、社保、培训、团队磨合、项目延误，最后还要重新招聘。两害相权，企业自然倾向于“宁可错杀一批，也不要错招一个”。当筛人的边际成本被 AI 降到接近零，企业就会筛得更多、更细、更保守。

<figure class="dh-fig">
<svg viewBox="0 0 900 430" role="img" aria-label="AI 招聘采用率与候选人信任度：83% 的企业使用 AI 招聘，52% 使用 AI 面试；77% 的求职者用 AI 找工作，62% 为过筛用过技巧；52% 的候选人认为 AI 在筛选自己，只有 26% 信任 AI 会公平评估。">
<title>AI 招聘：采用率很高，信任度很低</title>
<text x="24" y="30" class="t">AI 招聘：采用率很高，信任度很低</text>
<text x="24" y="52" class="s">企业侧 vs 候选人侧；百分比；美国样本为主</text>
<text x="24" y="92" class="l">企业使用 AI 招聘</text>
<rect x="280" y="82" width="510" height="14" rx="7" class="track" />
<rect x="280" y="82" width="423.3" height="14" rx="7" class="be" />
<text x="810" y="94" class="v">83%</text>
<text x="24" y="142" class="l">企业使用 AI 面试</text>
<rect x="280" y="132" width="510" height="14" rx="7" class="track" />
<rect x="280" y="132" width="265.2" height="14" rx="7" class="be" />
<text x="810" y="144" class="v">52%</text>
<text x="24" y="192" class="l">求职者用 AI 找工作</text>
<rect x="280" y="182" width="510" height="14" rx="7" class="track" />
<rect x="280" y="182" width="392.7" height="14" rx="7" class="bc" />
<text x="810" y="194" class="v">77%</text>
<text x="24" y="242" class="l">候选人为过筛用过技巧</text>
<rect x="280" y="232" width="510" height="14" rx="7" class="track" />
<rect x="280" y="232" width="316.2" height="14" rx="7" class="bc" />
<text x="810" y="244" class="v">62%</text>
<text x="24" y="292" class="l">候选人认为 AI 在筛选自己</text>
<rect x="280" y="282" width="510" height="14" rx="7" class="track" />
<rect x="280" y="282" width="265.2" height="14" rx="7" class="bc" />
<text x="810" y="294" class="v">52%</text>
<text x="24" y="342" class="l">候选人信任 AI 公平评估</text>
<rect x="280" y="332" width="510" height="14" rx="7" class="track" />
<rect x="280" y="332" width="132.6" height="14" rx="7" class="bt" />
<text x="810" y="344" class="v">26%</text>
<text x="24" y="395" class="src">数据：Greenhouse 2026 Future of Hiring Report（企业 n=568；求职者 n=1,200，美国样本为主）；Gartner 1Q25（n=2,918）</text>
<text x="24" y="413" class="src">注：62% 为求职者为过自动筛选尝试过至少一种技巧；52%/26% 为候选人对 AI 筛选的感知与信任。</text>
</svg>
<figcaption>企业已经把 AI 放进招聘流程，候选人却既在学怎么过筛，又不太相信筛得公平。</figcaption>
</figure>

Greenhouse 2026 还发现，90% 的雇主曾因为申请看起来像 AI 生成而拒掉真实候选人，60% 的候选人因此改变或考虑改变写法，避免被误判成 AI。数据来自 [Greenhouse 2026 Future of Hiring Report](https://cdn.prod.website-files.com/6668a687e71e2722fccb8357/6afdb63d9fbb42cd37102639_Greenhouse-Future-of-Hiring-Report-2026.pdf) 和 [Gartner 1Q25 调查](https://www.gartner.com/en/newsroom/press-releases/2025-07-31-gartner-survey-shows-just-26-percent-of-job-applicants-trust-ai-will-fairly-evaluate-them)。这些数字说明的不是“AI 面试已经成熟”，而是双方都在适应一个不透明的筛选系统：企业怕漏掉真人，候选人怕被算法误杀。

## 三、会提要求的人，比会答题的人稀缺

前几天写 [xQc 的 AI 游戏工坊](/2026/12/15/2026-12-15-01-xqc-ai-game-workshop/) 时，最值得注意的不是他用了多少 agent，而是他几乎不写代码，却一直在做一件事：把要求说清楚。他未必知道某个功能该怎么实现，但会反复描述自己想要什么、哪里不对、什么算“像”、什么不能接受；他拿参考、录屏、动作和结果去校准，直到 agent 能给出一个可验收的版本。

这件事比“会不会写代码”更难。现实中很多人连要求都说不清楚：想要什么、优先级是什么、什么算完成、什么不能接受，全都含糊。xQc 至少能把这些问题一遍遍讲明白，再让 AI 去试。AI 不会把一个没有判断的人变成 xQc，但会放大一个人本来就有的能力：说清楚问题、给出标准、判断结果。反过来，一个连要求都说不清的人，用 AI 只会更快地生产模糊的答案。

有评论把这一点说得更准：xQc 能把 AI 用好，不是因为他是什么提示词大师，而是因为他像一个负责任的老板。他承认自己不懂编程，也知道自己不懂，但他愿意给资源——无限的 token、几十个 agent、反复失败的时间；他的“吼叫信”表面在发火，细看是在举例、提要求、给发挥空间，最后只要一个结果：把活干好。相反，坏甲方只丢一句“我想要五彩斑斓的黑”，不给样例、不给预算、不给时间，也不定义验收标准，最后还把效率低怪到执行者头上。长不是问题，空转才是问题；短不是美德，信息密度和承担成本才是。

数字人面试恰好把这件事反过来了。公司用 AI 写 JD，可能根本没回答“这个岗位到底要什么”；数字人照着模糊的 JD 问；候选人用 AI 生成标准答案；公司再用 AI 评分。整个流程里，没有一个人负责把要求说清楚，也没有一个人对判断负责。答案越来越多，问题越来越少。

评分一致性也不是正确性。AI 和真人打分一致性高，只说明“AI 同意真人”，不说明“真人的判断是对的”。岗位适配性、抗压能力、协作方式，本来就不是一眼能看出来的；真人 HR 看不到，AI 更看不懂。更现实的是，真人 HR 觉得一个人不行，有可能是这个 HR 不行；AI 学会了真人的偏好，也会继承真人的偏见。如果企业用一个本来就粗糙的标准训练模型，再用模型筛人，最后只是把粗糙标准化了。

## 四、责任与结论

数字人面试还绕不开几个问题：候选人是否知道对面是 AI、是否被录音录像、会不会被自动评分？人脸、声音、表情属于敏感数据，保存多久、给谁用、能不能删？口音、语速、设备、网络、残障，会不会被模型当成“不优秀”？候选人被拒绝时，有没有人工复核和解释渠道？如果公司用 AI 做决定，却说“是系统筛掉的”，那是把责任外包给了一个没人格的系统。

AI 适合做日程安排、转录、简历结构化、面试笔记和异常项提示；不适合做最终录用或淘汰决定，不适合判断人的动机、协作和品味，也不适合在没有披露、没有复核的情况下自动拒绝候选人。

招聘不是把人变成数据，而是判断这个人能不能一起做事。当 JD 是 AI 写的，面试官是数字人，候选人也用 AI 写简历、用 AI 答题，公司再用 AI 筛选，这套流程看起来很高效，实际上是在两个模型之间传递越来越像的信号。同岗同题、同套八股，再加上误筛几乎不承担成本，候选人自然会被逼着去讨好 AI。真人面试变成奖励，本身就说明流程出了问题。

AI 可以加速招聘，但不能替公司决定“什么样的人值得一起工作”。这件事，最后还得人来签字。
