// This file initializes the Robot Path Finder game, sets up event listeners, and manages the game loop.

let grid;
let robot;
let pathFinder;
let currentLevel = 1;

function setup() {
    createCanvas(800, 600);
    grid = new Grid(10, 10); // Initialize grid with 10x10 size
    robot = new Robot(grid.startPosition);
    pathFinder = new PathFinder(grid);
    loadLevel(currentLevel);
    frameRate(60);
}

function draw() {
    background(255);
    grid.render();
    robot.render();
}

function loadLevel(level) {
    fetch(`./src/js/levels/level${level}.json`)
        .then(response => response.json())
        .then(data => {
            grid.setup(data);
            robot.setPosition(data.startPosition);
        });
}

function keyPressed() {
    if (keyCode === ENTER) {
        let path = pathFinder.findPath(robot.position, grid.targetPosition);
        robot.followPath(path);
    }
}

function resetGame() {
    loadLevel(currentLevel);
}

function nextLevel() {
    currentLevel++;
    loadLevel(currentLevel);
}

/*
  Robot Path Finder - level system (10 level)
  - levels[]: setiap level punya gridSize, start, goal, obstacles[]
  - grid size meningkat tiap level, obstacles membuat jalur harus dipikirkan
  - Forward/Left/Right command list, Run animasi, collision detection
*/

(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // UI
  const startButton = document.getElementById('startButton');
  const resetButton = document.getElementById('resetButton');
  const cmdForward = document.getElementById('cmdForward');
  const cmdLeft = document.getElementById('cmdLeft');
  const cmdRight = document.getElementById('cmdRight');
  const runButton = document.getElementById('runButton');
  const undoCommand = document.getElementById('undoCommand');
  const commandListEl = document.getElementById('commandList');
  const clearCommands = document.getElementById('clearCommands');
  const commandControls = document.getElementById('command-controls');
  const messageEl = document.getElementById('message');
  const panel = document.getElementById('panel');

  // Levels (10)
  const levels = [
    { gridSize:5, start:{x:0,y:0}, goal:{x:0,y:3}, obstacles:[] },
    { gridSize:6, start:{x:0,y:0}, goal:{x:2,y:0}, obstacles:[{x:1,y:0}] },
    { gridSize:6, start:{x:0,y:5}, goal:{x:5,y:0}, obstacles:[{x:2,y:4},{x:2,y:3}] },
    { gridSize:7, start:{x:0,y:0}, goal:{x:6,y:6}, obstacles:[{x:1,y:0},{x:1,y:1},{x:3,y:3}] },
    { gridSize:8, start:{x:0,y:7}, goal:{x:7,y:0}, obstacles:[{x:2,y:6},{x:2,y:5},{x:4,y:4},{x:5,y:4}] },
    { gridSize:9, start:{x:0,y:0}, goal:{x:8,y:8}, obstacles:[{x:1,y:0},{x:1,y:1},{x:2,y:1},{x:5,y:5},{x:6,y:5}] },
    { gridSize:10, start:{x:0,y:9}, goal:{x:9,y:0}, obstacles:[{x:3,y:8},{x:3,y:7},{x:4,y:7},{x:6,y:4},{x:7,y:4}] },
    { gridSize:11, start:{x:0,y:0}, goal:{x:10,y:10}, obstacles:[{x:2,y:2},{x:2,y:3},{x:2,y:4},{x:5,y:6},{x:6,y:6}] },
    { gridSize:12, start:{x:0,y:11}, goal:{x:11,y:0}, obstacles:[{x:4,y:10},{x:4,y:9},{x:7,y:7},{x:8,y:7},{x:9,y:7}] },
    { gridSize:13, start:{x:0,y:0}, goal:{x:12,y:12}, obstacles:[{x:3,y:3},{x:3,y:4},{x:3,y:5},{x:6,y:6},{x:6,y:7},{x:6,y:8},{x:10,y:10}] },
  ];

  let currentLevel = 1;
  let gridSize = 5;
  let cell = Math.floor(canvas.width / gridSize);
  let robot = null;
  let goal = null;
  let obstacles = [];
  let commands = [];
  let running = false;
  let animInterval = null;
  let levelCompleted = false;

  // Add Prev/Next buttons if not present (keeps compatibility)
  let prevBtn = document.querySelector('#panel .nav-prev');
  let nextBtn = document.querySelector('#panel .nav-next');
  if (!prevBtn || !nextBtn) {
    const navDiv = document.createElement('div');
    navDiv.style.marginTop = '12px';
    prevBtn = document.createElement('button');
    prevBtn.className = 'nav-prev';
    prevBtn.textContent = 'Sebelumnya';
    nextBtn = document.createElement('button');
    nextBtn.className = 'nav-next';
    nextBtn.textContent = 'Berikutnya';
    navDiv.appendChild(prevBtn);
    navDiv.appendChild(nextBtn);
    panel.appendChild(navDiv);
  }

  let anim = {
    active: false,
    from: { x:0, y:0, angle:0 },
    to:   { x:0, y:0, angle:0, dir:0 },
    start: 0,
    duration: 300,
    raf: null
  };

  const lerp = (a,b,t) => a + (b-a)*t;
  const normAngle = a => {
    while (a <= -Math.PI) a += Math.PI*2;
    while (a > Math.PI) a -= Math.PI*2;
    return a;
  };
  const lerpAngle = (a,b,t) => {
    let diff = normAngle(b - a);
    return a + diff * t;
  };

  function resizeForGrid() {
    const maxSize = 520;
    canvas.width = Math.min(maxSize, Math.max(300, gridSize * 40));
    canvas.height = canvas.width;
    cell = Math.floor(canvas.width / gridSize);
  }

  function loadLevel(index) {
    if (index < 1) index = 1;
    if (index > levels.length) index = levels.length;
    currentLevel = index;
    const lvl = levels[currentLevel -1];
    gridSize = lvl.gridSize;
    robot = { x: lvl.start.x, y: lvl.start.y, dir: 1 };
    goal = { x: lvl.goal.x, y: lvl.goal.y };
    obstacles = lvl.obstacles.map(o => ({x:o.x,y:o.y}));
    commands = [];
    running = false;
    levelCompleted = false;
    clearInterval(animInterval);
    resizeForGrid();
    commandControls.classList.remove('hidden');
    messageEl.textContent = `Level ${currentLevel}: grid ${gridSize}×${gridSize}. Susun perintah lalu tekan "Jalankan".`;
    updateCommandList();
    updateNavButtons();
    draw();
  }

  function updateNavButtons() {
    prevBtn.disabled = currentLevel === 1;
    nextBtn.disabled = !(levelCompleted && currentLevel < levels.length);
  }

  function drawGrid() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle = '#e6eef8';
    ctx.lineWidth = 1;
    for (let i=0;i<=gridSize;i++){
      ctx.beginPath();
      ctx.moveTo(0, i*cell);
      ctx.lineTo(canvas.width, i*cell);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i*cell, 0);
      ctx.lineTo(i*cell, canvas.height);
      ctx.stroke();
    }
    ctx.fillStyle = '#8b8f95';
    obstacles.forEach(o => {
      ctx.fillRect(o.x*cell+4, o.y*cell+4, cell-8, cell-8);
    });
    ctx.fillStyle = '#10b981';
    ctx.fillRect(goal.x*cell+6, goal.y*cell+6, cell-12, cell-12);
  }

  // drawRobot: use anim state for smooth render
  function drawRobot() {
    if (!robot) return;
    let drawX = robot.x;
    let drawY = robot.y;
    // fix: map dir->angle so dir 0 = up, 1 = right, 2 = down, 3 = left
    let angle = (robot.dir - 1) * (Math.PI/2);

    if (anim.active) {
      const t = Math.min(1, (performance.now() - anim.start) / anim.duration);
      drawX = lerp(anim.from.x, anim.to.x, t);
      drawY = lerp(anim.from.y, anim.to.y, t);
      angle = lerpAngle(anim.from.angle, anim.to.angle, t);
    }

    const cx = drawX*cell + cell/2;
    const cy = drawY*cell + cell/2;
    const size = Math.max(10, cell*0.32);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    // draw triangle pointing to +X direction then rotate
    ctx.moveTo(size, 0);
    ctx.lineTo(-size, -size);
    ctx.lineTo(-size, size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    drawGrid();
    drawRobot();
  }

  function updateCommandList() {
    commandListEl.innerHTML = '';
    commands.forEach((c,i)=>{
      const li = document.createElement('li');
      li.textContent = `${i+1}. ${c}`;
      commandListEl.appendChild(li);
    });
    const has = commands.length > 0;
    if (undoCommand) undoCommand.disabled = !has;
    if (clearCommands) clearCommands.disabled = !has;
  }

  function isObstacle(x,y) {
    return obstacles.some(o => o.x === x && o.y === y);
  }

  function addCommand(cmd) {
    if (!robot) { messageEl.textContent = 'Mulai level terlebih dahulu.'; return; }
    commands.push(cmd);
    updateCommandList();
  }

  // simulate next state without mutating robot
  function simulateStep(state, cmd) {
    let nx = state.x, ny = state.y, nd = state.dir;
    if (cmd === 'Maju' || cmd === 'Forward') {
      if (nd === 0) ny = state.y - 1;
      if (nd === 1) nx = state.x + 1;
      if (nd === 2) ny = state.y + 1;
      if (nd === 3) nx = state.x - 1;
      if (nx < 0 || ny < 0 || nx >= gridSize || ny >= gridSize) return { ok:false, reason:'out-of-bounds' };
      if (isObstacle(nx, ny)) return { ok:false, reason:'obstacle' };
      return { ok:true, next:{ x:nx, y:ny, dir:nd } };
    } else if (cmd === 'Belok Kiri' || cmd === 'Left') {
      nd = (nd + 3) % 4;
      return { ok:true, next:{ x:nx, y:ny, dir:nd } };
    } else if (cmd === 'Belok Kanan' || cmd === 'Right') {
      nd = (nd + 1) % 4;
      return { ok:true, next:{ x:nx, y:ny, dir:nd } };
    }
    return { ok:false, reason:'unknown' };
  }

  function animateTo(nextState, opts = {}, cb) {
    // set anim.from based on current robot grid & angle
    anim.from.x = robot.x;
    anim.from.y = robot.y;
    anim.from.angle = (robot.dir - 1) * (Math.PI/2);
    anim.to.x = nextState.x;
    anim.to.y = nextState.y;
    anim.to.angle = (nextState.dir - 1) * (Math.PI/2);
    anim.to.dir = nextState.dir;

    anim.duration = opts.duration || 320;
    anim.start = performance.now();
    anim.active = true;

    // RAF loop
    function step() {
      const now = performance.now();
      const t = Math.min(1, (now - anim.start) / anim.duration);
      draw(); // uses anim to render
      if (t < 1) {
        anim.raf = requestAnimationFrame(step);
      } else {
        // finalize
        cancelAnimationFrame(anim.raf);
        anim.active = false;
        // commit logical robot state using stored dir
        robot.x = anim.to.x;
        robot.y = anim.to.y;
        robot.dir = typeof anim.to.dir === 'number' ? anim.to.dir : ((Math.round(anim.to.angle / (Math.PI/2)) % 4) + 4) % 4;
        draw();
        if (typeof cb === 'function') cb();
      }
    }
    anim.raf = requestAnimationFrame(step);
  }

  // check success and update nav
  function checkSuccess() {
    if (!robot || !goal) return false;
    if (robot.x === goal.x && robot.y === goal.y) {
      levelCompleted = true;
      messageEl.textContent = `Berhasil! Level ${currentLevel} selesai. Tekan 'Berikutnya' untuk lanjut.`;
      updateNavButtons();
      return true;
    } else {
      levelCompleted = false;
      messageEl.textContent = 'Robot belum sampai tujuan. Coba lagi.';
      updateNavButtons();
      return false;
    }
  }

  // runCommands: step through commands but animate each
  function runCommands() {
    if (running) return;
    if (!robot) { messageEl.textContent = 'Mulai level terlebih dahulu.'; return; }
    if (commands.length === 0) { messageEl.textContent = 'Tambahkan beberapa perintah terlebih dahulu.'; return; }
    running = true;
    let idx = 0;

    function next() {
      if (idx >= commands.length) {
        running = false;
        // ensure final check after animations committed
        checkSuccess();
        return;
      }
      const cmd = commands[idx];
      const sim = simulateStep({ x: robot.x, y: robot.y, dir: robot.dir }, cmd);
      if (!sim.ok) {
        running = false;
        if (sim.reason === 'obstacle') messageEl.textContent = `Tabrakan dengan rintangan pada langkah ${idx+1}.`;
        else if (sim.reason === 'out-of-bounds') messageEl.textContent = `Keluar area pada langkah ${idx+1}.`;
        else messageEl.textContent = `Kesalahan pada langkah ${idx+1}.`;
        updateNavButtons();
        return;
      }
      // duration shorter for rotations
      const dur = (cmd.startsWith('Belok')) ? 220 : 340;
      animateTo(sim.next, { duration: dur }, () => {
        idx++;
        setTimeout(next, 140);
      });
    }

    next();
  }

  // handlers
  startButton.addEventListener('click', ()=> loadLevel(currentLevel));
  resetButton.addEventListener('click', ()=> loadLevel(currentLevel));
  cmdForward.addEventListener('click', ()=> addCommand('Maju'));
  cmdLeft.addEventListener('click', ()=> addCommand('Belok Kiri'));
  cmdRight.addEventListener('click', ()=> addCommand('Belok Kanan'));
  runButton.addEventListener('click', runCommands);
  if (undoCommand) undoCommand.addEventListener('click', ()=>{
    if (commands.length === 0) { messageEl.textContent = 'Tidak ada perintah untuk dibatalkan.'; return; }
    const removed = commands.pop();
    updateCommandList();
    messageEl.textContent = `Perintah "${removed}" dibatalkan.`;
  });
  clearCommands.addEventListener('click', ()=>{
    commands = [];
    updateCommandList();
    messageEl.textContent = 'Daftar perintah dikosongkan.';
  });

  prevBtn.addEventListener('click', ()=>{
    if (currentLevel > 1) loadLevel(currentLevel -1);
  });
  nextBtn.addEventListener('click', ()=>{
    if (currentLevel < levels.length) {
      if (!levelCompleted) { messageEl.textContent = 'Selesaikan level ini dulu sebelum lanjut.'; return; }
      loadLevel(currentLevel +1);
    }
  });

  // init
  commandControls.classList.add('hidden');
  updateCommandList();
  draw();

  // expose for debug
  window._rpf = { loadLevel, levels };
})();