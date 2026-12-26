#!/bin/bash
# Paints the buried title of V3: start/paint/title.sh <folder> <px per css px> <name ...>   (title_t title_w title_n1 title_n2 title_l)
set -e; HERE="$(cd "$(dirname "$0")" && pwd)"; O="$(mkdir -p "$1" && cd "$1" && pwd)"; D="$2"; shift 2
Q="$O/.d$$.js"; ( sed 's/^const TWALL=/window.W1.TWALL=/' "$HERE/../src/0_walls.js"; echo "window.W1.D=$D;1" ) > "$Q"; export NODE_PATH="$(npm root -g)"; cd "$HERE/../../world/src"
node studio.js "$O/" base.js "$Q" kit.js hollow.js lib_wash.js lib_bucket.js lib_wild.js lib_bed.js folk.js m_hall.js play.js "$HERE/title.js" -- "$@"; rm "$Q"
