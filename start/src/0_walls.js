// the walls of the deep shaft with the buried title in it: A on the left, B on the right, each from above to below. The painter (start/paint/title.js) and the game use the same ones. x 0: its middle, y 0: where the word begins
const TWALL=(()=>{const P8=1.27+8*1.885-.34,E=(d,s)=>{const q=mulb(s),a=[];for(let y=-2.5;y<=22.2;y+=.42){
  // on the left it runs close behind the things, on the right there is room to fall, most of all beside the coat pegs; where the pickaxe hangs it is so narrow that both its points hold
  const w=d<0?.82+.09*Math.sin(y*1.7+s):1.12+.15*Math.sin(y*1.7+s)+.2*Math.exp(-(((y-3.2)/1.1)**2)),k=Math.exp(-(((y-P8)/.42)**2));
  a.push([d*(lerp(w+.12*(q()-.5),.73,k)+(y<.6?Math.min(.14,(.6-y)*.2):0)+Math.max(0,y-17)*.16),y+(q()-.5)*.12])}return a};return{A:E(-1,3),B:E(1,8)}})();
