const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<canvas width="300" height="300" aria-label="Trail board"></canvas><div class="row"></div><button>Start</button>';
const ctx = lab.firstChild.getContext('2d');
let body, direction, pending, fruit, timer;
const vectors = {Up:[0,-1],Down:[0,1],Left:[-1,0],Right:[1,0]};
function draw() {
  ctx.fillStyle = '#091a29'; ctx.fillRect(0,0,300,300);
  for (const [x,y] of body) {
    ctx.fillStyle='#6de8ca'; ctx.fillRect(x*20+1,y*20+1,18,18);
  }
  ctx.fillStyle='#ffbf45'; ctx.fillRect(fruit[0]*20+3,fruit[1]*20+3,14,14);
}
function reset() {
  clearInterval(timer); body=[[5,7],[4,7],[3,7]]; direction=pending=[1,0]; fruit=[10,7]; draw(); say('Score 0');
}
function tick() {
  direction = pending;
  const [x,y] = body[0].map((n,i)=>n+direction[i]);
  const eats = x===fruit[0] && y===fruit[1];
  if (!eats) body.pop();
  if (x<0||x>=15||y<0||y>=15||body.some(([a,b])=>x===a&&y===b)) {
    clearInterval(timer); say('Round over · Press Start'); return;
  }
  body.unshift([x,y]);
  if (eats) {
    say('Score '+(body.length-3));
    if (body.length===225) { clearInterval(timer); draw(); say('Complete'); return; }
    do { fruit=[Math.floor(Math.random()*15),Math.floor(Math.random()*15)]; }
    while (body.some(([a,b])=>a===fruit[0]&&b===fruit[1]));
  }
  draw();
}
function turn(v) { if (v[0]*direction[0]+v[1]*direction[1]===0) pending=v; }
for (const [name,v] of Object.entries(vectors)) {
  const b=document.createElement('button'); b.textContent=name; b.onclick=()=>turn(v); lab.children[1].append(b);
}
document.onkeydown=e=>{if (e.key.startsWith('Arrow')) { e.preventDefault(); turn(vectors[e.key.slice(5)]); }};
lab.lastChild.onclick=()=>{reset();timer=setInterval(tick,225);}; reset();
