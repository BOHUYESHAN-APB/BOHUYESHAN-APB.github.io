export type Authorship = 'human' | 'ai-written'
export type Column = 'human' | 'ai'

type AuthorshipMeta = {
  column: Column
  badge: string
  description: string
  className: string
}

export const authorshipMeta: Record<Authorship, AuthorshipMeta> = {
  human: {
    column: 'human',
    badge: '人工执笔',
    description: '正文由作者写定；配图、排版等配套素材可使用 AI 生成。',
    className: 'border-border text-muted-foreground'
  },
  'ai-written': {
    column: 'ai',
    badge: 'AI 执笔',
    description: '正文由 AI 按人工定制的方向、主题、章节数与要求写定；人负责定方向与验收。',
    className: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
  }
}

export const columnMeta: Record<Column, { label: string; href: string; description: string }> = {
  human: {
    label: '人工执笔',
    href: '/human/',
    description: '正文由作者写定；配图、排版等配套素材可使用 AI 生成。'
  },
  ai: {
    label: 'AI 执笔',
    href: '/ai-written/',
    description: '正文由 AI 按人工定制的方向、主题、章节数与要求写定；人负责定方向与验收。'
  }
}

export const columnFor = (authorship: Authorship): Column => authorshipMeta[authorship].column
