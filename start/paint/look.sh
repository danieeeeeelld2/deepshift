#!/bin/bash
# bash start/paint/look.sh <out folder> <D> <names…>: paints pictures of land.js and shaft.js into a folder, D device px to a css px
O=$1; D=$2; shift 2; mkdir -p "$O"; cd "$(dirname "$0")/../../world/src"; export NODE_PATH=${NODE_PATH:-$(npm root -g)}
echo "window.W1.D=$D;1" >"$O/.d.js"
sed 's/^const SHG=/window.W1.SHG=/' ../../start/src/0_shaft.js >"$O/.s.js"
# the bed behind the fence grows the same leaves as the front of the picture
( echo "(()=>{const W=window.W1;"; cat ../../start/src/1_crop.js; echo "W.topsV=tops})();1" ) >"$O/.c.js"
node studio.js "$O/" base.js "$O/.d.js" kit.js hollow.js lib_wash.js lib_bucket.js lib_wild.js lib_bed.js folk.js top.js post.js "$O/.c.js" ../../start/paint/land.js "$O/.s.js" ../../start/paint/shaft.js -- "$@"
