// Self-contained game: input stays inside the game card.
function initSnakeGame() {
  const canvas = document.getElementById('snake-canvas');
  if (!canvas || canvas.dataset.ready) return;
  canvas.dataset.ready = 'true';
  const card = canvas.closest('.snake-game-card');
  const ctx = canvas.getContext('2d');
  const start = document.getElementById('snake-start-btn');
  const scoreEl = document.getElementById('snake-score');
  const bestEl = document.getElementById('snake-highscore');
  const controls = document.createElement('div');
  controls.className = 'snake-controls';
  controls.innerHTML = '<p id="snake-status" role="status" aria-live="polite"></p><button type="button" id="snake-pause" disabled>暂停</button><div class="snake-pad" aria-label="游戏方向控制"><button type="button" data-direction="up" aria-label="向上">↑</button><button type="button" data-direction="left" aria-label="向左">←</button><button type="button" data-direction="down" aria-label="向下">↓</button><button type="button" data-direction="right" aria-label="向右">→</button></div>';
  canvas.after(controls);
  const status = controls.querySelector('#snake-status');
  const pause = controls.querySelector('#snake-pause');
  const vectors = {up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
  let snake, food, direction, pending, score = 0, best = 0, state = 'ready', timer;
  try { best = Math.max(0, Number(localStorage.getItem('training-snake-best')) || 0); } catch (_) {}
  bestEl.textContent = best;
  function placeFood() {
    const free = [];
    for (let y=0;y<20;y++) for (let x=0;x<20;x++) {
      if (!snake.some(p=>p.x===x && p.y===y)) free.push({x,y});
    }
    return free.length ? free[Math.floor(Math.random()*free.length)] : null;
  }
  function draw() {
    ctx.fillStyle = '#10294b'; ctx.fillRect(0,0,400,400);
    ctx.strokeStyle = '#ffffff0d';
    for (let i=0;i<=400;i+=20) {ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,400);ctx.moveTo(0,i);ctx.lineTo(400,i);ctx.stroke();}
    if (food) {ctx.fillStyle='#ff7943';ctx.beginPath();ctx.arc(food.x*20+10,food.y*20+10,7,0,Math.PI*2);ctx.fill();}
    snake.forEach((p,i)=>{ctx.fillStyle=i===0?'#fff5d6':'#47d6ad';ctx.fillRect(p.x*20+2,p.y*20+2,16,16);});
    if (state !== 'running') {
      ctx.fillStyle='#10294bc9';ctx.fillRect(0,155,400,90);
      ctx.fillStyle='#fff5d6';ctx.font='bold 24px sans-serif';ctx.textAlign='center';
      ctx.fillText(state==='ready'?'准备好了吗？':state==='paused'?'已暂停':state==='won'?'恭喜通关！':'游戏结束',200,195);
      ctx.font='14px sans-serif';ctx.fillText(state==='ready'?'点击开始游戏':state==='paused'?'点击继续游戏或按空格':'点击再来一局',200,224);
    }
  }
  function sync(message) {
    status.textContent=message;
    start.textContent=state==='ready'?'开始游戏':state==='over'||state==='won'?'再来一局':'重新开始';
    pause.disabled=state!=='running'&&state!=='paused';
    pause.textContent=state==='paused'?'继续游戏':'暂停';
    scoreEl.textContent=score;bestEl.textContent=best;draw();
  }
  function stop() {clearInterval(timer);timer=null;}
  function finish(won=false) {stop();state=won?'won':'over';sync((won?'已填满棋盘！':'碰撞结束。')+'本局得分：'+score+'，可以再来一局。');}
  function tick() {
    direction=pending;
    const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
    const eat=food&&head.x===food.x&&head.y===food.y;
    const body=eat?snake:snake.slice(0,-1);
    if(head.x<0||head.x>=20||head.y<0||head.y>=20||body.some(p=>p.x===head.x&&p.y===head.y)) {finish();return;}
    snake.unshift(head);
    if(eat) {
      score+=10;
      if(score>best) {best=score;try{localStorage.setItem('training-snake-best',String(best));}catch(_) {}}
      scoreEl.textContent=score;bestEl.textContent=best;food=placeFood();
      if(!food) {finish(true);return;}
    } else snake.pop();
    draw();
  }
  function reset() {snake=[{x:7,y:10},{x:6,y:10},{x:5,y:10}];direction=vectors.right;pending=direction;score=0;food=placeFood();}
  function togglePause() {
    if(state==='running') {stop();state='paused';sync('已暂停，点击继续游戏或按空格恢复。');}
    else if(state==='paused') {state='running';timer=setInterval(tick,160);sync('游戏中 · 方向键 / WASD / 屏幕按钮转向');}
  }
  function turn(name) {
    if(state!=='running') return;
    const next=vectors[name];
    // One queued turn per tick prevents rapid input from reversing into the body.
    if(pending!==direction || next.x===-direction.x&&next.y===-direction.y) return;
    pending=next;
  }
  start.addEventListener('click',()=>{stop();reset();state='running';timer=setInterval(tick,160);sync('游戏中 · 方向键 / WASD / 屏幕按钮转向');canvas.focus({preventScroll:true});});
  pause.addEventListener('click',()=>{togglePause();canvas.focus({preventScroll:true});});
  controls.querySelectorAll('[data-direction]').forEach(b=>b.addEventListener('click',()=>{turn(b.dataset.direction);canvas.focus({preventScroll:true});}));
  card.addEventListener('keydown',e=>{
    if(e.target.matches('input,textarea,select') || e.ctrlKey || e.altKey || e.metaKey) return;
    const key=e.key.toLowerCase();
    const map={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
    if(map[key]&&(state==='running'||state==='paused')) {e.preventDefault();if(!e.repeat) turn(map[key]);}
    if(key===' '&&e.target===canvas) {e.preventDefault();if(!e.repeat) togglePause();}
  });
  window.pauseSnakeGame=()=>{if(state==='running') togglePause();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden) window.pauseSnakeGame();});
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)) window.pauseSnakeGame();});
  reset();sync('点击开始游戏。橙色圆点是食物，浅色方块是蛇头。');
}
