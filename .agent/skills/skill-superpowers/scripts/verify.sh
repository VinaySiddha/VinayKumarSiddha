#!/usr/bin/env bash
# Read-only structural verification script for brainstorming multi-skill suite.
# Checks: bounded YAML frontmatter, kebab-case name, description, and required LICENSE/NOTICE presence and non-emptiness.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
REQUIRE_LICENSE=1

COUNT="$(find "$ROOT_DIR" -maxdepth 4 -name "SKILL.md" | wc -l | tr -d ' ')"
if [ "$COUNT" -lt 1 ]; then
  echo "FAIL: No SKILL.md files found under $ROOT_DIR" >&2
  exit 1
fi

FAILS=0
while IFS= read -r f; do
  FM="$(awk 'NR==1{if($0!="---") exit 2; next} /^---$/{found=1; exit 0} {print} END{if(!found) exit 3}' "$f" 2>/dev/null)" || {
    echo "FAIL: Unclosed or missing YAML frontmatter in $f" >&2
    FAILS=$((FAILS + 1))
    continue
  }
  if ! printf '%s\n' "$FM" | grep -qE '^name:[[:space:]]*("?)[a-z0-9][a-z0-9-]+("?)[[:space:]]*$' &&      ! printf '%s\n' "$FM" | grep -qE "^name:[[:space:]]*'?[a-z0-9][a-z0-9-]+'?[[:space:]]*$"; then
    echo "FAIL: Invalid or missing kebab-case frontmatter name in $f" >&2
    FAILS=$((FAILS + 1))
  fi
  if ! printf '%s\n' "$FM" | grep -qE '^description:[[:space:]]*.+'; then
    echo "FAIL: Missing frontmatter description in $f" >&2
    FAILS=$((FAILS + 1))
  fi
done < <(find "$ROOT_DIR" -maxdepth 4 -name "SKILL.md")

FOUND_LIC=0
while IFS= read -r lic; do
  [ -z "$lic" ] && continue
  if [ ! -s "$lic" ]; then
    echo "FAIL: Empty license/notice file: $lic" >&2
    FAILS=$((FAILS + 1))
  else
    FOUND_LIC=1
  fi
done < <(find "$ROOT_DIR" -maxdepth 3 -type f \( -iname "LICENSE" -o -iname "LICENSE.txt" -o -iname "LICENSE.md" -o -iname "NOTICE" -o -iname "NOTICE.md" \) 2>/dev/null)
if [ "$REQUIRE_LICENSE" -eq 1 ] && [ "$FOUND_LIC" -eq 0 ]; then
  echo "FAIL: Required LICENSE or NOTICE file missing under $ROOT_DIR" >&2
  FAILS=$((FAILS + 1))
fi

if [ "$FAILS" -gt 0 ]; then
  exit 1
fi
echo "PASS: Verified $COUNT member SKILL.md file(s) under $ROOT_DIR."
