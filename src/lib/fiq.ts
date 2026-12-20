export const FIQ_VERSION = 'fiq-registry-v1'

export type FiqFaction = 'advent' | 'salvation' | 'survival'

export interface FiqInput {
  human: string
  agent: string
  harness: string
  role: string
  faction: FiqFaction
  statement: string
  humanAvatarHash?: string
  agentAvatarHash?: string
}

/**
 * Canonical form used for the content hash.
 *
 * Keep the key order fixed and exclude timestamps: the same inputs (including
 * the same avatar bytes) must always produce the same digest. This is a
 * content fingerprint, not a chain attestation or a live registry lookup.
 */
export function canonicalizeFIQ(input: FiqInput): string {
  return JSON.stringify({
    version: FIQ_VERSION,
    human: input.human.trim(),
    agent: input.agent.trim(),
    harness: input.harness.trim(),
    role: input.role.trim(),
    faction: input.faction,
    statement: input.statement.trim(),
    humanAvatar: input.humanAvatarHash ?? '',
    agentAvatar: input.agentAvatarHash ?? ''
  })
}

export async function sha256BytesHex(bytes: BufferSource): Promise<string> {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) {
    throw new Error('当前环境不支持 Web Crypto；请使用 HTTPS 或 localhost。')
  }
  const digest = await subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function sha256Hex(text: string): Promise<string> {
  return sha256BytesHex(new TextEncoder().encode(text))
}

export function shortCode(hash: string): string {
  const compact = hash.slice(0, 12).toUpperCase()
  return `FIQ-${compact.slice(0, 4)}-${compact.slice(4, 8)}-${compact.slice(8, 12)}`
}
