#!/bin/bash
# Paints the place he lands in: start/paint/fallen.sh <folder> <px per css px> <name ...>
# KIT=1.6 start/paint/fallen.sh <folder> 2 kit_f   the same rock with room beside the kettle, for the kitchen
set -e; HERE="$(cd "$(dirname "$0")" && pwd)"; O="$(mkdir -p "$1" && cd "$1" && pwd)"; D="$2"; shift 2
Q="$O/.f$$.js"; ( sed 's/^const HEAP=/window.W1.HEAP=/' "$HERE/../src/0_heap.js"; sed 's/^const CAVE=/window.W1.CAVE=/' "$HERE/../src/0_cave.js"; echo "window.W1.D=$D;window.W1.CX=${CX:-0};window.W1.MX=${MX:-3.4};window.W1.KIT=${KIT:-0};1" ) > "$Q"; export NODE_PATH="$(npm root -g)"; cd "$HERE/../../world/src"
node studio.js "$O/" base.js "$Q" ${IMG:-} kit.js hollow.js lib_wash.js lib_bucket.js lib_wild.js lib_bed.js folk.js m_hall.js play.js "$HERE/fallen.js" -- "$@"; rm "$Q"
