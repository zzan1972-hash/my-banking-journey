const http = require('http');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>30 Years in Banking Software</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: #000;
      color: #fff;
      min-height: 100vh;
      overflow: hidden;
    }

    /* Landing */
    .landing {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: #050510;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .landing::before {
      content: '';
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(168,85,247,0.08) 0%, transparent 50%),
        radial-gradient(circle at 50% 80%, rgba(236,172,65,0.06) 0%, transparent 40%);
    }
    /* Animated code rain background */
    .code-rain {
      position: absolute;
      inset: 0;
      overflow: hidden;
      opacity: 0.06;
    }
    .code-col {
      position: absolute;
      top: -100%;
      font-family: 'Space Mono', monospace;
      font-size: 14px;
      color: #3b82f6;
      writing-mode: vertical-rl;
      animation: rain linear infinite;
      line-height: 1.8;
    }
    @keyframes rain {
      0% { top: -100%; }
      100% { top: 100%; }
    }
    .landing-content { position: relative; z-index: 2; }
    .landing-era {
      font-family: 'Space Mono', monospace;
      font-size: 0.8rem;
      letter-spacing: 5px;
      color: rgba(255,255,255,0.3);
      margin-bottom: 20px;
    }
    .landing h1 {
      font-family: 'Playfair Display', serif;
      font-size: 3.2rem;
      font-weight: 800;
      line-height: 1.15;
      margin-bottom: 16px;
    }
    .landing h1 .gold { color: #ecac41; }
    .landing h1 .blue { color: #3b82f6; }
    .landing .tagline {
      font-size: 1.05rem;
      color: rgba(255,255,255,0.5);
      font-weight: 300;
      margin-bottom: 48px;
      max-width: 500px;
    }
    .play-btn {
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      color: #fff;
      border: none;
      padding: 18px 48px;
      font-size: 1rem;
      font-weight: 600;
      font-family: 'Inter', sans-serif;
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s;
      box-shadow: 0 0 40px rgba(59,130,246,0.25);
    }
    .play-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 0 60px rgba(59,130,246,0.4);
    }
    .play-duration {
      margin-top: 14px;
      font-size: 0.75rem;
      color: rgba(255,255,255,0.25);
      font-family: 'Space Mono', monospace;
    }

    /* Player */
    .player { display: none; position: fixed; inset: 0; background: #000; }
    .player.active { display: block; }

    /* Scenes */
    .scene {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 1.4s ease;
      overflow: hidden;
    }
    .scene.active { opacity: 1; }
    .scene-bg {
      position: absolute; inset: 0;
      background-size: cover; background-position: center;
      transform: scale(1);
      transition: transform 14s ease-out;
    }
    .scene.active .scene-bg { transform: scale(1.1); }
    .scene-overlay {
      position: absolute; inset: 0;
    }
    .overlay-dark {
      background: linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.75) 100%);
    }
    .overlay-blue {
      background: linear-gradient(135deg, rgba(5,5,30,0.7) 0%, rgba(20,20,60,0.8) 100%);
    }
    .overlay-gold {
      background: linear-gradient(135deg, rgba(30,20,5,0.7) 0%, rgba(10,10,30,0.8) 100%);
    }
    .overlay-purple {
      background: linear-gradient(135deg, rgba(20,5,30,0.7) 0%, rgba(10,10,30,0.8) 100%);
    }

    .scene-content {
      position: relative; z-index: 2;
      text-align: center; max-width: 720px; padding: 0 30px;
    }

    /* Timeline indicator */
    .era-badge {
      display: inline-block;
      font-family: 'Space Mono', monospace;
      font-size: 0.7rem;
      letter-spacing: 3px;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 50px;
      margin-bottom: 18px;
    }
    .era-blue { background: rgba(59,130,246,0.2); color: #60a5fa; border: 1px solid rgba(59,130,246,0.3); }
    .era-gold { background: rgba(236,172,65,0.2); color: #ecac41; border: 1px solid rgba(236,172,65,0.3); }
    .era-purple { background: rgba(168,85,247,0.2); color: #a855f7; border: 1px solid rgba(168,85,247,0.3); }
    .era-green { background: rgba(34,197,94,0.2); color: #22c55e; border: 1px solid rgba(34,197,94,0.3); }
    .era-red { background: rgba(239,68,68,0.2); color: #ef4444; border: 1px solid rgba(239,68,68,0.3); }

    .scene-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.6rem; font-weight: 700;
      line-height: 1.2; margin-bottom: 16px;
      text-shadow: 0 2px 30px rgba(0,0,0,0.6);
    }
    .scene-text {
      font-size: 1rem; line-height: 1.75;
      color: rgba(255,255,255,0.8);
      font-weight: 300;
      text-shadow: 0 1px 15px rgba(0,0,0,0.5);
    }

    /* Animated keywords */
    .keywords {
      display: flex; flex-wrap: wrap; gap: 8px;
      justify-content: center; margin-top: 20px;
    }
    .kw {
      font-family: 'Space Mono', monospace;
      font-size: 0.7rem;
      padding: 5px 14px;
      border-radius: 4px;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.12);
      color: rgba(255,255,255,0.6);
      opacity: 0;
      animation: kwIn 0.5s ease forwards;
    }
    @keyframes kwIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Chapter number */
    .chapter-num {
      font-family: 'Playfair Display', serif;
      font-size: 5rem;
      font-weight: 800;
      opacity: 0.08;
      position: absolute;
      top: 30px;
      right: 40px;
      z-index: 2;
    }

    /* Controls */
    .controls {
      position: absolute; bottom: 0; left: 0; right: 0;
      z-index: 100; padding: 20px 30px;
      background: linear-gradient(transparent, rgba(0,0,0,0.85));
    }
    .progress-bar {
      width: 100%; height: 3px;
      background: rgba(255,255,255,0.15);
      border-radius: 2px; margin-bottom: 10px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, #3b82f6, #a855f7, #ecac41);
      border-radius: 2px;
      transition: width 0.5s linear;
    }
    .controls-row {
      display: flex; align-items: center; justify-content: space-between;
    }
    .time-display {
      font-family: 'Space Mono', monospace;
      font-size: 0.75rem;
      color: rgba(255,255,255,0.4);
    }
    .ctrl-btn {
      background: none; border: none; color: #fff;
      font-size: 1rem; cursor: pointer; padding: 4px 8px;
      opacity: 0.5; transition: opacity 0.2s;
    }
    .ctrl-btn:hover { opacity: 1; }
    .scene-counter {
      font-family: 'Space Mono', monospace;
      font-size: 0.7rem;
      color: rgba(255,255,255,0.3);
    }
  </style>
</head>
<body>

  <!-- Landing -->
  <div class="landing" id="landing">
    <div class="code-rain" id="codeRain"></div>
    <div class="landing-content">
      <div class="landing-era">1995 — 2025</div>
      <h1><span class="blue">30 Years</span> in<br><span class="gold">Banking Software</span></h1>
      <p class="tagline">From graduate coder in London to SaaS and AI in Singapore. One career. Three decades. A thousand stories.</p>
      <button class="play-btn" onclick="startVideo()">&#9654;&ensp;Play My Story</button>
      <div class="play-duration">RUNTIME: 1 MIN 30 SEC</div>
    </div>
  </div>

  <!-- Player -->
  <div class="player" id="player">

    <!-- 1: Graduate in London -->
    <div class="scene" id="scene0">
      <div class="chapter-num">01</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-blue"></div>
      <div class="scene-content">
        <div class="era-badge era-blue">The Beginning &bull; London</div>
        <div class="scene-title">Fresh Out of University</div>
        <div class="scene-text">A young graduate steps into the City of London with nothing but ambition and a degree. The world of banking software is complex, fast-moving, and unforgiving. But it's where the journey begins.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Graduate</span>
          <span class="kw" style="animation-delay:0.5s">London</span>
          <span class="kw" style="animation-delay:0.7s">Banking</span>
          <span class="kw" style="animation-delay:0.9s">Day One</span>
        </div>
      </div>
    </div>

    <!-- 2: New York -->
    <div class="scene" id="scene1">
      <div class="chapter-num">02</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-gold"></div>
      <div class="scene-content">
        <div class="era-badge era-gold">3 Months &bull; New York</div>
        <div class="scene-title">Baptism by Fire in NYC</div>
        <div class="scene-text">Three months in New York. Wall Street pace. American intensity. Learning the ropes of the business at breakneck speed. Late nights in Manhattan offices, understanding how banks really work from the inside.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Wall Street</span>
          <span class="kw" style="animation-delay:0.5s">Learning Fast</span>
          <span class="kw" style="animation-delay:0.7s">The Ropes</span>
        </div>
      </div>
    </div>

    <!-- 3: Hands-on Technical -->
    <div class="scene" id="scene2">
      <div class="chapter-num">03</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-blue"></div>
      <div class="scene-content">
        <div class="era-badge era-blue">Hands On &bull; The Craft</div>
        <div class="scene-title">Code. Install. Configure. Train.</div>
        <div class="scene-text">Deep in the trenches. Writing code. Installing software on bank servers. Configuring systems to perfection. Training clients who depended on you to get it right. This was where real expertise was forged.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Coding</span>
          <span class="kw" style="animation-delay:0.5s">Installation</span>
          <span class="kw" style="animation-delay:0.7s">Configuration</span>
          <span class="kw" style="animation-delay:0.9s">Client Training</span>
        </div>
      </div>
    </div>

    <!-- 4: Travelling Europe -->
    <div class="scene" id="scene3">
      <div class="chapter-num">04</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-gold"></div>
      <div class="scene-content">
        <div class="era-badge era-gold">On The Road &bull; Europe</div>
        <div class="scene-title">Banks Across Europe</div>
        <div class="scene-text">Airports, hotels, boardrooms. Frankfurt, Zurich, Paris, Amsterdam. Meeting banks across Europe, deploying solutions, building relationships. Every city a different challenge. Every client a new story.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Frankfurt</span>
          <span class="kw" style="animation-delay:0.5s">Zurich</span>
          <span class="kw" style="animation-delay:0.7s">Paris</span>
          <span class="kw" style="animation-delay:0.9s">Amsterdam</span>
          <span class="kw" style="animation-delay:1.1s">Client Facing</span>
        </div>
      </div>
    </div>

    <!-- 5: APAC Expat -->
    <div class="scene" id="scene4">
      <div class="chapter-num">05</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1508964942454-1a56f2c855a2?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-purple"></div>
      <div class="scene-content">
        <div class="era-badge era-purple">Expat Life &bull; Asia Pacific</div>
        <div class="scene-title">Setting the APAC Footprint</div>
        <div class="scene-text">A bold move east. Taking years of European banking knowledge to Asia Pacific. New markets. New cultures. New ambitions. Building something from the ground up in a region hungry for modern banking technology.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">APAC</span>
          <span class="kw" style="animation-delay:0.5s">Expat</span>
          <span class="kw" style="animation-delay:0.7s">New Markets</span>
          <span class="kw" style="animation-delay:0.9s">Building Footprint</span>
        </div>
      </div>
    </div>

    <!-- 6: Return to London as Team Lead -->
    <div class="scene" id="scene5">
      <div class="chapter-num">06</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-blue"></div>
      <div class="scene-content">
        <div class="era-badge era-red">Leadership &bull; London</div>
        <div class="scene-title">Back in London. Leading the Team.</div>
        <div class="scene-text">Returning to London — but everything is different now. Team lead. More responsibility. More headaches. Managing people, projects, and politics. The weight of leadership on your shoulders, but the experience to carry it.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Team Lead</span>
          <span class="kw" style="animation-delay:0.5s">Responsibility</span>
          <span class="kw" style="animation-delay:0.7s">People Management</span>
          <span class="kw" style="animation-delay:0.9s">Headaches</span>
        </div>
      </div>
    </div>

    <!-- 7: Career Change to Pre-Sales -->
    <div class="scene" id="scene6">
      <div class="chapter-num">07</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-gold"></div>
      <div class="scene-content">
        <div class="era-badge era-gold">Career Pivot &bull; Pre-Sales</div>
        <div class="scene-title">A New Chapter: Pre-Sales</div>
        <div class="scene-text">A career pivot. Moving from delivery into pre-sales. Helping sales teams win deals by bringing deep, battle-tested implementation experience to the table. Nobody could demo like someone who had built it, installed it, and trained clients on it.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Pre-Sales</span>
          <span class="kw" style="animation-delay:0.5s">Solution Selling</span>
          <span class="kw" style="animation-delay:0.7s">Deep Experience</span>
          <span class="kw" style="animation-delay:0.9s">Winning Deals</span>
        </div>
      </div>
    </div>

    <!-- 8: Singapore Senior Role -->
    <div class="scene" id="scene7">
      <div class="chapter-num">08</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-purple"></div>
      <div class="scene-content">
        <div class="era-badge era-purple">Singapore &bull; Senior Level</div>
        <div class="scene-title">Singapore. The Next Level.</div>
        <div class="scene-text">A change of life. Moving to Singapore to operate at a senior level. Helping up to three companies leverage banking software before finding a home at Temenos. The Lion City became the launchpad for the biggest chapter yet.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Singapore</span>
          <span class="kw" style="animation-delay:0.5s">Senior Role</span>
          <span class="kw" style="animation-delay:0.7s">3 Companies</span>
          <span class="kw" style="animation-delay:0.9s">Temenos</span>
        </div>
      </div>
    </div>

    <!-- 9: Temenos Today -->
    <div class="scene" id="scene8">
      <div class="chapter-num">09</div>
      <div class="scene-bg" style="background-image:url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')"></div>
      <div class="scene-overlay overlay-gold"></div>
      <div class="scene-content">
        <div class="era-badge era-green">Today &bull; Temenos</div>
        <div class="scene-title">SaaS, AI, and Still Winning</div>
        <div class="scene-text">Today at Temenos. Delivering great wins in non-SaaS and especially SaaS deals. Now embedding AI into solutions — pushing the frontier of what banking software can do. Thirty years in. Still learning. Still winning. Still hungry.</div>
        <div class="keywords">
          <span class="kw" style="animation-delay:0.3s">Temenos</span>
          <span class="kw" style="animation-delay:0.5s">SaaS</span>
          <span class="kw" style="animation-delay:0.7s">AI Solutions</span>
          <span class="kw" style="animation-delay:0.9s">30 Years</span>
          <span class="kw" style="animation-delay:1.1s">Still Hungry</span>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <div class="controls">
      <div class="progress-bar">
        <div class="progress-fill" id="progressFill"></div>
      </div>
      <div class="controls-row">
        <button class="ctrl-btn" onclick="exitVideo()">&#9664; Exit</button>
        <div class="scene-counter" id="sceneCounter">1 / 9</div>
        <div class="time-display" id="timeDisplay">0:00 / 1:30</div>
        <button class="ctrl-btn" id="muteBtn" onclick="toggleMute()">&#128266;</button>
      </div>
    </div>
  </div>

  <script>
    // Generate code rain
    (function() {
      const rain = document.getElementById('codeRain');
      const snippets = [
        'function deploy(){', 'bank.configure()', 'client.train()', 'SELECT * FROM',
        'git push origin', 'npm install', 'ssh bank-srv', 'docker run',
        'class CoreBanking', 'api.connect()', 'saas.deploy()', 'ai.predict()',
        'export default', 'return success', 'async function', 'await result',
      ];
      for (let i = 0; i < 20; i++) {
        const col = document.createElement('div');
        col.className = 'code-col';
        col.style.left = (i * 5 + Math.random() * 3) + '%';
        col.style.animationDuration = (15 + Math.random() * 20) + 's';
        col.style.animationDelay = (-Math.random() * 20) + 's';
        let text = '';
        for (let j = 0; j < 8; j++) {
          text += snippets[Math.floor(Math.random() * snippets.length)] + ' ';
        }
        col.textContent = text;
        rain.appendChild(col);
      }
    })();

    const scenes = [
      { duration: 10, narration: "A young graduate steps into the City of London. The world of banking software is complex and unforgiving. But armed with ambition and a fresh degree, this is where the journey begins." },
      { duration: 10, narration: "Three months in New York. Wall Street pace. American intensity. Learning the ropes of the business at breakneck speed. Late nights in Manhattan offices, understanding how banks truly operate from the inside." },
      { duration: 10, narration: "Back in London, deep in the trenches. Writing code. Installing software on bank servers. Configuring systems. Training clients who depend on you to get it right. This is where real expertise is forged." },
      { duration: 10, narration: "Airports, hotels, boardrooms. Frankfurt, Zurich, Paris, Amsterdam. Meeting banks across Europe. Every city a different challenge. Every client a new story." },
      { duration: 10, narration: "A bold move east to Asia Pacific. Taking years of European banking knowledge to new markets and new cultures. Building a footprint from the ground up in a region hungry for modern banking technology." },
      { duration: 10, narration: "Returning to London as team lead. More responsibility. More headaches. Managing people, projects, and politics. The weight of leadership is heavy, but the experience is there to carry it." },
      { duration: 10, narration: "A career pivot into pre-sales. Helping sales teams win deals by bringing deep, battle-tested implementation experience to the table. Nobody can demo like someone who has built it, installed it, and trained clients on it." },
      { duration: 10, narration: "A change of life. Moving to Singapore at a senior level. Helping up to three companies leverage banking software. Then finding a home at Temenos. The Lion City becomes the launchpad for the biggest chapter yet." },
      { duration: 10, narration: "Today at Temenos. Delivering great wins in SaaS and non-SaaS deals. Now embedding AI into solutions, pushing the frontier of what banking software can do. Thirty years in. Still learning. Still winning. Still hungry." }
    ];

    let currentScene = -1;
    let elapsed = 0;
    const totalDuration = 90;
    let ticker = null;
    let muted = false;
    let sceneTimeouts = [];

    function startVideo() {
      document.getElementById('landing').style.display = 'none';
      document.getElementById('player').classList.add('active');
      currentScene = -1;
      elapsed = 0;
      sceneTimeouts = [];
      nextScene();

      ticker = setInterval(() => {
        elapsed++;
        updateProgress();
        if (elapsed >= totalDuration) {
          clearInterval(ticker);
          setTimeout(() => exitVideo(), 3000);
        }
      }, 1000);
    }

    function nextScene() {
      currentScene++;
      if (currentScene >= scenes.length) return;

      document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
      document.getElementById('scene' + currentScene).classList.add('active');
      document.getElementById('sceneCounter').textContent = (currentScene + 1) + ' / 9';

      if (!muted) narrate(scenes[currentScene].narration);

      if (currentScene < scenes.length - 1) {
        const t = setTimeout(() => nextScene(), scenes[currentScene].duration * 1000);
        sceneTimeouts.push(t);
      }
    }

    function narrate(text) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.92;
      utter.pitch = 0.95;
      utter.volume = 1;

      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(v =>
        v.lang === 'en-GB' && (
          v.name.toLowerCase().includes('daniel') ||
          v.name.toLowerCase().includes('oliver') ||
          v.name.toLowerCase().includes('malcolm')
        )
      ) || voices.find(v => v.lang === 'en-GB')
        || voices.find(v => v.lang.startsWith('en'));
      if (voice) utter.voice = voice;

      window.speechSynthesis.speak(utter);
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {};
    }

    function updateProgress() {
      document.getElementById('progressFill').style.width = (elapsed / totalDuration * 100) + '%';
      const m = Math.floor(elapsed / 60);
      const s = (elapsed % 60).toString().padStart(2, '0');
      document.getElementById('timeDisplay').textContent = m + ':' + s + ' / 1:30';
    }

    function toggleMute() {
      muted = !muted;
      document.getElementById('muteBtn').innerHTML = muted ? '&#128263;' : '&#128266;';
      if (muted) window.speechSynthesis.cancel();
    }

    function exitVideo() {
      if (ticker) clearInterval(ticker);
      sceneTimeouts.forEach(t => clearTimeout(t));
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
      document.getElementById('player').classList.remove('active');
      document.getElementById('landing').style.display = 'flex';
      document.getElementById('progressFill').style.width = '0%';
      document.getElementById('timeDisplay').textContent = '0:00 / 1:30';
      document.getElementById('sceneCounter').textContent = '1 / 9';
      elapsed = 0;
      currentScene = -1;
    }
  </script>

</body>
</html>`;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}).listen(4876, () => {
  console.log('30 Years in Banking Software running at http://localhost:4876');
});
