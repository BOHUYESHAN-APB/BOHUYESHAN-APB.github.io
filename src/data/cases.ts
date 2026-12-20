export type CaseLink = {
  label: string
  href: string
  external?: boolean
}

export type CaseMetric = {
  value: string
  label: string
  note?: string
}

export type CaseSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

export type CaseEvidence = {
  claim: string
  value: string
  source: CaseLink
}

export type CaseStudy = {
  slug: string
  number: string
  title: string
  kicker: string
  subtitle: string
  summary: string
  domain: string
  status: string
  scope: string
  timeline: string
  stack: string[]
  links: CaseLink[]
  metrics: CaseMetric[]
  architecture: { label: string; note: string }[]
  sections: CaseSection[]
  evidence: CaseEvidence[]
}

export type CaseIndexItem = {
  number: string
  title: string
  kicker: string
  summary: string
  domain: string
  status: string
  href: string
  external?: boolean
  detail?: boolean
}

export const caseIndex: CaseIndexItem[] = [
  {
    number: '01',
    title: 'Linxira OS',
    kicker: 'Scientific workstation',
    summary: '面向科研工作站的 Arch Linux：安装、签名仓库、桌面与无头计算，在同一条可复现链路上交付。',
    domain: '系统 / 发行版',
    status: '可下载',
    href: '/cases/linxira-os/',
    detail: true
  },
  {
    number: '02',
    title: 'Linxira Bio SDK',
    kicker: 'Local-first bioinformatics',
    summary: '一套本地优先的生信执行引擎，CLI、桌面 UI、MCP 与 Python SDK 共用同一份能力契约。',
    domain: '生信工具链',
    status: '已发布',
    href: '/cases/linxira-bio-sdk/',
    detail: true
  },
  {
    number: '03',
    title: 'Zeta',
    kicker: 'Terminal-first agent workspace',
    summary: '基于 OMP 的 coding agent 发行版：把会话、终端、编辑器、插件和 agent mesh 收进一个终端优先的工作台。',
    domain: 'Agent / 开发环境',
    status: 'v1.5.27',
    href: 'https://github.com/Linxira-OS/linxira-zeta',
    external: true
  },
  {
    number: '04',
    title: 'flygo',
    kicker: 'AI for Science',
    summary: '用真实果蝇连接组仿真两只大脑下五子棋：166,700 个神经元、25,582,938 个突触。',
    domain: '连接组 / 仿真',
    status: '实验',
    href: 'https://github.com/BOHUYESHAN-APB/flygo',
    external: true
  },
  {
    number: '05',
    title: '荞麦籽粒检测',
    kicker: 'Applied computer vision',
    summary: 'PP-YOLOE+ 荞麦籽粒检测与多端推理；树莓派 5 上 NCNN 307ms、ONNX 561ms。',
    domain: '视觉 / 边缘推理',
    status: '开源',
    href: 'https://github.com/BOHUYESHAN-APB/Buckwheat-seed-quality',
    external: true
  },
  {
    number: '06',
    title: '菌落计数',
    kicker: 'Microscopy vision',
    summary: 'CNN 菌落检测、分类计数与抑菌圈分析；公开仓库只含少量实现，模型和完整系统需单独联系。配套发明专利 202510091154.4。',
    domain: '视觉 / 科研工具',
    status: '专利 / 部分公开',
    href: 'https://github.com/BOHUYESHAN-APB/CNN-MicroAI-Colony',
    external: true
  }
]

export const caseStudies: CaseStudy[] = [
  {
    slug: 'linxira-os',
    number: '01',
    title: 'Linxira OS',
    kicker: 'Scientific workstation · Arch Linux',
    subtitle: '把一台科研工作站从裸机到可复现计算环境，压进一条可验证的安装链路。',
    summary:
      '面向科学计算的 Arch Linux 发行版。重点不在“又一个 Linux”，而在安装、软件来源、桌面/无头模式和故障恢复能不能被同一条链路解释。',
    domain: '系统 / 发行版',
    status: '可下载',
    scope: '独立设计 / 构建',
    timeline: '持续维护',
    stack: ['Arch Linux', 'Python', 'KDE Plasma', 'COSMIC', 'Rust'],
    links: [
      { label: '官网', href: 'https://linxira-os.github.io/zh/', external: true },
      { label: '下载', href: 'https://linxira-os.github.io/zh/download/', external: true },
      { label: '文档', href: 'https://linxira-os.github.io/zh/docs/', external: true },
      { label: 'GitHub', href: 'https://github.com/Linxira-OS', external: true }
    ],
    metrics: [
      { value: '2026.12.05', label: '当前 ISO', note: '版本快照' },
      { value: '5.54 GB', label: '安装镜像', note: 'x86_64' },
      { value: 'KDE / COSMIC / Headless', label: '运行形态', note: '同一基线' },
      { value: 'Timeshift + 双内核', label: '故障兜底', note: '可回滚' }
    ],
    architecture: [
      { label: 'ISO', note: '离线安装介质' },
      { label: 'Installer', note: '安装与首次配置' },
      { label: 'Signed repo', note: '签名软件来源' },
      { label: 'Desktop / Headless', note: '同一系统基线' },
      { label: 'Recovery', note: '快照与双内核' }
    ],
    sections: [
      {
        id: 'problem',
        title: '问题',
        paragraphs: [
          '科研工作站的装机过程通常被拆成很多段：系统镜像、桌面选择、驱动、软件源、Python/生信环境、无头计算和故障恢复分别由不同工具负责。装完之后能不能复现，往往没有一条清楚的链路。',
          'Linxira OS 先解决这条链路本身：从镜像到软件来源，再到桌面或无头运行，以及出事后的回退。'
        ]
      },
      {
        id: 'constraints',
        title: '约束',
        bullets: [
          '离线可安装：安装介质本身要能完成系统落地。',
          '软件来源可验证：仓库有签名，安装器不把来源和安装混在一起。',
          '同一基线支持桌面与无头：KDE Plasma、COSMIC 和 headless 不做成三套无关系统。',
          '故障可回退：系统快照、双内核兜底要进入交付范围。',
          '个人维护：复杂度必须能被一个人长期解释和维护。'
        ]
      },
      {
        id: 'system',
        title: '系统',
        paragraphs: [
          '它是一条从介质到运行环境的纵向链路，而不是一组并列的安装脚本：'
        ],
        bullets: [
          'ISO 提供离线安装介质和可验证的构建入口。',
          '安装器负责系统落地、桌面选择和首次配置。',
          '签名仓库提供后续软件来源，避免“装完就失联”。',
          '桌面与 headless 共享同一套系统基线。',
          'Timeshift 快照和双内核负责故障后的回退。'
        ]
      },
      {
        id: 'delivered',
        title: '交付',
        paragraphs: [
          '当前公开产物是一份可下载的 ISO，以及围绕它的下载页、文档和仓库入口。具体版本与下载地址以官网为准。'
        ]
      },
      {
        id: 'tradeoffs',
        title: '取舍',
        paragraphs: [
          '选择 Arch 作为基线，换来的是签名仓库、滚动更新，以及桌面和 headless 共用一套系统；代价是升级风险必须由回退机制接住。Timeshift 快照和双内核就是为这部分兜底。',
          '不把“支持更多”当成目标；先把离线安装、软件来源、桌面/无头和回退这四件事做完整。'
        ]
      }
    ],
    evidence: [
      {
        claim: '当前发行版本',
        value: '2026.12.05',
        source: { label: '下载页', href: 'https://linxira-os.github.io/zh/download/', external: true }
      },
      {
        claim: '安装镜像体积',
        value: '5.54 GB',
        source: { label: 'Linxira OS 官网', href: 'https://linxira-os.github.io/zh/', external: true }
      },
      {
        claim: '软件来源与安装',
        value: '签名 Arch 仓库',
        source: { label: 'Linxira-OS/packages', href: 'https://github.com/Linxira-OS/packages', external: true }
      },
      {
        claim: '文档与版本说明',
        value: 'Linxira Wiki',
        source: { label: 'linxira-wiki', href: 'https://github.com/Linxira-OS/linxira-wiki', external: true }
      }
    ]
  },
  {
    slug: 'linxira-bio-sdk',
    number: '02',
    title: 'Linxira Bio SDK',
    kicker: 'Local-first bioinformatics · Python / Rust',
    subtitle: '一套本地优先的生信执行引擎，让 CLI、桌面 UI、MCP 和 Python SDK 跑在同一份能力契约上。',
    summary:
      '不是给每个分析重新生成一段脚本，而是把可测试的能力、作业契约和结果结构固定下来；数据与计算留在本地。',
    domain: '生信工具链',
    status: '已发布',
    scope: '引擎、CLI、SDK 与分发',
    timeline: '持续维护',
    stack: ['Rust', 'Python', 'egui', 'MCP', 'Bioconda', 'PyPI'],
    links: [
      { label: '官网', href: 'https://linxira-os.github.io/bio-sdk/zh/', external: true },
      { label: 'GitHub', href: 'https://github.com/Linxira-OS/linxira-bio-sdk', external: true },
      { label: 'PyPI', href: 'https://pypi.org/project/linxira-bio-sdk/', external: true },
      { label: 'Bioconda', href: 'https://anaconda.org/bioconda/linxira-bio', external: true }
    ],
    metrics: [
      { value: 'v1.1.5', label: '当前引擎', note: 'Bioconda' },
      { value: '0.1.0', label: 'Python SDK', note: 'PyPI' },
      { value: '4', label: '访问面', note: 'UI / CLI / MCP / SDK' },
      { value: '35', label: 'agent skills', note: '本地能力目录' }
    ],
    architecture: [
      { label: 'Worker', note: '共享执行契约' },
      { label: 'Capability catalog', note: '版本化能力' },
      { label: 'CLI / UI / MCP / SDK', note: '四个访问面' },
      { label: 'Local data', note: '不上传、不依赖云' }
    ],
    sections: [
      {
        id: 'problem',
        title: '问题',
        paragraphs: [
          '生信分析很容易变成“每次都重新生成一段脚本”：依赖版本、输入路径、参数、结果格式和错误处理都散落在不同地方。分析能跑，但下一次不一定能复现。',
          'Linxira Bio SDK 把可测试的分析能力、统一的作业契约和结果 envelope 固定下来，再把它们暴露给不同客户端。'
        ]
      },
      {
        id: 'constraints',
        title: '约束',
        bullets: [
          '本地优先：分析数据不要求上传，不依赖云端服务。',
          '一个引擎：桌面 UI、CLI、MCP 和 Python SDK 不能各自实现一套计算逻辑。',
          '统一结果结构：job_id、capability、status、result、provenance、warnings 在四个访问面上一致。',
          '可分发：源码、CLI、Python SDK 与 Linux 包要走不同的发布渠道。',
          '边界明确：不支持的目标不假装支持，macOS 目前不是已打包目标。'
        ]
      },
      {
        id: 'system',
        title: '系统',
        paragraphs: [
          '核心不是某个命令，而是 worker 和 capability catalog 之间的契约：所有客户端都通过同一个 worker 执行，读同一份版本化能力目录。'
        ],
        bullets: [
          'Rust worker 负责确定性执行与结果 envelope。',
          'Capability catalog 把能力、版本和输入输出约束变成机器可读的目录。',
          '桌面 UI（egui）负责交互、图表和本地结构查看。',
          'CLI、MCP server 和 Python SDK 是访问面，不是第二套引擎。'
        ]
      },
      {
        id: 'delivered',
        title: '交付',
        paragraphs: [
          '当前发行链路同时覆盖 GitHub Releases、PyPI 和 Bioconda：桌面/CLI/MCP 走原生发行包，Python 调用走 PyPI，Linux 用户可以通过 Bioconda 安装。'
        ]
      },
      {
        id: 'tradeoffs',
        title: '取舍',
        paragraphs: [
          '本地 worker 的选择意味着不提供托管服务；换来的是数据不用离开机器、分析可离线执行。代价是用户需要自己安装原生 worker，而不是打开一个网页就能运行。',
          '分发边界也要讲清楚：PyPI 上的是 Python SDK；Bioconda 上的是 Linux 可执行工具链；两者不是同一个包的不同名字。'
        ]
      }
    ],
    evidence: [
      {
        claim: 'Bioconda 包',
        value: 'linxira-bio 1.1.5',
        source: { label: 'anaconda.org/bioconda/linxira-bio', href: 'https://anaconda.org/bioconda/linxira-bio', external: true }
      },
      {
        claim: 'Python SDK',
        value: 'linxira-bio-sdk 0.1.0',
        source: { label: 'PyPI', href: 'https://pypi.org/project/linxira-bio-sdk/', external: true }
      },
      {
        claim: '四种访问面',
        value: 'UI / CLI / MCP / SDK',
        source: { label: 'README', href: 'https://github.com/Linxira-OS/linxira-bio-sdk#software-form-and-access-surfaces', external: true }
      },
      {
        claim: '本地优先',
        value: '无需网络执行',
        source: { label: '项目文档', href: 'https://linxira-os.github.io/bio-sdk/zh/', external: true }
      }
    ]
  }
]
