# 实验室 / 果蝇浏览器仿真路线图

> 状态：规划稿，可进入 Git 追踪；当前不实现 WebGPU 仿真。
>
> 目标不是把 `flygo` 的全部数据塞进首屏，而是把入口、数据契约和降级路径先定清楚。后面实现时按阶段推进，不靠一次性重写。

## 0. 一句话目标

博客主站/实验室入口先是一台**静态的电脑**：不联网、不加载 3D、不请求果蝇数据。用户点击电脑后，才允许发起网络请求、读取数据清单，并在明确提示后使用本机 CPU/GPU 做回放或仿真。

**首屏零数据请求**是硬约束，不是优化项。

## 1. 现状

| 项 | 现状 |
| --- | --- |
| 实验室页 | `src/pages/lab/index.astro`，静态入口 + 动态版本卡片 |
| 版本数据 | `scripts/sync-lab-data.mjs` 构建前同步组织仓库元数据，写入 `src/data/lab.generated.json` |
| 元数据源 | OS/Bio：`Linxira-OS.github.io/src/data/*.json`；Zeta：GitHub Release；flygo：`prepare_report.json` + `main` commit |
| flygo 仿真 | Python 服务端（CPU，38–52 ms/tick） |
| flygo 前端 | `flygo/web/`，Three.js；当前是服务端驱动/回放方向 |
| 数据体量 | `flygo_data.npz` 86.9 MB；166,700 神经元；25,582,938 突触 |
| 当前页面状态 | 果蝇网页 demo 标记为“研究中”，不假装已可用 |

### 版本同步已落地

- `package.json`：`lab:sync` + `prebuild`
- `scripts/sync-lab-data.mjs`：curl 拉取，失败回退上一份快照
- `src/data/lab.generated.json`：可追踪的兜底快照
- 页面只读快照，不手写版本号

这解决的是“版本漂移”，不是 flygo 的浏览器仿真。

## 2. 设计原则

1. **点击后才联网**：首屏只加载 HTML/CSS/JS 和静态电脑图形；点击“开机”前不请求 flygo manifest、不加载数据块、不创建 WebGPU 设备。
2. **渐进增强**：静态电脑 → 2D/WebGL2 回放 → WebGPU 子图 → 完整连接组。任何一层不可用，都有下一层。
3. **数据与代码分离**：代码进 Git；大的二进制数据进 Release / 同源静态目录，带 manifest、版本、hash、许可证。
4. **不做假入口**：没做完的阶段明确标记“研究中/回放/实验”，不把 PPT 当产品。
5. **本地计算，不上传**：CPU/GPU 只在用户点击并同意后使用；不把数据或使用行为上传到第三方。
6. **不引入外部 CDN**：遵守仓库现有规则，Three.js/数据/引擎都自托管或走 GitHub 同源资产。
7. **先回放，后仿真**：回放能最快验证数据管线、渲染和 UX；全连接组 LIF 仿真单独评估。

## 3. 目标架构

```mermaid
flowchart TD
  A[首页/实验室：静态电脑 SVG] -->|点击开机| B[加载 manifest]
  B --> C{用户确认?}
  C -- 否 --> A
  C -- 是 --> D[Web Worker 解析/校验 hash]
  D --> E{WebGPU 可用?}
  E -- 是 --> F[WebGPU compute + Three.js 渲染]
  E -- 否 --> G[WebGL2 渲染 + WASM/CPU 回放]
  F --> H[Cache API / IndexedDB 缓存]
  G --> H
  H --> I[3D 场景 / 回放 / 子图仿真]
```

### 数据流

```text
flygo_data.npz
  -> scripts/build-flygo-web-data.mjs（未来）
  -> positions.bin + edges-*.bin + weights-*.bin + manifest.json
  -> GitHub Release 资产（大文件）或 public/lab/flygo/（小 demo）
  -> 用户点击后按 chunk 拉取
  -> Worker 校验/解析
  -> GPU buffer / WASM 内存
```

## 4. 分期路线

### Phase 0：元数据动态化（已完成）

- 版本从组织仓库读取；
- 构建前同步，失败回退；
- 页面显示 `asOf` 和来源；
- 不再手改版本号。

**验收**：改组织仓库的 release 后，下一次构建页面版本自动变化；断网构建仍能出页面。

### Phase 1：静态电脑入口（下一步，优先）

- 首页或实验室入口改成一台“电脑”：
  - 纯 SVG/CSS，无 WebGL；
  - 屏幕、键盘、电源灯；
  - 桌面/屏幕上只放一个“开机”按钮；
  - 首屏不请求 flygo 数据。
- 点击后：
  - 显示加载面板：数据大小、用途、GPU/CPU、取消按钮；
  - 用户确认后才 `fetch` manifest；
  - 加载失败可回退到“只看回放/只看项目记录”。
- 可访问性：
  - 键盘可开机；
  - `prefers-reduced-motion` 关闭开机动画；
  - 移动端不默认加载 3D。

**验收**：

- 页面初始网络面板中，flygo 数据请求数为 0；
- 点击前无 WebGPU 设备创建；
- 点击后有明确进度、取消和错误提示；
- 移动端 390px 下电脑入口不变形。

### Phase 2：浏览器回放（WebGL2 + Three.js）

- 先不做实时仿真，做**预计算回放**：
  - 每局五子棋的对局状态、神经元活动降采样、关键帧；
  - 数据体积目标：首包 < 5 MB；
  - Three.js 点云 + 简化边/活动热力图；
  - 播放/暂停/拖动时间轴。
- 使用现有 `flygo/web` 的 Three.js 经验，但去掉服务端依赖。
- 数据来源：Release 资产或同源静态文件；manifest 带 hash。

**验收**：

- 166,700 个神经元位置能渲染为点云；
- 回放不依赖 Python 服务；
- 中端笔记本 30fps 以上；
- 移动端可降级为 2D 活动图。

### Phase 3：WebGPU 子图仿真

- 先做**子图**：10k 神经元 / 百万级突触，不直接上 25.58M。
- 计算：
  - WebGPU compute shader 跑 LIF 更新；
  - 或 Rust `wgpu` → WASM 作为 fallback；
  - 解析、上传、缓存放 Web Worker。
- 渲染：
  - Three.js WebGPURenderer 或 WebGL2；
  - 不支持 WebGPU 时自动走 WebGL2 + WASM/CPU。
- 交互：
  - 点击“使用本机 GPU 运行”后才创建 `GPUDevice`；
  - 显示 GPU 名称/后端/帧率，不静默使用；
  - 页面隐藏时暂停，避免偷跑算力。

**验收**：

- `navigator.gpu` 不存在时无报错，自动降级；
- 子图可跑固定 tick，结果与 Python 参考实现对齐；
- 有性能/内存上限，超过则停止并提示；
- 不上传数据、不依赖第三方 CDN。

### Phase 4：完整连接组 / 分块流式加载

- 完整 166,700 / 25.58M 需要重新设计数据：
  - 位置：166,700 × 3 × float32 ≈ 2.0 MB；
  - 突触边表按 uint32 对：25.58M × 8 ≈ 204.7 MB，不能首屏直拉；
  - 权重 float16：约 51 MB；
  - 需要 CSR/分块/采样/LOD，或只加载当前活跃子图。
- 方案：
  - manifest 列出 chunk、字节数、hash、依赖；
  - 按需加载邻接块，Cache API/IndexedDB 缓存；
  - 渲染层限制边数，保留点云和采样边；
  - 桌面端可请求更高精度，移动端默认回放。
- **不建议**在页面进入时自动拉 86.9 MB npz。

**验收**：

- 首次交互前零大文件请求；
- 任意 chunk 失败可重试/降级；
- 内存峰值有上限；
- 数据许可证与署名随 manifest 展示。

### Phase 5：3D 环境与主站电脑化

- 主站首屏从“静态电脑”逐步升级为可交互的 3D 工作台；
- 仍遵守“点击后才加载”：
  - 静态电脑是 LCP；
  - 3D 场景是点击后的增强层；
  - 不做自动全景/自动模型加载。
- 场景优先级：
  1. 电脑桌面/终端/博客窗口；
  2. 果蝇实验台；
  3. 连接组点云/回放；
  4. 实时子图仿真。

**验收**：

- 首屏 Lighthouse 性能不因 3D 下降；
- 关闭 JS 仍能看到静态电脑和项目入口；
- 低端设备有明确降级路径。

## 5. 数据契约（草案）

```json
{
  "schema": 1,
  "version": "2026.12.13",
  "source": "MaleCNS v1.0 / flygo",
  "license": "CC BY 4.0",
  "counts": {
    "neurons": 166700,
    "synapses": 25582938,
    "withCentroid": 166576
  },
  "files": [
    { "name": "positions.bin", "bytes": 2000400, "sha256": "..." },
    { "name": "edges-000.bin", "bytes": 8388608, "sha256": "..." }
  ],
  "chunks": [
    { "id": "edges-000", "neurons": [0, 9999], "bytes": 8388608 }
  ]
}
```

规则：

- manifest 本身小（< 50 KB）；
- 每个二进制文件有 hash；
- 显示数据来源、许可证、生成时间；
- 不把 manifest 当可信代码执行；
- 版本不可变，更新用新目录/新 tag。

## 6. 技术选型

| 层 | 首选 | 备选 | 说明 |
| --- | --- | --- | --- |
| 渲染 | Three.js WebGL2 | Three.js WebGPURenderer / Babylon.js | 先用 WebGL2 覆盖大多数设备 |
| 计算 | WebGPU compute | Rust/wgpu → WASM；CPU Worker | 只有用户点击并支持时启用 |
| 数据解析 | Web Worker + ArrayBuffer | WASM parser | 避免主线程卡顿 |
| 缓存 | Cache API / IndexedDB | 内存 | 按 manifest/hash 失效 |
| 2D 降级 | Canvas / SVG | 静态回放图 | 移动端/无 GPU |
| 入口 | 静态 SVG 电脑 | CSS 3D | 首屏不依赖 WebGL |

WebGPU 注意：

- 需要安全上下文（HTTPS / localhost）；
- `navigator.gpu` 不是所有浏览器都有；
- 设备创建/着色器编译可能失败，必须 try/catch；
- 不上来就请求 `requestAdapter`；点击后再做；
- 不把 GPU 型号用于指纹或上传。

## 7. 性能与体验预算

| 项 | 目标 |
| --- | --- |
| 首屏 flygo 请求 | 0 |
| 点击前 WebGPU 设备 | 0 |
| manifest | < 50 KB |
| 首个回放包 | < 5 MB |
| 子图仿真数据 | < 30 MB（桌面） |
| 移动端默认 | 回放/2D，不默认 WebGPU |
| 页面隐藏 | 暂停计算 |
| 失败 | 可取消、可重试、可降级 |

## 8. 安全 / 隐私 / 许可证

- 本地计算，不上传连接组数据；
- 不引入第三方遥测；
- manifest 和二进制文件走同源或 GitHub Release，带 hash；
- 不在页面里 `eval` 数据；
- MaleCNS v1.0 数据 CC BY 4.0，flybody Apache-2.0，Three.js MIT；页面/仓库保留 `THIRD_PARTY_NOTICES`；
- 不把 86.9 MB npz 直接塞进 Git 历史；大文件走 Release 或明确的资产目录；
- 用户点击后才使用 GPU/网络，不用“默认开启”换性能。

## 9. 仓库文件规划

```text
LAB_ROADMAP.md                     # 本文件
scripts/sync-lab-data.mjs          # 已存在：版本元数据同步
src/data/lab.generated.json         # 已存在：可追踪兜底快照
src/pages/lab/index.astro           # 已接入动态版本
scripts/build-flygo-web-data.mjs    # 未来：npz -> web chunks
public/lab/flygo/                   # 未来：小 demo/manifest（可选）
```

大文件策略：

- 小 manifest/小回放：可进仓库；
- 86.9 MB npz / 200 MB 边表：不进 Git 历史，走 Release 资产；
- 如需 LFS，单独评估，不默认开启。

## 10. 当前不做

- 不做完整 25.58M 突触的首屏自动加载；
- 不做无用户点击的 WebGPU 初始化；
- 不做“看起来能跑”的假 demo；
- 不在博客主站首屏自动拉 3D 场景；
- 不把 flygo 的 Python 服务端直接暴露成公网 API。

## 11. 下一步（按顺序）

1. Phase 1：静态电脑入口 + 点击后加载面板；
2. Phase 2：预计算回放 + WebGL2 点云；
3. 数据管线：npz → manifest + 二进制 chunk；
4. Phase 3：10k 神经元子图 WebGPU 实验；
5. Phase 4：完整数据的分块/缓存/LOD；
6. Phase 5：3D 工作台。

优先做 1 和 2，不要先啃完整连接组。入口、数据契约、降级路径定清楚，后面的 3D 才有地方长。
