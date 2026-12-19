import { describe, expect, it } from 'vitest';
import { checkResearchSkillTokenBudget } from '../src/v2-skill-budget.js';

describe('dsh-research-skills v2 skill index token budget', () => {
  it('passes compact skill indexes and flags oversized indexes', () => {
    expect(checkResearchSkillTokenBudget('# Research Skills\n- cite\n- statcheck').withinBudget).toBe(true);
    expect(checkResearchSkillTokenBudget('x'.repeat(3000)).withinBudget).toBe(false);
  });
});
