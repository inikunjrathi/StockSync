import { Rule, RuleEvaluationResult, Match } from '@stocksync/shared-types';

interface EvaluationContext {
  match: Match;
  buyerRating: number;
  buyerState: string;
  buyerCity: string;
  daysToExpiry: number;
  estimatedSavings: number;
  skuCategory: string;
  outstandingCreditWithBuyer: number;  // INR currently owed by this buyer
  transferQuantity: number;
}

/**
 * Runs a distributor's rules against a candidate match.
 * Called by matching.service BEFORE surfacing a match to the seller.
 * Matches that fail any rule are silently filtered — the seller never sees them.
 */
export function evaluateRules(
  rules: Rule[],
  ctx: EvaluationContext
): RuleEvaluationResult {
  const failedRules: RuleEvaluationResult['failedRules'] = [];
  const passedRules: Rule[] = [];

  for (const rule of rules) {
    if (!rule.enabled) continue;

    const { passed, reason } = evaluateSingleRule(rule, ctx);
    if (passed) {
      passedRules.push(rule);
    } else {
      failedRules.push({ rule, reason });
    }
  }

  return {
    passed: failedRules.length === 0,
    failedRules,
    passedRules,
  };
}

function evaluateSingleRule(
  rule: Rule,
  ctx: EvaluationContext
): { passed: boolean; reason: string } {
  switch (rule.type) {
    case 'COUNTERPARTY_RATING_FLOOR': {
      const floor = Number(rule.value);
      const passed = ctx.buyerRating >= floor;
      return { passed, reason: `Buyer rating ${ctx.buyerRating} < floor ${floor}` };
    }

    case 'SHELF_LIFE_MINIMUM_DAYS': {
      const min = Number(rule.value);
      const passed = ctx.daysToExpiry >= min;
      return { passed, reason: `${ctx.daysToExpiry} days left < minimum ${min}` };
    }

    case 'SAVINGS_THRESHOLD_AUTO_ACCEPT': {
      const threshold = Number(rule.value);
      const passed = ctx.estimatedSavings >= threshold;
      return { passed, reason: `Savings ₹${ctx.estimatedSavings} < threshold ₹${threshold}` };
    }

    case 'CATEGORY_WHITELIST': {
      const whitelist = rule.value as string[];
      const passed = whitelist.includes(ctx.skuCategory);
      return { passed, reason: `Category ${ctx.skuCategory} not in whitelist` };
    }

    case 'CATEGORY_BLACKLIST': {
      const blacklist = rule.value as string[];
      const passed = !blacklist.includes(ctx.skuCategory);
      return { passed, reason: `Category ${ctx.skuCategory} is blacklisted` };
    }

    case 'GEOGRAPHY_RESTRICTION': {
      const allowed = rule.value as string[];
      const passed =
        allowed.includes(ctx.buyerState) || allowed.includes(ctx.buyerCity);
      return { passed, reason: `Buyer location not in allowed geography` };
    }

    case 'MOQ_FLOOR': {
      const moq = Number(rule.value);
      const passed = ctx.transferQuantity >= moq;
      return { passed, reason: `Quantity ${ctx.transferQuantity} < MOQ ${moq}` };
    }

    case 'CREDIT_EXPOSURE_CAP': {
      const cap = Number(rule.value);
      const passed = ctx.outstandingCreditWithBuyer < cap;
      return { passed, reason: `Outstanding ₹${ctx.outstandingCreditWithBuyer} >= cap ₹${cap}` };
    }

    default:
      return { passed: true, reason: '' };
  }
}
