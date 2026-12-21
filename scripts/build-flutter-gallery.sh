#!/usr/bin/env bash
# Builds the flutter-shared WSDS widget gallery for the catalog at /flutter-gallery/.
# FLUTTER_SHARED points to a flutter-shared checkout; record its commit in the commit message.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
shared="${FLUTTER_SHARED:-$root/../flutter-shared}"
flutter_command="${FLUTTER_BIN:-flutter}"
"$flutter_command" --version --machine > /tmp/whitesheep-flutter-version.json
python3 - <<'PY'
import json
v=json.load(open('/tmp/whitesheep-flutter-version.json'))
assert v['frameworkVersion']=='3.50.3',v['frameworkVersion']
PY
cd "$shared/packages/whitesheep_mobile_components/example"
"$flutter_command" pub get --enforce-lockfile
"$flutter_command" analyze --no-pub
"$flutter_command" test --no-pub
"$flutter_command" build web --release --base-href /design-components/flutter-gallery/ --no-web-resources-cdn
rm -rf "$root/public/flutter-gallery"
cp -R build/web "$root/public/flutter-gallery"
echo "flutter-shared $(git -C "$shared" rev-parse --short HEAD)"
