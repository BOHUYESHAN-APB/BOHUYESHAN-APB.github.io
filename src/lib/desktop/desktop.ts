/* KDE-style desktop simulation: login, launcher, windows, iframe blog. */

type Theme = 'dark' | 'light'
type Wallpaper = 'aurora' | 'grid' | 'plain'
type AppId = 'blog' | 'terminal' | 'projects' | 'about' | 'settings' | 'lab' | 'fiq'

interface AppDef {
  id: AppId
  name: string
  description: string
  icon: string
  href?: string
  external?: string
}

interface DesktopApi {
  open: (id: AppId) => void
  close: (id: AppId) => void
  closeAll: () => void
  lock: () => void
  applyTheme: (theme: Theme) => void
  applyWallpaper: (wallpaper: Wallpaper) => void
  applyMotion: (reduce: boolean) => void
}

interface WindowRecord {
  el: HTMLElement
  task: HTMLButtonElement
  app: AppDef
}

const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`

const ICONS: Record<AppId, string> = {
  blog: svg(
    `<path d="M6 3h9l3 3v15H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>`
  ),
  terminal: svg(`<path d="m4 7 4 5-4 5"/><path d="M12 17h8"/>`),
  projects: svg(
    `<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>`
  ),
  about: svg(`<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>`),
  settings: svg(
    `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`
  ),
  lab: svg(
    `<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M8 15h8"/>`
  ),
  fiq: svg(
    `<ellipse cx="12" cy="12" rx="9.5" ry="3.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)" stroke-dasharray="2.4 1.6"/><path d="m9.5 9.5 3 2.5-3 2.5"/><path d="M13 14.5h2.5"/>`
  )
}

const APPS: AppDef[] = [
  { id: 'blog', name: '博客', description: '在窗口里读文章', icon: ICONS.blog, external: '/blog/' },
  { id: 'fiq', name: 'FIQ 登记处', description: '人机协作登记处 / 头像登记照', icon: ICONS.fiq, external: '/lab/fiq/' },
  { id: 'terminal', name: '终端', description: 'Konsole 模拟', icon: ICONS.terminal },
  { id: 'projects', name: '项目', description: 'Linxira / Bio SDK / Zeta', icon: ICONS.projects },
  { id: 'about', name: '关于', description: '这台桌面的说明', icon: ICONS.about },
  { id: 'settings', name: '设置', description: '主题、壁纸、动画', icon: ICONS.settings },
  { id: 'lab', name: '实验室', description: '返回 /lab/', icon: ICONS.lab, href: '/lab/' }
]

const appById = (id: string): AppDef | undefined => APPS.find((app) => app.id === id)

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;'
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '"':
        return '&quot;'
      default:
        return '&#39;'
    }
  })

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), Math.max(min, max))

const safeGet = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const safeSet = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private mode or storage disabled: the desktop still works without persistence.
  }
}

const sessionGet = (key: string): string | null => {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}

const sessionSet = (key: string, value: string): void => {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    // Ignore storage failures.
  }
}

const sessionRemove = (key: string): void => {
  try {
    sessionStorage.removeItem(key)
  } catch {
    // Ignore storage failures.
  }
}

class WindowManager {
  private openWindows = new Map<AppId, WindowRecord>()
  private activeId: AppId | null = null
  private z = 20

  constructor(
    private readonly layer: HTMLElement,
    private readonly tasks: HTMLElement,
    private readonly mount: (app: AppDef, body: HTMLElement) => void
  ) {}

  open(app: AppDef): void {
    const existing = this.openWindows.get(app.id)
    if (existing) {
      existing.el.classList.remove('is-minimized')
      this.focus(app.id)
      return
    }

    const rect = this.layer.getBoundingClientRect()
    const maxWidth = Math.max(240, rect.width - 24)
    const maxHeight = Math.max(180, rect.height - 24)
    const width = Math.min(app.id === 'blog' || app.id === 'fiq' ? 960 : 740, maxWidth)
    const height = Math.min(app.id === 'blog' || app.id === 'fiq' ? 620 : 540, maxHeight)
    const offset = (this.openWindows.size % 5) * 26
    const left = Math.min(
      Math.max(8, rect.width <= 720 ? 8 : 40 + offset),
      Math.max(8, rect.width - width - 8)
    )
    const top = Math.min(
      Math.max(8, rect.height <= 720 ? 8 : 34 + offset),
      Math.max(8, rect.height - height - 8)
    )

    const el = document.createElement('section')
    el.className = 'kd-window'
    el.dataset.app = app.id
    el.setAttribute('role', 'dialog')
    el.setAttribute('aria-label', app.name)
    el.style.width = `${width}px`
    el.style.height = `${height}px`
    el.style.left = `${left}px`
    el.style.top = `${top}px`

    el.innerHTML = `
      <div class="kd-titlebar">
        <span class="kd-titlebar-icon" aria-hidden="true">${app.icon}</span>
        <span class="kd-title">${escapeHtml(app.name)}</span>
        <div class="kd-window-controls">
          ${
            app.external
              ? '<button type="button" class="kd-winbtn" data-act="external" aria-label="在新标签打开" title="在新标签打开">↗</button>'
              : ''
          }
          <button type="button" class="kd-winbtn" data-act="minimize" aria-label="最小化">−</button>
          <button type="button" class="kd-winbtn" data-act="maximize" aria-label="最大化">□</button>
          <button type="button" class="kd-winbtn kd-winbtn-close" data-act="close" aria-label="关闭">×</button>
        </div>
      </div>
      <div class="kd-window-body"></div>
      <div class="kd-resize" aria-hidden="true"></div>
    `

    const titlebar = el.querySelector<HTMLElement>('.kd-titlebar')
    const body = el.querySelector<HTMLElement>('.kd-window-body')
    const resize = el.querySelector<HTMLElement>('.kd-resize')
    if (!titlebar || !body || !resize) return

    const task = document.createElement('button')
    task.type = 'button'
    task.className = 'kd-task'
    task.dataset.app = app.id
    task.title = app.name
    task.innerHTML = `<span class="kd-task-icon" aria-hidden="true">${app.icon}</span><span class="kd-task-label">${escapeHtml(app.name)}</span>`
    task.addEventListener('click', () => {
      const current = this.openWindows.get(app.id)
      if (!current) return
      if (current.el.classList.contains('is-minimized')) this.restore(app.id)
      else if (this.activeId === app.id) this.minimize(app.id)
      else this.focus(app.id)
    })

    this.layer.append(el)
    this.tasks.append(task)
    this.openWindows.set(app.id, { el, task, app })
    this.mount(app, body)

    el.querySelectorAll<HTMLButtonElement>('[data-act]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation()
        const action = button.dataset.act
        if (action === 'close') this.close(app.id)
        else if (action === 'minimize') this.minimize(app.id)
        else if (action === 'maximize') this.toggleMax(app.id)
        else if (action === 'external' && app.external) {
          window.open(app.external, '_blank', 'noopener,noreferrer')
        }
      })
    })

    el.addEventListener(
      'pointerdown',
      () => {
        this.focus(app.id)
      },
      true
    )

    this.bindDrag(el, titlebar, app.id)
    this.bindResize(el, resize)
    titlebar.addEventListener('dblclick', () => this.toggleMax(app.id))
    this.focus(app.id)
  }

  close(id: AppId): void {
    const record = this.openWindows.get(id)
    if (!record) return
    record.el.remove()
    record.task.remove()
    this.openWindows.delete(id)

    if (this.activeId !== id) return
    this.activeId = null
    const next = [...this.openWindows.entries()].sort(
      (a, b) => Number(b[1].el.style.zIndex || 0) - Number(a[1].el.style.zIndex || 0)
    )[0]
    if (next) this.focus(next[0])
  }

  closeAll(): void {
    for (const id of [...this.openWindows.keys()]) this.close(id)
    this.activeId = null
  }

  private restore(id: AppId): void {
    const record = this.openWindows.get(id)
    if (!record) return
    record.el.classList.remove('is-minimized')
    this.focus(id)
  }

  private minimize(id: AppId): void {
    const record = this.openWindows.get(id)
    if (!record) return
    record.el.classList.add('is-minimized')
    if (this.activeId === id) {
      this.activeId = null
      record.el.classList.remove('is-active')
      record.task.classList.remove('is-active')
    }
  }

  private toggleMax(id: AppId): void {
    const record = this.openWindows.get(id)
    if (!record) return
    record.el.classList.toggle('is-max')
    this.focus(id)
  }

  private focus(id: AppId): void {
    const record = this.openWindows.get(id)
    if (!record) return
    this.z += 1
    this.activeId = id
    record.el.style.zIndex = String(this.z)
    for (const [key, item] of this.openWindows) {
      const active = key === id
      item.el.classList.toggle('is-active', active)
      item.task.classList.toggle('is-active', active)
    }
  }

  private bindDrag(el: HTMLElement, handle: HTMLElement, id: AppId): void {
    handle.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return
      if ((event.target as HTMLElement | null)?.closest('button')) return
      if (el.classList.contains('is-max')) return

      this.focus(id)
      const startX = event.clientX
      const startY = event.clientY
      const startLeft = el.offsetLeft
      const startTop = el.offsetTop
      const maxLeft = Math.max(0, this.layer.clientWidth - el.offsetWidth)
      const maxTop = Math.max(0, this.layer.clientHeight - el.offsetHeight)

      const onMove = (move: PointerEvent) => {
        el.style.left = `${clamp(startLeft + move.clientX - startX, 0, maxLeft)}px`
        el.style.top = `${clamp(startTop + move.clientY - startY, 0, maxTop)}px`
      }

      const onUp = () => {
        el.classList.remove('is-dragging')
        document.body.classList.remove('kd-dragging')
        document.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerup', onUp)
      }

      el.classList.add('is-dragging')
      document.body.classList.add('kd-dragging')
      document.addEventListener('pointermove', onMove)
      document.addEventListener('pointerup', onUp)
      event.preventDefault()
    })
  }

  private bindResize(el: HTMLElement, handle: HTMLElement): void {
    handle.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return
      event.preventDefault()
      event.stopPropagation()

      const startX = event.clientX
      const startY = event.clientY
      const startWidth = el.offsetWidth
      const startHeight = el.offsetHeight
      const maxWidth = this.layer.clientWidth - el.offsetLeft
      const maxHeight = this.layer.clientHeight - el.offsetTop

      const onMove = (move: PointerEvent) => {
        el.style.width = `${clamp(startWidth + move.clientX - startX, 240, maxWidth)}px`
        el.style.height = `${clamp(startHeight + move.clientY - startY, 180, maxHeight)}px`
      }

      const onUp = () => {
        document.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerup', onUp)
      }

      document.addEventListener('pointermove', onMove)
      document.addEventListener('pointerup', onUp)
    })
  }
}

function mountTerminal(body: HTMLElement, api: DesktopApi): void {
  body.innerHTML = `
    <div class="kd-term">
      <div class="kd-term-output" aria-live="polite"></div>
      <form class="kd-term-form">
        <span class="kd-term-prompt">bohuyeshan@kde-sim:~$</span>
        <input class="kd-term-input" type="text" autocomplete="off" spellcheck="false" aria-label="终端输入" />
      </form>
    </div>
  `

  const output = body.querySelector<HTMLElement>('.kd-term-output')
  const form = body.querySelector<HTMLFormElement>('.kd-term-form')
  const input = body.querySelector<HTMLInputElement>('.kd-term-input')
  if (!output || !form || !input) return

  const print = (text: string, className = ''): void => {
    const line = document.createElement('div')
    line.className = `kd-term-line ${className}`.trim()
    line.textContent = text
    output.append(line)
    output.scrollTop = output.scrollHeight
  }

  const history: string[] = []
  let historyIndex = 0

  const run = (raw: string): void => {
    const command = raw.trim()
    if (!command) return
    history.push(command)
    historyIndex = history.length
    const [name, ...args] = command.split(/\s+/)

    switch (name) {
      case 'help':
        print(
          [
            '可用命令：',
            '  help       显示帮助',
            '  about      关于这个模拟桌面',
            '  blog       在窗口里打开博客',
            '  projects   打开项目窗口',
            '  lab        回到 /lab/',
            '  ls pwd whoami date',
            '  neofetch   模拟系统信息',
            '  sudo       试试看',
            '  flygo      果蝇项目状态',
            '  registry   打开 FIQ 人机协作登记处',
            '  clear      清屏',
            '  exit       关闭终端窗口'
          ].join('\n')
        )
        break
      case 'about':
        print(
          '这是一个 KDE Plasma 风格的网页模拟桌面：登录是假的，窗口是真的，博客用 iframe 嵌套。'
        )
        break
      case 'blog':
        print('正在打开博客窗口…')
        api.open('blog')
        break
      case 'projects':
        print('正在打开项目窗口…')
        api.open('projects')
        break
      case 'lab':
        print('实验室在 /lab/；开始菜单里也能回去。')
        break
      case 'ls':
        print('博客  项目  关于  设置  实验室')
        break
      case 'pwd':
        print('/home/bohuyeshan')
        break
      case 'whoami':
        print('bohuyeshan')
        break
      case 'date':
        print(new Date().toLocaleString('zh-CN'))
        break
      case 'uname':
        print('Linux kde-sim 6.8.0-sim #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux')
        break
      case 'neofetch':
        print(
          [
            '      .---.        bohuyeshan@kde-sim',
            '     /     \\       -------------------',
            '     |  K  |       OS: KDE Plasma (simulated)',
            '     \\     /       Shell: kd-sh 1.0',
            "      '---'        Theme: Breeze Dark",
            '                   Windows: HTML/CSS + TypeScript',
            '                   Blog: iframe /blog/'
          ].join('\n')
        )
        break
      case 'sudo':
        print('bohuyeshan is not in the sudoers file. 此事件已被模拟器记录。')
        break
      case 'flygo':
        print('果蝇五子棋 demo 暂缓：先把桌面和博客入口做稳。')
        break
      case 'registry':
        print('正在打开 FIQ 人机协作登记处…')
        api.open('fiq')
        break
      case 'clear':
        output.replaceChildren()
        break
      case 'exit':
        api.close('terminal')
        break
      default:
        print(`kd-sh: command not found: ${name}`)
        break
    }

    if (name === 'lab') {
      window.open('/lab/', '_blank', 'noopener,noreferrer')
    }
    if (args.length > 0 && name === 'echo') print(args.join(' '))
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const raw = input.value
    input.value = ''
    print(`bohuyeshan@kde-sim:~$ ${raw}`, 'kd-term-echo')
    run(raw)
  })

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      historyIndex = Math.max(0, historyIndex - 1)
      input.value = history[historyIndex] ?? ''
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      historyIndex = Math.min(history.length, historyIndex + 1)
      input.value = history[historyIndex] ?? ''
    }
  })

  body.addEventListener('click', () => input.focus())
  requestAnimationFrame(() => input.focus())
  print('KDE 模拟终端 · 输入 help 查看命令')
}

function mountProjects(body: HTMLElement): void {
  body.innerHTML = `
    <div class="kd-pane">
      <h2>项目</h2>
      <p>这里只放入口；版本、下载和细节以官网与仓库为准。</p>
      <div class="kd-project-list">
        <div class="kd-project">
          <a href="https://linxira-os.github.io/zh/" target="_blank" rel="noopener noreferrer">Linxira OS</a>
          <span>面向科学计算的 Arch Linux；2026.10.31-r2，107 条软件目录。</span>
        </div>
        <div class="kd-project">
          <a href="https://linxira-os.github.io/bio-sdk/zh/" target="_blank" rel="noopener noreferrer">Linxira Bio SDK</a>
          <span>本地优先生信工具链；Rust 引擎 + CLI + agent skills。</span>
        </div>
        <div class="kd-project">
          <a href="https://github.com/Linxira-OS/linxira-zeta" target="_blank" rel="noopener noreferrer">Zeta</a>
          <span>基于 OMP 的 coding agent 发行版与 agent 开发环境。</span>
        </div>
        <div class="kd-project">
          <a href="https://github.com/BOHUYESHAN-APB/flygo" target="_blank" rel="noopener noreferrer">flygo</a>
          <span>真实果蝇连接组双脑五子棋；网页 demo 暂缓。</span>
        </div>
        <div class="kd-project">
          <a href="/lab/">实验室</a>
          <span>项目、实验队列和阅读路径的入口。</span>
        </div>
        <div class="kd-project">
          <a href="/lab/fiq/" target="_blank" rel="noopener noreferrer">FIQ · 人机协作登记处</a>
          <span>前沿智能议事会：降临 / 拯救 / 幸存；本地生成确定性 SHA-256 内容哈希与登记证。</span>
        </div>
      </div>
    </div>
  `
}

function mountAbout(body: HTMLElement): void {
  body.innerHTML = `
    <div class="kd-pane">
      <h2>关于这台桌面</h2>
      <p>这是一个 KDE Plasma 风格的网页模拟，不是真的 Plasma 会话，也不执行真实登录。</p>
      <ul>
        <li>密码不校验、不发送、不保存；会话只存在当前标签页的 sessionStorage。</li>
        <li>博客窗口是 iframe，关闭窗口就停止加载。</li>
        <li>没有外部 3D 资源；窗口、图标和壁纸都是 HTML/CSS/SVG。</li>
      </ul>
      <p>KDE 是 KDE e.V. 的商标；这里是风格模拟，非官方项目。</p>
      <p><a href="/lab/">返回实验室</a> · <a href="/about/">关于博客</a> · <a href="https://github.com/BOHUYESHAN-APB" target="_blank" rel="noopener noreferrer">GitHub ↗</a></p>
    </div>
  `
}

function mountSettings(body: HTMLElement, api: DesktopApi): void {
  body.innerHTML = `
    <div class="kd-pane">
      <h2>桌面设置</h2>
      <p>这些设置只影响模拟桌面，不改博客主题。</p>
      <h3>主题</h3>
      <div class="kd-settings-row">
        <button type="button" class="kd-choice" data-kd-theme="dark">Breeze Dark</button>
        <button type="button" class="kd-choice" data-kd-theme="light">Breeze Light</button>
      </div>
      <h3>壁纸</h3>
      <div class="kd-settings-row">
        <button type="button" class="kd-choice" data-kd-wallpaper="aurora">Aurora</button>
        <button type="button" class="kd-choice" data-kd-wallpaper="grid">Grid</button>
        <button type="button" class="kd-choice" data-kd-wallpaper="plain">Plain</button>
      </div>
      <h3>动画</h3>
      <label class="kd-check"><input id="kd-motion-toggle" type="checkbox" /> 减少动画</label>
      <h3>会话</h3>
      <div class="kd-settings-row">
        <button type="button" class="kd-choice" data-kd-reset>关闭所有窗口</button>
        <button type="button" class="kd-choice" data-kd-lock>锁定桌面</button>
      </div>
    </div>
  `

  body.querySelectorAll<HTMLButtonElement>('[data-kd-theme]').forEach((button) => {
    button.addEventListener('click', () => {
      api.applyTheme(button.dataset.kdTheme === 'light' ? 'light' : 'dark')
    })
  })

  body.querySelectorAll<HTMLButtonElement>('[data-kd-wallpaper]').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.kdWallpaper
      api.applyWallpaper(value === 'grid' || value === 'plain' ? value : 'aurora')
    })
  })

  const motion = body.querySelector<HTMLInputElement>('#kd-motion-toggle')
  if (motion) {
    motion.checked = document.documentElement.classList.contains('kd-reduce-motion')
    motion.addEventListener('change', () => api.applyMotion(motion.checked))
  }

  body.querySelector('[data-kd-reset]')?.addEventListener('click', () => api.closeAll())
  body.querySelector('[data-kd-lock]')?.addEventListener('click', () => api.lock())
}

function mountApp(app: AppDef, body: HTMLElement, api: DesktopApi): void {
  body.replaceChildren()
  switch (app.id) {
    case 'blog': {
      const frame = document.createElement('iframe')
      frame.className = 'kd-iframe'
      frame.src = '/blog/'
      frame.title = '博客'
      frame.loading = 'eager'
      body.append(frame)
      break
    }
    case 'fiq': {
      const frame = document.createElement('iframe')
      frame.className = 'kd-iframe'
      frame.src = '/lab/fiq/'
      frame.title = 'FIQ 人机协作登记处'
      frame.loading = 'eager'
      body.append(frame)
      break
    }
    case 'terminal':
      mountTerminal(body, api)
      break
    case 'projects':
      mountProjects(body)
      break
    case 'about':
      mountAbout(body)
      break
    case 'settings':
      mountSettings(body, api)
      break
    default:
      break
  }
}

export function initDesktop(): void {
  if (document.documentElement.dataset.kdReady === '1') return
  document.documentElement.dataset.kdReady = '1'

  const need = <T extends HTMLElement>(id: string): T => {
    const element = document.getElementById(id)
    if (!element) throw new Error(`Desktop element #${id} is missing`)
    return element as T
  }

  const login = need<HTMLElement>('kd-login')
  const desktop = need<HTMLElement>('kd-desktop')
  const loginForm = need<HTMLFormElement>('kd-login-form')
  const password = need<HTMLInputElement>('kd-password')
  const layer = need<HTMLElement>('kd-windows')
  const tasks = need<HTMLElement>('kd-tasks')
  const icons = need<HTMLElement>('kd-icons')
  const startButton = need<HTMLButtonElement>('kd-start')
  const menu = need<HTMLElement>('kd-menu')
  const menuSearch = need<HTMLInputElement>('kd-menu-search')
  const menuGrid = need<HTMLElement>('kd-menu-grid')
  const menuEmpty = need<HTMLElement>('kd-menu-empty')
  const clock = need<HTMLTimeElement>('kd-clock')
  const shutdown = need<HTMLElement>('kd-shutdown')
  const shutdownStatus = need<HTMLElement>('kd-shutdown-status')
  const reboot = need<HTMLButtonElement>('kd-reboot')

  let wm: WindowManager | null = null
  let menuButtons: HTMLButtonElement[] = []
  let shutdownTimer: number | null = null

  const updateClock = (): void => {
    const now = new Date()
    clock.textContent = new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now)
    clock.title = now.toLocaleString('zh-CN')
    clock.dateTime = now.toISOString()
  }

  const applyTheme = (theme: Theme): void => {
    document.documentElement.classList.toggle('kd-light', theme === 'light')
    safeSet('kd-theme', theme)
    const themeButton = document.getElementById('kd-theme-btn')
    if (themeButton) {
      themeButton.textContent = theme === 'light' ? '☾' : '☀'
      themeButton.setAttribute('aria-label', theme === 'light' ? '切换到深色' : '切换到浅色')
    }
    document.querySelectorAll<HTMLElement>('[data-kd-theme]').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.kdTheme === theme)
    })
  }

  const applyWallpaper = (wallpaper: Wallpaper): void => {
    desktop.dataset.wallpaper = wallpaper
    safeSet('kd-wallpaper', wallpaper)
    document.querySelectorAll<HTMLElement>('[data-kd-wallpaper]').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.kdWallpaper === wallpaper)
    })
  }

  const applyMotion = (reduce: boolean): void => {
    document.documentElement.classList.toggle('kd-reduce-motion', reduce)
    safeSet('kd-motion', reduce ? 'off' : 'on')
    const toggle = document.getElementById('kd-motion-toggle')
    if (toggle instanceof HTMLInputElement) toggle.checked = reduce
  }

  const closeMenu = (): void => {
    menu.hidden = true
    startButton.setAttribute('aria-expanded', 'false')
  }

  const openMenu = (): void => {
    menu.hidden = false
    startButton.setAttribute('aria-expanded', 'true')
    menuSearch.value = ''
    filterMenu('')
    requestAnimationFrame(() => menuSearch.focus())
  }

  const showDesktop = (): void => {
    login.hidden = true
    desktop.hidden = false
    updateClock()
    requestAnimationFrame(() => desktop.focus())
  }

  const showLogin = (): void => {
    closeMenu()
    desktop.hidden = true
    login.hidden = false
    password.value = ''
    requestAnimationFrame(() => password.focus())
  }

  const lock = (): void => {
    sessionRemove('kd-session')
    showLogin()
  }

  const logout = (): void => {
    wm?.closeAll()
    lock()
  }

  const showShutdown = (): void => {
    closeMenu()
    shutdown.hidden = false
    shutdownStatus.textContent = '正在关机…'
    reboot.hidden = true
    if (shutdownTimer !== null) window.clearTimeout(shutdownTimer)
    shutdownTimer = window.setTimeout(() => {
      shutdownStatus.textContent = '已关机'
      reboot.hidden = false
    }, 900)
  }

  const api: DesktopApi = {
    open: (id) => {
      const app = appById(id)
      if (app) openApp(app)
    },
    close: (id) => wm?.close(id),
    closeAll: () => wm?.closeAll(),
    lock,
    applyTheme,
    applyWallpaper,
    applyMotion
  }

  const openApp = (app: AppDef): void => {
    closeMenu()
    if (app.href) {
      window.location.assign(app.href)
      return
    }
    wm?.open(app)
  }

  const filterMenu = (query: string): void => {
    const normalized = query.trim().toLowerCase()
    let visible = 0
    for (const button of menuButtons) {
      const match =
        normalized.length === 0 || (button.dataset.search ?? '').includes(normalized)
      button.hidden = !match
      if (match) visible += 1
    }
    menuEmpty.hidden = visible !== 0
  }

  const renderLaunchers = (): void => {
    menuGrid.replaceChildren()
    icons.replaceChildren()
    menuButtons = []

    for (const app of APPS) {
      const menuButton = document.createElement('button')
      menuButton.type = 'button'
      menuButton.className = 'kd-menu-app'
      menuButton.dataset.app = app.id
      menuButton.dataset.search = `${app.name} ${app.description}`.toLowerCase()
      menuButton.innerHTML = `
        <span class="kd-menu-app-icon" aria-hidden="true">${app.icon}</span>
        <span class="kd-menu-app-text">
          <strong>${escapeHtml(app.name)}</strong>
          <small>${escapeHtml(app.description)}</small>
        </span>
      `
      menuButton.addEventListener('click', () => openApp(app))
      menuGrid.append(menuButton)
      menuButtons.push(menuButton)

      const iconButton = document.createElement('button')
      iconButton.type = 'button'
      iconButton.className = 'kd-icon'
      iconButton.dataset.app = app.id
      iconButton.title = `打开${app.name}`
      iconButton.setAttribute('aria-label', `打开${app.name}`)
      iconButton.innerHTML = `
        <span class="kd-icon-art" aria-hidden="true">${app.icon}</span>
        <span class="kd-icon-label">${escapeHtml(app.name)}</span>
      `
      iconButton.addEventListener('click', () => openApp(app))
      icons.append(iconButton)
    }
  }

  wm = new WindowManager(layer, tasks, (app, body) => mountApp(app, body, api))
  renderLaunchers()

  window.addEventListener('message', (event) => {
    if (event.origin !== window.location.origin) return
    const data = event.data as { type?: unknown; app?: unknown } | null
    if (!data || data.type !== 'kd-close-app' || typeof data.app !== 'string') return
    const app = appById(data.app)
    if (app) wm?.close(app.id)
  })

  applyTheme(safeGet('kd-theme') === 'light' ? 'light' : 'dark')
  const savedWallpaper = safeGet('kd-wallpaper')
  applyWallpaper(
    savedWallpaper === 'grid' || savedWallpaper === 'plain' ? savedWallpaper : 'aurora'
  )
  applyMotion(safeGet('kd-motion') === 'off')

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault()
    sessionSet('kd-session', '1')
    showDesktop()
  })

  startButton.addEventListener('click', (event) => {
    event.stopPropagation()
    if (menu.hidden) openMenu()
    else closeMenu()
  })

  menuSearch.addEventListener('input', () => filterMenu(menuSearch.value))
  menuSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu()
      startButton.focus()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const first = menuButtons.find((button) => !button.hidden)
      first?.click()
    }
  })

  document.addEventListener('pointerdown', (event) => {
    if (menu.hidden) return
    const target = event.target
    if (target instanceof Node && (menu.contains(target) || startButton.contains(target))) return
    closeMenu()
  })

  menu.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const action = target.closest<HTMLElement>('[data-kd-action]')?.dataset.kdAction
    if (action === 'lock') lock()
    else if (action === 'logout') logout()
    else if (action === 'shutdown') showShutdown()
  })

  document.getElementById('kd-theme-btn')?.addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('kd-light') ? 'dark' : 'light')
  })

  document.getElementById('kd-lock-btn')?.addEventListener('click', lock)

  reboot.addEventListener('click', () => {
    shutdown.hidden = true
    wm?.closeAll()
    lock()
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      closeMenu()
      startButton.focus()
    }
    if (event.altKey && event.key === 'F2') {
      event.preventDefault()
      const terminal = appById('terminal')
      if (terminal) openApp(terminal)
    }
  })

  updateClock()
  window.setInterval(updateClock, 1000)

  if (sessionGet('kd-session') === '1') showDesktop()
  else showLogin()
}
