#!/usr/bin/env bash
# Fails if the built site contains banned wording. Usage: scripts/guardrails.sh [dir=out]
# Extra private terms (employer/client names) live OUTSIDE the repo: set GUARDRAILS_EXTRA=/path/to/terms.txt
# (one term per line) locally or as a CI secret written to a file.
set -euo pipefail
dir="${1:-out}"
# Ahmed's global/regional service positioning permits truthful delivery geography
# (14 Dec 2026). Keep private contact/employer terms protected independently.
terms=("open to work" "hire" "available for" "opportunit" "looking for" "designer" "@gmail" "mailto:")
if [[ -n "${GUARDRAILS_EXTRA:-}" && -f "$GUARDRAILS_EXTRA" ]]; then
  while IFS= read -r t; do [[ -n "$t" ]] && terms+=("$t"); done < "$GUARDRAILS_EXTRA"
fi
# Public pages + our own client chunks. Framework chunks are skipped (they contain unrelated strings), and the
# private /admin pages are skipped (the inbox legitimately shows a mailto: Reply link).
files=()
while IFS= read -r f; do files+=("$f"); done < <(
  find "$dir" -type f \( -name '*.html' -o -name '*.txt' -o -name '*.xml' \) -not -path "$dir/admin/*" -not -path "$dir/aladdin-ui/*"
  find "$dir/_next/static/chunks/app" -type f -name '*.js' -not -path '*/admin/*' 2>/dev/null
)
fail=0
for t in "${terms[@]}"; do
  hits=$(grep -ilE -- "(^|[^a-z])$t" "${files[@]}" || true)  # word start, so "sapphire" is not "hire"
  if [[ -n "$hits" ]]; then
    echo "BANNED: \"$t\" found in:"; echo "$hits" | sed 's/^/  /'; fail=1
  fi
done
[[ $fail -eq 0 ]] && echo "guardrails: OK (${#terms[@]} terms checked in $dir)"
exit $fail
