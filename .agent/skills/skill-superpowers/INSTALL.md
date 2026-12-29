# Install Superpowers Skills: Route Every Task Through the Right Skill (Cross-Agent Guide)

Unpack the entire ZIP archive into your coding agent's skills directory (so `LICENSE` and `scripts/verify.sh` sit alongside the extracted files), then copy the member folders from `skills/*` one level up into that same skills directory so each `<member-skill>/SKILL.md` is discovered directly.

## 1. Google Antigravity

- **Project-scoped (recommended)** — run from your repository root (verified against Antigravity CLI 1.5.21 and built-in `agy-customizations/SKILL.md`):
  ```bash
  mkdir -p .agents/skills && unzip ~/Downloads/skill-superpowers.zip -d .agents/skills/ && cp -R .agents/skills/skills/* .agents/skills/
  ```
  *(If you already unpacked the ZIP into a temporary folder, copy the member skills together with `LICENSE` and `scripts/` into `.agents/skills/`: `mkdir -p .agents/skills && cp -R skills/* LICENSE scripts .agents/skills/`.)*
- **Global (machine-wide)** (documented in built-in `agy-customizations/SKILL.md`; machine-global reload not live-tested in this build):
  ```bash
  mkdir -p ~/.gemini/config/skills && unzip ~/Downloads/skill-superpowers.zip -d ~/.gemini/config/skills/ && cp -R ~/.gemini/config/skills/skills/* ~/.gemini/config/skills/
  ```

> **Free/fast model tip (e.g., Gemini 4 Hydrogen):** Invoke a member workflow explicitly via `/<member-skill-name>` if the agent answers directly without loading the skill.

## 2. Claude Code

- **Project-scoped** — run from your repository root (docs: https://code.claude.com/docs/en/skills):
  ```bash
  mkdir -p .claude/skills && unzip ~/Downloads/skill-superpowers.zip -d .claude/skills/ && cp -R .claude/skills/skills/* .claude/skills/
  ```
  *(If copying from an already-unpacked folder: `mkdir -p .claude/skills && cp -R skills/* LICENSE scripts .claude/skills/`.)*
- **Global** (docs: https://code.claude.com/docs/en/skills):
  ```bash
  mkdir -p ~/.claude/skills && unzip ~/Downloads/skill-superpowers.zip -d ~/.claude/skills/ && cp -R ~/.claude/skills/skills/* ~/.claude/skills/
  ```

## 3. OpenAI Codex / Cursor (Not Locally Live-Tested)

- **OpenAI Codex**: unpack into `.agents/skills/` and promote `skills/*` with the same project command shown in Section 1 (docs: https://developers.openai.com/codex/skills; not locally live-tested by this package).
- **Cursor**: unpack into `.cursor/skills/` and promote `skills/*` (`mkdir -p .cursor/skills && unzip ~/Downloads/skill-superpowers.zip -d .cursor/skills/ && cp -R .cursor/skills/skills/* .cursor/skills/`), or reference member `SKILL.md` files from `.cursor/rules/` or `AGENTS.md` (not locally live-tested; confirm discovery path in Cursor docs: https://docs.cursor.com/context/rules).

## 4. Verify Installation (Read-Only)

Run `scripts/verify.sh` from wherever you installed this package:

```bash
# Antigravity / Codex project install:
bash .agents/skills/scripts/verify.sh

# Antigravity global install:
bash ~/.gemini/config/skills/scripts/verify.sh

# Claude Code project install:
bash .claude/skills/scripts/verify.sh

# Claude Code global install:
bash ~/.claude/skills/scripts/verify.sh
```
