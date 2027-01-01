#!/bin/bash
# bash world/src/eve.sh <folder> [names…]: paints the pictures of The Long Evening (eve.js) into a folder; then python3 world/src/eve.py <folder> writes them to v2/eve
O=$1; shift; mkdir -p "$O"; cd "$(dirname "$0")"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}
echo "window.W1.D=1;1" >"$O/.d.js"; sed -n '1,/^\/\* ---- the picture ---- \*\//p' evening.js >"$O/.h.js"; echo '})();1' >>"$O/.h.js"
node studio.js "$O/" base.js "$O/.d.js" kit.js folk.js "$O/.h.js" eve.js -- "${@:-ev_*}"
