/**
 * Skill loading and registration.
 * @module test/skills.spec
 */

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { apply, loadSkills, parseSkill } from '../src/index.ts'

const SKILLS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'skills')

describe('loadSkills', () => {
  it('loads the seven SOP skills', () => {
    const skills = loadSkills(SKILLS)
    expect(skills.map(skill => skill.name).sort()).toEqual([
      'citation-audit',
      'claim-evidence-audit',
      'data-management-plan',
      'literature-review',
      'manuscript-preflight',
      'reproducibility-audit',
      'reviewer-response',
    ])
    for (const skill of skills) {
      expect(skill.description.length).toBeGreaterThan(20)
      expect(skill.content).not.toContain('---')
      expect(skill.content.length).toBeGreaterThan(200)
    }
  })

  it('rejects malformed frontmatter', () => {
    expect(() => parseSkill('no frontmatter', '/x')).toThrow(/frontmatter/u)
    expect(() => parseSkill('---\nname: Bad_Name\ndescription: x\n---\nbody', '/x')).toThrow(/skill name/u)
    expect(() => parseSkill('---\nname: dup\nname: dup\ndescription: x\n---\nbody', '/x')).toThrow(/duplicate/u)
    expect(() => parseSkill('---\nname: bad\nnot a pair\ndescription: x\n---\nbody', '/x')).toThrow(/key: value/u)
  })

  it('reads quoted, folded and multi-line plain frontmatter scalars', () => {
    const quoted = parseSkill(
      '---\nname: quoted-skill\ndescription: "A colon: and \\"quotes\\""\nwhenToUse: \'single \'\'quoted\'\'\'\n---\nbody',
      '/x',
    )
    expect(quoted.description).toBe('A colon: and "quotes"')
    expect(quoted.whenToUse).toBe("single 'quoted'")
    const multiline = parseSkill(
      '---\nname: multi-skill\ndescription: >-\n  first line\n  second line\n\n  new paragraph\nwhenToUse: |\n  line one\n  line two\n---\nbody',
      '/x',
    )
    expect(multiline.description).toBe('first line second line\nnew paragraph')
    expect(multiline.whenToUse).toBe('line one\nline two')
    const plain = parseSkill('---\nname: plain-skill\ndescription: first\n  continued here\n---\nbody', '/x')
    expect(plain.description).toBe('first continued here')
  })
})

describe('apply', () => {
  it('registers every skill through ctx.skills, and honours enabled', () => {
    const registered: string[] = []
    const ctx = {
      logger: () => ({ info: () => {} }),
      effect: (fn: () => unknown) => { fn() },
      get: (name: string) => name === 'skills'
        ? { register: (skill: { name: string }) => { registered.push(skill.name); return () => {} } }
        : undefined,
    } as never
    apply(ctx, { enabled: true })
    expect(registered).toHaveLength(7)

    registered.length = 0
    apply(ctx, { enabled: false })
    expect(registered).toHaveLength(0)
  })
})
