#!/usr/bin/env bash
#
# Start AuroDuet. The platform underneath is AuroBot, in aurobot/; this runs its start script with
# this repository's .env. See scripts/env.sh for where that file lives.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
link_env
if [ ! -d aurobot/node_modules ]; then
  bun install --cwd aurobot
fi
exec bash aurobot/scripts/start.sh "$@"
