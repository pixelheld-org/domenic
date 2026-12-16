#!/usr/bin/env bash
# Lädt alle Vorlagen aus dist/ als Entwurf in Domenics Resend-Konto (Profil "domenic").
# Bestehende Vorlagen mit gleichem Alias werden aktualisiert, nichts wird veröffentlicht oder verschickt.
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
FROM="Heilmasseur Domenic Hacker <praxis@heilmasseur-domenic.at>"
node -e 'for (const t of require("./dist/manifest.json")) console.log([t.alias, t.name, t.subject].join("\t"))' |
while IFS=$'\t' read -r alias name subject; do
  if resend templates get "$alias" --profile domenic -q >/dev/null 2>&1; then
    resend templates update "$alias" --profile domenic -q --alias "$alias" --name "$name" --subject "$subject" --from "$FROM" --reply-to "praxis@heilmasseur-domenic.at" --html-file "dist/$alias.html" >/dev/null
    echo "aktualisiert: $alias"
  else
    resend templates create --profile domenic -q --name "$name" --alias "$alias" --subject "$subject" --from "$FROM" --reply-to "praxis@heilmasseur-domenic.at" --html-file "dist/$alias.html" >/dev/null
    echo "angelegt:     $alias"
  fi
done
