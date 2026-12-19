export const MAX_SKILL_INDEX_TOKENS = 600;

/**
 * Enforces lean on-demand SKILL.md index token budget (<=600 est. tokens)
 * so research skills do not bloat the host system prompt.
 */
export function checkResearchSkillTokenBudget(indexMarkdown: string): {
  estimatedTokens: number;
  withinBudget: boolean;
} {
  const estimatedTokens = Math.ceil(String(indexMarkdown || '').length / 3.5);
  return {
    estimatedTokens,
    withinBudget: estimatedTokens <= MAX_SKILL_INDEX_TOKENS,
  };
}
