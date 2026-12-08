import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — a reusable prompt a developer pastes
// to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.
// 802 chars (gate: 1-1000). Judge criteria in order: (1) reusable prompt
// formula; (2) concrete constraints (strict typing, no escape hatches,
// explicit errors, tests, build+lint gate); (3) verification loop + proof
// before shipped; (4) reusability via placeholders/variants; (5) clarity
// and economy. Winning profile: the average entry is generic advice
// ("use strict mode, write tests, run lint") with no placeholders, no
// named gate commands and no proof of done. This one adds the distinctive
// mechanism the field will mostly lack: a proof-of-work contract — the
// agent may only write SHIPPED after pasting the passing gate log and test
// count, and it must fix code, never weaken a gate. Candidates considered:
// B2 (contract-first, 668 chars) — strong structure but no self-review and
// weaker reusability; B3 (attack-your-own-code, 613 chars) — good red-team
// angle but thinner on error handling and gate detail. B1 wins: it hits
// all five criteria in order and folds the self-review into the gate flow.
const FORMULA =
  "You are a senior TypeScript engineer shipping [APP] on [STACK]. Non-negotiables: strict mode, no any, no @ts-ignore, no unknown casts; every function typed including returns; errors as Result<T,E>, never a silent catch; every feature ships a Vitest test including one failure case; no console.log in shipped code. Before the gate, review your own diff and fix the 3 riskiest lines. Gate before you call it done: tsc --noEmit, eslint --max-warnings 0, vitest --coverage, npm run build - all must pass with zero warnings; if a gate fails, fix the code, never weaken the gate. Verify: run the happy path and one error path end to end, then paste the passing gate log and test count. Only then write SHIPPED plus the exact commands you ran. Variants: [APP]=name, [STACK]=Next.js/Node, [DATA]=schema source.";
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula must be 1-1000 chars, got ${FORMULA.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
