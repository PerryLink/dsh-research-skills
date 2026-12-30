/**
 * `dsh-research-skills` — seven research SOP skills registered as runtime
 * contributions.
 *
 * Each skill is a directory under `skills/` with YAML frontmatter and a body
 * that names the concrete tools to call. The plugin only registers them; it
 * carries no tools, no storage and no network access.
 *
 * @module dsh-research-skills
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { VERSION } from './version.ts'

/** Cordis plugin name. */
export const name = 'research-skills'

/** The skill registry is required. */
export const inject = ['skills']

/** Raw config. */
export interface Config {
  /** Master switch. `false` registers no skills. */
  enabled?: boolean
}

/** Schemastery schema. */
export const Config: z<Config> = z.object({
  enabled: z.boolean().default(true),
})

/** The subset of `ctx.skills` this plugin uses. */
interface SkillRegistrySeam {
  register(skill: {
    name: string
    description: string
    content: string
    path?: string
    whenToUse?: string
    metadata?: Readonly<Record<string, unknown>>
  }): () => void
}

/** One parsed skill. */
export interface ParsedSkill {
  readonly name: string
  readonly description: string
  readonly content: string
  readonly whenToUse?: string
  readonly path: string
}

function frontmatterOf(input: string): { fields: Record<string, string>; body: string } {
  // A Windows checkout (or a hand-edited file) may use CRLF; the frontmatter and
  // body are line-oriented, so normalize before parsing.
  const text = input.replace(/\r\n?/gu, '\n')
  if (!text.startsWith('---\n')) throw new Error('skill is missing YAML frontmatter')
  const end = text.indexOf('\n---', 4)
  if (end === -1) throw new Error('skill frontmatter is not terminated')
  const fields: Record<string, string> = {}
  const lines = text.slice(4, end).split('\n')
  let index = 0
  while (index < lines.length) {
    const line = lines[index]!
    if (line.trim() === '' || line.trimStart().startsWith('#')) {
      index += 1
      continue
    }
    const match = /^([A-Za-z][A-Za-z0-9_-]*):(?:\s*(.*))?$/u.exec(line)
    if (match === null) throw new Error(`frontmatter line ${index + 1} is not a key: value pair`)
    const key = match[1]!
    if (fields[key] !== undefined) throw new Error(`duplicate frontmatter field "${key}"`)
    const raw = (match[2] ?? '').trim()
    index += 1
    if (/^[|>][+-]?$/u.test(raw)) {
      const style = raw[0]!
      const chomp = raw[1]
      const block: string[] = []
      while (index < lines.length && (lines[index]!.trim() === '' || /^[ \t]/u.test(lines[index]!))) {
        block.push(lines[index]!)
        index += 1
      }
      while (block.length > 0 && block[block.length - 1]!.trim() === '') block.pop()
      const indents = block.filter(line => line.trim() !== '').map(line => /^[ \t]*/u.exec(line)![0].length)
      const indent = indents.length === 0 ? 0 : Math.min(...indents)
      const content = block.map(line => line.slice(Math.min(indent, line.length)))
      let value: string
      if (style === '>') {
        value = content.reduce((out, item) => {
          if (item.trim() === '') return `${out}\n`
          return out === '' || out.endsWith('\n') ? `${out}${item.trim()}` : `${out} ${item.trim()}`
        }, '')
      } else {
        value = content.join('\n')
      }
      fields[key] = chomp === '-' || chomp === undefined ? value.replace(/\n+$/u, '') : `${value}\n`
      continue
    }
    let value = raw
    const plain: string[] = []
    while (index < lines.length && /^[ \t]/u.test(lines[index]!) && lines[index]!.trim() !== '') {
      plain.push(lines[index]!.trim())
      index += 1
    }
    if (plain.length > 0) value = [value, ...plain].join(' ').trim()
    fields[key] = stripQuotes(value)
  }
  return { fields, body: text.slice(end + 4).replace(/^\s*\n/u, '') }
}

/** Decode YAML single/double quoted scalars (the supported subset). */
function stripQuotes(value: string): string {
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value.slice(1, -1).replace(/\\(["\\nrt])/gu, (_match, escaped: string) => {
      switch (escaped) {
        case 'n':
          return '\n'
        case 'r':
          return '\r'
        case 't':
          return '\t'
        default:
          return escaped
      }
    })
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/gu, "'")
  }
  return value
}

/**
 * Parse one `SKILL.md`.
 * @param text - file contents.
 * @param file - absolute path (recorded as the skill path).
 * @returns the parsed skill.
 */
export function parseSkill(text: string, file: string): ParsedSkill {
  const { fields, body } = frontmatterOf(text)
  const skillName = fields.name ?? ''
  const description = fields.description ?? ''
  if (!/^[a-z][a-z0-9-]*$/u.test(skillName)) throw new Error(`${file}: invalid or missing skill name`)
  if (description === '') throw new Error(`${file}: description is required`)
  if (body.trim() === '') throw new Error(`${file}: body is empty`)
  return {
    name: skillName,
    description,
    content: body,
    path: file,
    ...(fields.whenToUse === undefined ? {} : { whenToUse: fields.whenToUse }),
  }
}

/** Load every `skills/<name>/SKILL.md` next to the built module. */
export function loadSkills(directory?: string): ParsedSkill[] {
  const root = directory ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills')
  const skills: ParsedSkill[] = []
  for (const entry of readdirSync(root).sort()) {
    const file = path.join(root, entry, 'SKILL.md')
    try {
      if (!statSync(file).isFile()) continue
    } catch {
      continue
    }
    skills.push(parseSkill(readFileSync(file, 'utf8'), file))
  }
  return skills
}

/**
 * Register the bundled skills.
 * @param ctx - the plugin context (host).
 * @param config - raw plugin config.
 */
export function apply(ctx: Context, config: Config): void {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted) return
  const logger = ctx.logger('research-skills')
  if (config.enabled === false) {
    logger.info('disabled: enabled is false — no skills are registered')
    return
  }
  const registerAll = (scope: Context, registry: SkillRegistrySeam): void => {
    for (const skill of loadSkills()) {
      scope.effect(() => registry.register({
        name: skill.name,
        description: skill.description,
        content: skill.content,
        path: skill.path,
        ...(skill.whenToUse === undefined ? {} : { whenToUse: skill.whenToUse }),
        metadata: { provider: 'dsh-research-skills', version: VERSION },
      }), `research-skills: ${skill.name}`)
    }
  }
  const registry = ctx.get('skills') as SkillRegistrySeam | undefined
  if (registry !== undefined) {
    registerAll(ctx, registry)
    return
  }
  if (typeof ctx.inject === 'function') {
    ctx.inject(['skills'], (scope) => {
      const scopeFiber = (scope as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
      if (scopeFiber?.isDisposed || scopeFiber?.signal?.aborted) return
      const late = scope.get('skills') as SkillRegistrySeam | undefined
      if (late !== undefined) registerAll(scope, late)
    })
    return
  }
  logger.info('ctx.skills is not mounted; no skills are registered')
}

export { VERSION }
