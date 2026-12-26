#!/bin/bash
# Paints what lies behind the heap of stones: start/paint/view.sh <folder> <px per css px> <name ...>
set -e; HERE="$(cd "$(dirname "$0")" && pwd)"; O="$(mkdir -p "$1" && cd "$1" && pwd)"; D="$2"; shift 2
Q="$O/.v$$.js"; echo "window.W1.D=$D;1" > "$Q"; export NODE_PATH="$(npm root -g)"; cd "$HERE/../../world/src"
node studio.js "$O/" base.js "$Q" ${IMG:-} kit.js hollow.js lib_wash.js lib_bucket.js lib_wild.js lib_bed.js folk.js m_hall.js play.js "$HERE/view.js" -- "$@"; rm "$Q"
