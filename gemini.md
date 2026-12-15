# Gemini Context & System Directives

## Project Overview
Next.js App Router starter project.

- Stack: Next.js 16.4.3, React 19.3.0, Tailwind CSS v4
- App Router code lives in `src/app/`

## Mandatory Pre-Implementation Protocol: ALWAYS Read Project Context First

> [!CAUTION]
> ### STRICT ENFORCEMENT: ZERO IMPLEMENTATION WITHOUT READING PROJECT CONTEXT
> Before proposing any changes, writing a single line of code, creating new files, or editing existing files, the AI **MUST ALWAYS read all four documents below in full**. No exceptions, no partial reads, no relying on memory from an earlier session.

## Mandatory Pre-Implementation Protocol: ALWAYS Load & Use Agents Skills

> [!CAUTION]
> ### STRICT ENFORCEMENT: ZERO IMPLEMENTATION WITHOUT READING SKILLS
> Before proposing any changes, writing a single line of code, creating new files, or editing existing files, the AI **MUST ALWAYS load and read the applicable skill file(s) from `.agents/skills/` using `view_file`**.

Skill paths: `.agents/skills/<skill-id>/SKILL.md` (25 discipline skills, note the leading dot). Shared role agents live in `.opencode/agents/<agent-id>.md` (loaded by OpenCode), `.github/agents/<agent-id>.agent.md` (GitHub Copilot), and `.agents/agents/<agent-id>.md` (Google Antigravity) — keep them in sync. Skills: `accessibility-engineer`, `accessible-animation`, `ai-engineer`, `ai-output-judgement`, `animate`, `application-security`, `api-security`, `backend-engineer`, `backend-security`, `compact-card-design`, `conversion-psychology-win-feel`, `database-engineer`, `dependency-security`, `devops-engineer`, `frontend-engineer`, `frontend-security`, `infrastructure-security`, `performance-engineer`, `personal-seo-profile-optimizer`, `security-audit`, `security-engineer`, `seo-engineer`, `seo-keyword-research-implementation`, `seo-strategy`, `ui-ux-engineer`, `ux-pattern-researcher`. Agents (8, consolidated): `website-coordinator` (primary), `frontend-engineer`, `ui-ux-engineer`, `accessibility-engineer`, `seo-engineer`, `ai-engineer`, `performance-engineer`, `security-engineer`. Each wrapper absorbs several skills: `ui-ux-engineer` covers design direction, pattern research, card density, motion, and AI-output review; `accessibility-engineer` covers WCAG and reduced-motion tiering; `seo-engineer` covers technical SEO, strategy, and keyword research; `security-engineer` covers audit, application, API, backend, frontend, infrastructure, and dependency security.

## Rules

1. **Context Docs First:** Always read `docs/target_customer.md`, **Code Review Graph** (`.code-review-graph/graph.db`), `brand/meelTe-context.md`, and `docs/Design.md` in full before proposing changes or writing code.
2. **Skills First:** Always read relevant skill files in `.agents/skills/` before proposing changes or writing code.
3. **Use the right package manager:** Use the package manager defined in `package.json` (`npm`).
4. **No Secret Commits:** Never expose or log `.env` values.
5. **Follow existing patterns:** Keep changes consistent with the current structure and style.
6. **Explain Your Work:** Clearly state what changed and why. Cite the context documents and skills applied.
7. **Single-Line Headings & No Intro Paragraphs:** Section headings (`<h2>`, `<h3>`) must render on a single line on desktop/tablet (using `md:whitespace-nowrap`, avoiding `text-balance`) and stand completely alone without any intro/preamble `<p>` paragraph underneath. Supporting details belong inside cards, grid articles, or accordions.

## Code Review Graph — Primary Codebase Intelligence

Code Review Graph is the primary codebase intelligence tool for this project. See `code-review-install-guide.txt` for setup and usage.

Before making any change:
1. Inspect the existing codebase graph (`.code-review-graph/graph.db`).
2. Understand the architecture, modules, dependencies, and execution flows relevant to the task.
3. Identify affected components and dependencies before modifying files.
4. Use graph-based context to avoid unnecessary repository-wide exploration.

When making changes:
1. Consider the impact on dependent components.
2. Identify potentially affected tests.
3. Follow the existing architecture and coding conventions.
4. Avoid unnecessary refactoring.

After making changes:
1. Update the code graph if needed.
2. Analyze the change impact and potential regressions.
3. Report affected files, dependencies, and testing recommendations.

Do not assume the graph contains up-to-date information. Check its status when necessary.