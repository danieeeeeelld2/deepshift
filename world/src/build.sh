#!/bin/bash
# Paints the pictures of the page world/ with the brush of the game itself (v2/index.html is opened and its own painters are used).
#   bash world/src/build.sh stages            the valley, its last stretch and floor 1 as long pictures (needed by the others, once)
#   bash world/src/build.sh <picture ...>     hollow wash bed bucket wild his minute water evening eyes middle night play post1 ... post5
#   bash world/src/build.sh map               the map and the eight looks into it
#   bash world/src/build.sh small             the soft sides of the last panel and the five small pictures of the light
#   bash world/src/build.sh all               everything
# The pictures land in $OUT (default /tmp/world); copy the .webp files into world/pics once they are looked at.
# The buttons on the phone (buttons.webp) come from buttons.js. Needs playwright for Node, and Python with numpy and Pillow.
cd "$(dirname "$0")"; export OUT=${OUT:-/tmp/world} NODE_PATH=${NODE_PATH:-$(npm root -g)} PYTHONDONTWRITEBYTECODE=1; mkdir -p "$OUT"
D3=$OUT/.d3.js; D4=$OUT/.d4.js; echo 'window.W1.D=3;1' >"$D3"; echo 'window.W1.D=4;1' >"$D4"
LIB="hollow.js lib_wash.js lib_bucket.js lib_wild.js lib_bed.js"
stages(){ node valley.js >/dev/null & node vend.js >/dev/null & node gallery.js >/dev/null & wait
  node studio.js "$OUT/" base.js kit.js $LIB lib_water.js folk.js valley="$OUT/valley.png" gal="$OUT/gal.png" top.js -- m_top; }
pic(){ local n=$1 f=$1.js; case $n in post*) f=post.js;; his) f=wild.js;; eyes) f="eyes_lib.js eyes_paw.js eyes.js";; hollow) f="";; esac
  node studio.js "$OUT/" base.js "$D3" kit.js $LIB folk.js vend="$OUT/vend.png" top.js m_hall.js $f -- $n && python3 gr.py $n; }
map(){ local C="base.js $D4 kit.js $LIB lib_water.js folk.js valley=$OUT/valley.png gal=$OUT/gal.png m_top=$OUT/m_top.png" I="" k
  node studio.js "$OUT/" $C m_hall.js m_side.js m_side2.js -- m_hall m_nest m_bakery m_glow m_museum m_queue m_bed
  for k in hall nest bakery glow museum queue bed; do I="$I m_$k=$OUT/m_$k.png"; done
  node studio.js "$OUT/" $C $I m_hall.js m_side.js m_poster.js -- poster && python3 gmap.py "$OUT/poster.png" "$OUT/map_g.png" && python3 cut.py; }
ALL="hollow wash bed bucket wild his minute water evening eyes middle night play post1 post2 post3 post4 post5"
for a in "$@"; do case $a in stages) stages;; map) map;; small) python3 side5.py;; all) stages; for n in $ALL; do pic $n; done; map; python3 side5.py;; *) pic $a;; esac; done
