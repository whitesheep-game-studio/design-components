#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../examples/flutter"
flutter_command="${FLUTTER_BIN:-flutter}"
"$flutter_command" --version --machine > /tmp/whitesheep-flutter-version.json
python3 - <<'PY'
import json
v=json.load(open('/tmp/whitesheep-flutter-version.json'))
assert v['frameworkVersion']=='3.47.8',v['frameworkVersion']
PY
"$flutter_command" pub get --enforce-lockfile
"$flutter_command" gen-l10n
"$flutter_command" analyze --no-pub
"$flutter_command" test --no-pub
if [[ -n "${CHROME_EXECUTABLE:-}" ]]; then "$flutter_command" test --platform chrome --no-pub; fi
cd example
"$flutter_command" pub get --enforce-lockfile
"$flutter_command" analyze --no-pub
"$flutter_command" test --no-pub
if [[ -n "${CHROME_EXECUTABLE:-}" ]]; then "$flutter_command" test --platform chrome --no-pub; fi
"$flutter_command" build web --release --base-href /design-components/flutter-demo/ --no-web-resources-cdn
cd ../../..
rm -rf public/flutter-demo
cp -R examples/flutter/example/build/web public/flutter-demo
