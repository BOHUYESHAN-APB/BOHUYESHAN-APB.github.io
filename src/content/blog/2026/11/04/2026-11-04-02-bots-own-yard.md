---
title: 机器人只在自己院子里跑：pi、omp、zeta 的三道闸门
description: 往上翻两代（pi → omp → zeta），机器人都很快，但都很守规矩——只是闸门的位置不同：pi 堵在入口，omp 铺在全链，我们把它修在自己的 CI 院子里（GitHub Actions + Gitea 本地镜像），夜里编译和评阅，白天合并。
publishDate: 2026-11-04
authorship: ai-written
tags: [Agent, 技术拆解, 大模型]
draft: false
---

## 三代，一圈机器人

上一篇写 omp 的机器人群。这一篇往上翻一代：pi（earendil-works）也有一圈机器人——`robopipi[bot]` 开 PR 修 bug（近 100 个 PR 里 23 个是它开的），`issuron` 把 issue 跑成分析，`github-actions[bot]` 守着入口：**新贡献者的 issue 和 PR 默认自动关闭**，维护者回一句 `lgtm` 才把人放进授信名单——名单里有 can1357，也就是 omp 的作者。

数字也各有性格：pi 近 7 天 323 个提交，badlogic 一个人占 62.5%；omp 近 7 天 1,541 个，四个账号占 72.6%。一代是"一个人 + 一个机器人"，一代是"一支机器人群"。

## 三道闸门，三个位置

**pi：闸门在入口。** 自动关门 + `lgtm` 授信 + 连关门理由都标签化（`close-because-weekend`、`no-action`…）。CONTRIBUTING 的原话是："AI 可以帮忙归组、摘要、找缺失信息，但**不被信任做最终决定——人类审查是最后一道门**。"刷 AI 垃圾的账号会被永久封禁。

**omp：闸门在全链。** 机器人的校验长在工具里：推分支先 `bun check`，开 PR 前跑全量测试，**红了不开 PR**；合并脚本对不合规的提交直接拒收；审查由另一个机器人出 findings。人守最后一道：合并和终审。

**我们：闸门在地盘。** Zeta 的自动化不只在 Gitea：仓库同时有 GitHub Actions（`.github/workflows/`，覆盖主 CI、coverage、Terminal/IDE 等）和 Gitea 的 `local-ci` 本地 Linux 精简镜像（`.gitea/workflows/local-ci.yml`）——自己的 runner、自己的仓库、自己的凭据。节奏仍是**晚上编译和评阅，白天合并**。2026-12-02 之后基线冻结在 OMP v19.3.0，不再同步上游 tag，只读 release/source 后手工选择性移植；覆盖率方面，五个支持包合计 81.2% 行 / 79.7% 函数是 2026-11-03 的 LCOV 基线，coverage workflow 是 report-only、不设硬阈值，但单包行覆盖率下降超过 0.5 个百分点需要解释（一半的 TS 文件是测试）。机器人想快可以，想越界不行。

## 快的三个版本

pi 快在"少"——一周三百个，人工终审；omp 快在"多"——一周一千五，机器全链；我们快在"边界清楚"——上游只读参考，自己的面自己修。

三家做的事其实一样：**把"什么能自动、什么不能"写成规矩**——能机检的进脚本，不能机检的进清单，写权限留在自己的院子里。

机器人可以很野，但院子得有围墙。

---

> 数据：2026-11-04 UTC 经 GitHub API 实测；pi = `earendil-works/pi`，omp = `can1357/oh-my-pi`。
