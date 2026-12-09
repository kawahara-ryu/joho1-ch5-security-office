// ============================================================================
// 高校情報I 第5章・体験型防衛ラボ（思考必須・連打クリア防止・直感ビジュアル版）
// 『ねこ検疫所と要塞オフィス 〜トロイの木馬と引っこ抜かれるLANケーブル〜』
// ============================================================================

const AudioContextClass = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;
let isMuted = true;

const bgmMain = new Audio('./bgm_main.mp3');
bgmMain.loop = true;
bgmMain.volume = 0.32;
const bgmTitle = bgmMain;

let currentBgm = bgmMain;

function initAudio() {
  if (!audioCtx && AudioContextClass) audioCtx = new AudioContextClass();
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playBgm(track) {
  if (currentBgm && currentBgm !== track) {
    currentBgm.pause();
    currentBgm.currentTime = 0;
  }
  currentBgm = track;
  if (!isMuted && currentBgm) currentBgm.play().catch(() => {});
}

function playTone(freq, type, dur, vol = 0.14) {
  if (isMuted) return;
  initAudio();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.008, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function sfxClick() { playTone(520, 'triangle', 0.06, 0.14); }
function sfxHarisen() {
  playTone(180, 'sawtooth', 0.08, 0.22);
  setTimeout(() => playTone(680, 'square', 0.1, 0.18), 45);
}
function sfxUnplug() {
  playTone(880, 'sawtooth', 0.07, 0.22);
  setTimeout(() => playTone(320, 'triangle', 0.15, 0.25), 55);
}
function sfxCorrect() {
  [523, 659, 784].forEach((f, i) => setTimeout(() => playTone(f, 'sine', 0.14, 0.16), i * 80));
}
function sfxWrong() {
  playTone(170, 'sawtooth', 0.22, 0.2);
  setTimeout(() => playTone(135, 'sawtooth', 0.28, 0.2), 110);
}
function sfxFanfare() {
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, 'triangle', 0.22, 0.18), i * 110));
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

window.toggleMute = function () {
  isMuted = !isMuted;
  const btn = document.getElementById('mute-btn');
  if (isMuted) {
    btn.textContent = '🔇 消音中';
    if (currentBgm) currentBgm.pause();
  } else {
    btn.textContent = '🔊 音声: ON';
    initAudio();
    if (currentBgm) currentBgm.play().catch(() => {});
    sfxClick();
  }
};

// ===== 全5工程（ネタバレなし・思考必須構成） =====
const STEPS_CONFIG = [
  {
    step: 1,
    badge: 'STEP 1 / 5',
    title: '情報セキュリティの3要素（CIA）と攻撃手口',
    goal: '🎯 3つの事件で守るべき要素を連続正解せよ（ミスでリセット）',
    speakerImg: 'quarantine_cat.png',
    speakerName: '🔬 ミケ博士',
    guideText: '<strong>許可された人だけ＝機密性</strong>、<strong>改ざん防止＝完全性</strong>、<strong>いつでも使える＝可用性</strong>ニャ！1つでも間違えると3事件ともリセットされるニャ！',
    keypointTitle: '📌 STEP 1 要点タグ',
    keypointHtml: `
      <div class="kp-tags">
        <span class="kp-pill">🔒 機密性＝許可者のみアクセス可</span>
        <span class="kp-pill">📝 完全性＝改ざん・消去されない</span>
        <span class="kp-pill">⚡ 可用性＝必要なときいつでも使える</span>
        <span class="kp-pill">🕳️ 水飲み場型＝よく見るサイト改ざん</span>
        <span class="kp-pill">💰 ランサムウェア＝暗号化して身代金要求</span>
      </div>
    `,
    quiz: {
      badge: 'STEP 1 チェック',
      title: '情報セキュリティの3要素（CIA）',
      question: '「許可された人だけがアクセスできること」「改ざん・消去されていないこと」「必要なときにいつでも利用できること」を表す3要素の正しい組み合わせはどれニャ？',
      choices: [
        '機密性 ／ 完全性 ／ 可用性',
        '完全性 ／ 可用性 ／ 機密性',
        '可用性 ／ 機密性 ／ 完全性',
        '独立性 ／ 整合性 ／ 一貫性'
      ],
      answerIndex: 0,
      explanation: '大正解ニャ！✨ 許可された人だけ＝【機密性】、改ざんされない＝【完全性】、いつでも使える＝【可用性】の3要素（CIA）ニャ！'
    }
  },
  {
    step: 2,
    badge: 'STEP 2 / 5',
    title: 'マルウェア3分類検疫 ＆ 感染時の初動対応',
    goal: '🎯 3種を連続正解で仕分け、感染PCの初動対応を選べ！',
    speakerImg: 'quarantine_cat.png',
    speakerName: '🔬 ミケ博士',
    guideText: '<strong>自己増殖するか？宿主が必要か？</strong>で3種を仕分け、感染時の初動対応を選ぶニャ！間違えると最初から検疫やり直しニャ！',
    keypointTitle: '📌 STEP 2 要点タグ',
    keypointHtml: `
      <div class="kp-tags">
        <span class="kp-pill">🐴 トロイの木馬＝増殖❌・無害を偽装</span>
        <span class="kp-pill">🐛 ワーム＝増殖⭕・単独で存在</span>
        <span class="kp-pill">🦠 ウイルス＝増殖⭕・宿主ファイルに寄生</span>
        <span class="kp-pill alert">🔌 感染時の初動＝直ちにネットワーク切断！</span>
      </div>
    `,
    quiz: {
      badge: 'STEP 2 チェック',
      title: 'マルウェアの3分類と感染時の初動対応',
      question: '「自己増殖せず無害を装うもの」「単独で存在し自己増殖するもの」「他のファイル（宿主）に寄生し自己増殖するもの」の順として正しいものはどれニャ？',
      choices: [
        'ウイルス ➔ ワーム ➔ トロイの木馬',
        'トロイの木馬 ➔ ワーム ➔ ウイルス',
        'ワーム ➔ トロイの木馬 ➔ ウイルス',
        'トロイの木馬 ➔ ウイルス ➔ ワーム'
      ],
      answerIndex: 1,
      explanation: '完璧ニャ！🔌 増殖しない偽装ソフト＝【トロイの木馬】、単独で自己増殖＝【ワーム】、宿主に寄生して自己増殖＝【ウイルス】！感染時は即ネットワーク切断ニャ！'
    }
  },
  {
    step: 3,
    badge: 'STEP 3 / 5',
    title: 'セキュリティポリシー3階層 ＆ VLAN隔離',
    goal: '🎯 3階層ピラミッドと仮想LAN技術を判定せよ',
    speakerImg: 'fortress_shiba.png',
    speakerName: '🏰 シバ隊長',
    guideText: 'ポリシーの3階層を上段・中段・下段にセットして判定ボタンを押し、スイッチで部署別にLANを分割する技術名を選ぶワン！',
    keypointTitle: '📌 STEP 3 要点タグ',
    keypointHtml: `
      <div class="kp-tags">
        <span class="kp-pill">🔺 上段：基本方針（宣言）</span>
        <span class="kp-pill">🔹 中段：対策基準（規則）</span>
        <span class="kp-pill">🟢 下段：実施手順（手続き）</span>
        <span class="kp-pill">🔀 VLAN＝ポート単位で仮想LAN分割＆感染封じ込め</span>
      </div>
    `,
    quiz: {
      badge: 'STEP 3 チェック',
      title: '情報セキュリティポリシーの3階層とVLAN',
      question: '情報セキュリティポリシーのピラミッド（上から順）と、スイッチのポート単位で仮想的なLANを構成する技術の正しい組み合わせはどれだワン？',
      choices: [
        '実施手順 ➔ 対策基準 ➔ 基本方針 ／ VPN',
        '基本方針 ➔ 対策基準 ➔ 実施手順 ／ VLAN',
        '対策基準 ➔ 基本方針 ➔ 実施手順 ／ DMZ',
        '基本方針 ➔ 実施手順 ➔ 対策基準 ／ ONU'
      ],
      answerIndex: 1,
      explanation: 'お見事だワン！🏛️ 上から【基本方針 ➔ 対策基準 ➔ 実施手順】、スイッチで仮想的にLANを分けてウイルス拡散を防ぐ技術は【VLAN】だワン！'
    }
  },
  {
    step: 4,
    badge: 'STEP 4 / 5',
    title: 'アクセス制御 ＆ 部署特定パズル',
    goal: '🎯 権限表と3つの条件からA部・B部・C部の部署名を推理せよ',
    speakerImg: 'quarantine_cat.png',
    speakerName: '🔬 ミケ博士',
    guideText: '条件①〜③とアクセス権限表を見比べて、どの部署が「他2部署に読み出しを許可しているか」を手がかりにA部・B部・C部を特定するニャ！',
    keypointTitle: '📌 STEP 4 推理のポイント（ネタバレなし）',
    keypointHtml: `
      <div class="kp-tags">
        <span class="kp-pill">🗝️ アクセス制御＝管理者がアクセス権を付与</span>
        <span class="kp-pill">💡 手順①：表で「他2つの部に 📖読み出し」を許可しているDBを探す</span>
        <span class="kp-pill">💡 手順②：その部にだけ「📖読み出し」を許可しているDBを探す</span>
      </div>
    `,
    quiz: {
      badge: 'STEP 4 チェック',
      title: 'アクセス制御パズルの特定',
      question: '①自部署DBは読み書き可、②経理DBは営業に読み出し可、③営業DBは人事と経理に読み出し可のとき、表の【A部・B部・C部】の正しい組み合わせはどれニャ？',
      choices: [
        'A部：営業部 ／ B部：人事部 ／ C部：経理部',
        'A部：経理部 ／ B部：営業部 ／ C部：人事部',
        'A部：人事部 ／ B部：経理部 ／ C部：営業部',
        'A部：人事部 ／ B部：営業部 ／ C部：経理部'
      ],
      answerIndex: 2,
      explanation: '大正解ニャ！🗝️ 他2部署に読み出し許可のC部＝【営業部】、C部に許可のB部＝【経理部】、残るA部＝【人事部】ニャ！'
    }
  },
  {
    step: 5,
    badge: 'STEP 5 / 5',
    title: 'ファイアウォールの限界 ＆ DMZ要塞設計',
    goal: '🎯 公開サーバの隔離ゾーン選択とFWの限界判定を連続クリアせよ',
    speakerImg: 'fortress_shiba.png',
    speakerName: '🏰 シバ隊長',
    guideText: '外部公開用のWebサーバを置くべきゾーンを選び、ファイアウォールでは防げない「限界」を特定するワン！間違えると両方リセットだワン！',
    keypointTitle: '📌 STEP 5 要点タグ',
    keypointHtml: `
      <div class="kp-tags">
        <span class="kp-pill">🔥 FWの3機能＝フィルタリング・IP変換・遠隔監理</span>
        <span class="kp-pill alert">⚠️ FWの限界＝通信内容の良否までは判断不可</span>
        <span class="kp-pill">🛡️ DMZ（非武装地帯）＝公開サーバを置く緩衝地帯</span>
        <span class="kp-pill">🔒 VPN＝公衆網に作る仮想専用線</span>
      </div>
    `,
    quiz: {
      badge: 'STEP 5 最終チェック',
      title: 'ファイアウォールの限界とDMZ',
      question: '外部公開用のWebサーバを隔離配置する緩衝地帯の名称と、ファイアウォールでは防げない「限界」の組み合わせとして正しいものはどれだワン？',
      choices: [
        'VLAN ／ IPアドレスの変換ができない',
        'DMZ（非武装地帯） ／ 許可された経路を通る「通信内容の良否」までは判断できない',
        'VPN ／ 外部からの通信を一切遮断できない',
        'POS ／ 光信号を電気信号に変換できない'
      ],
      answerIndex: 1,
      explanation: '全5工程完全制覇だワン！🎉🏰 公開サーバは緩衝地帯【DMZ（非武装地帯）】へ置き、FWは【通信内容の良否までは判断できない】のが超重要ポイントだワン！'
    }
  }
];

let currentStep = 1;
let unlockedStep = 1;
let score = 0;
let missCount = 0;
let clearedSteps = { 1: false, 2: false, 3: false, 4: false, 5: false };

let stateStep1 = { inc1: false, inc2: false, inc3: false, lastError: '' };
let stateStep2 = { trojan: false, worm: false, virus: false, unplugged: false, lastError: '' };
let stateStep3 = { tier1: '', tier2: '', tier3: '', pyramidVerified: false, vlanSolved: false, lastError: '' };
let stateStep4 = { deptA: '', deptB: '', deptC: '', solved: false };
let stateStep5 = { dmzMoved: false, fwTested: false, lastError: '' };

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addScore(pts) {
  score += pts;
  const el = document.getElementById('hud-score');
  if (el) el.textContent = score;
  updateRankLabel();
}

function addMiss() { missCount++; }

function updateRankLabel() {
  const doneCount = Object.values(clearedSteps).filter(Boolean).length;
  const ranks = ['研修警備ねこ', '初級CIA防衛員', 'マルウェア検疫官', 'VLAN設計主任', 'アクセス制御参謀', '特級検疫総司令官'];
  const el = document.getElementById('hud-security-level');
  if (el) el.textContent = ranks[doneCount] || ranks[0];
}

window.startMission = function () {
  sfxClick();
  playBgm(bgmMain);
  showScreen('screen-main');
  loadStep(1);
};

window.jumpToStep = function (stepNum) {
  if (stepNum > unlockedStep) {
    sfxWrong();
    const gText = document.getElementById('guide-text');
    if (gText) {
      gText.innerHTML = `<span style="color:#fb7185;font-weight:900;">🔒 STEP ${stepNum} はまだロックされているニャ！現在のSTEPの体験と理解度チェックをクリアすると解放されるニャ！</span>`;
    }
    return;
  }
  sfxClick();
  showScreen('screen-main');
  loadStep(stepNum);
};

function loadStep(stepNum) {
  currentStep = stepNum;
  const cfg = STEPS_CONFIG[stepNum - 1];

  for (let i = 1; i <= 5; i++) {
    const tab = document.getElementById(`tab-step-${i}`);
    if (!tab) continue;
    const isLocked = i > unlockedStep;
    tab.classList.toggle('active', i === stepNum);
    tab.classList.toggle('cleared', !!clearedSteps[i]);
    tab.classList.toggle('locked', isLocked);
    const numEl = tab.querySelector('.t-num');
    if (numEl) {
      numEl.textContent = isLocked ? `🔒 STEP ${i}` : (clearedSteps[i] ? `✅ STEP ${i}` : `STEP ${i}`);
    }
  }

  document.getElementById('step-badge').textContent = cfg.badge;
  document.getElementById('step-title').textContent = cfg.title;
  document.getElementById('step-goal').textContent = cfg.goal;
  document.getElementById('guide-img').src = cfg.speakerImg;
  document.getElementById('guide-name').textContent = cfg.speakerName;
  document.getElementById('guide-text').innerHTML = cfg.guideText;
  document.getElementById('keypoint-title').textContent = cfg.keypointTitle;
  document.getElementById('keypoint-body').innerHTML = cfg.keypointHtml;

  renderInteractiveStage(stepNum);
  updateQuizUnlockState();
}

function updateQuizUnlockState() {
  const btn = document.getElementById('open-quiz-btn');
  const msg = document.getElementById('mission-status-msg');
  const isReady = checkStepInteractiveComplete(currentStep);
  if (isReady) {
    btn.disabled = false;
    msg.innerHTML = '✅ <strong>体験クリア！</strong> 理解度チェック（一発勝負）へ進もう！';
    msg.style.color = '#34d399';
  } else {
    btn.disabled = true;
    msg.innerHTML = '⚠️ 上の体験パズルをクリアすると理解度チェックに進めます';
    msg.style.color = '#fde047';
  }
}

function checkStepInteractiveComplete(stepNum) {
  if (stepNum === 1) return stateStep1.inc1 && stateStep1.inc2 && stateStep1.inc3;
  if (stepNum === 2) return stateStep2.trojan && stateStep2.worm && stateStep2.virus && stateStep2.unplugged;
  if (stepNum === 3) return stateStep3.pyramidVerified && stateStep3.vlanSolved;
  if (stepNum === 4) return stateStep4.solved;
  if (stepNum === 5) return stateStep5.dmzMoved && stateStep5.fwTested;
  return false;
}

function renderInteractiveStage(stepNum) {
  const stage = document.getElementById('interactive-stage');
  if (stepNum === 1) renderStep1Stage(stage);
  else if (stepNum === 2) renderStep2Stage(stage);
  else if (stepNum === 3) renderStep3Stage(stage);
  else if (stepNum === 4) renderStep4Stage(stage);
  else if (stepNum === 5) renderStep5Stage(stage);
}

// ----------------------------------------------------------------------------
// STEP 1: CIA（3問連続正解・ミスで全リセット＆選択肢シャッフル）
// ----------------------------------------------------------------------------
const CIA_OPTIONS = [
  { code: 'C', label: '🔒 機密性' },
  { code: 'I', label: '📝 完全性' },
  { code: 'A', label: '⚡ 可用性' }
];

function renderStep1Stage(stage) {
  const doneCount = [stateStep1.inc1, stateStep1.inc2, stateStep1.inc3].filter(Boolean).length;
  const incidents = [
    {
      num: 1,
      solved: stateStep1.inc1,
      monsterOk: '🛡️😺',
      monsterNg: '🕊️🔭',
      title: 'パスワード覗き見 ＆ 水飲み場型攻撃',
      victim: '被害：社外秘データの盗み見・流出',
      cond: '条件：許可された人だけアクセス可',
      okMsg: '⭕ 正解！【機密性】を守ったニャ！'
    },
    {
      num: 2,
      solved: stateStep1.inc2,
      monsterOk: '💮😺',
      monsterNg: '🐦‍⬛✏️',
      title: 'Webサイトの金額が勝手に改ざん！',
      victim: '被害：データの不正な書き換え・消去',
      cond: '条件：情報が正確で改ざんされない',
      okMsg: '⭕ 正解！【完全性】を守ったニャ！'
    },
    {
      num: 3,
      solved: stateStep1.inc3,
      monsterOk: '🚀😺',
      monsterNg: '🐶💰',
      title: 'ランサムウェアで業務ストップ！',
      victim: '被害：勝手な暗号化で身代金要求',
      cond: '条件：必要なときにいつでも使える',
      okMsg: '⭕ 正解！【可用性】を守ったニャ！'
    }
  ];

  stage.innerHTML = `
    <div class="lab-sub-header">
      <span class="lab-sub-title">🛡️ 3つの事件現場：守るべき要素を連続正解せよ！（※1つでも間違えると全リセット）</span>
      <span class="lab-progress-pill">連続防衛: ${doneCount} / 3</span>
    </div>
    ${stateStep1.lastError ? `<div style="margin-bottom:8px;padding:8px 12px;border-radius:8px;background:rgba(244,63,94,0.2);border:1.5px solid #fb7185;color:#fecdd3;font-size:0.82rem;font-weight:900;">${stateStep1.lastError}</div>` : ''}
    <div class="cia-incident-grid">
      ${incidents.map(inc => {
        const btns = inc.solved ? CIA_OPTIONS : shuffleArray(CIA_OPTIONS);
        return `
          <div class="incident-card ${inc.solved ? 'resolved' : ''}">
            <div class="inc-header">
              <span class="inc-badge">${inc.solved ? '⭕ 防衛完了' : `🚨 事件①〜③`}</span>
              <span class="inc-monster">${inc.solved ? inc.monsterOk : inc.monsterNg}</span>
            </div>
            <div class="inc-title">${inc.title}</div>
            <div class="spec-badges">
              <span class="s-tag">${inc.victim}</span>
              <span class="s-tag gold">${inc.cond}</span>
            </div>
            <div class="cia-btn-group">
              ${btns.map(b => `
                <button class="cia-choice-btn" onclick="solveCiaIncident(${inc.num}, '${b.code}')" ${inc.solved ? 'disabled' : ''}>${b.label}</button>
              `).join('')}
            </div>
            <div class="inc-result-msg" id="cia-msg-${inc.num}">${inc.solved ? inc.okMsg : '👆 どの要素？'}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

window.solveCiaIncident = function (incNum, pick) {
  const expected = { 1: 'C', 2: 'I', 3: 'A' }[incNum];
  if (pick === expected) {
    sfxHarisen();
    stateStep1[`inc${incNum}`] = true;
    stateStep1.lastError = '';
    addScore(20);
  } else {
    sfxWrong();
    addMiss();
    stateStep1.inc1 = false;
    stateStep1.inc2 = false;
    stateStep1.inc3 = false;
    stateStep1.lastError = '❌ 不正解！連打クリア防止のため3つの事件すべてが未解決にリセット＆ボタン順がシャッフルされたニャ！条件をよく読んで選ぶニャ！';
  }
  renderStep1Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

// ----------------------------------------------------------------------------
// STEP 2: マルウェア3分類（ミスでリセット＆シャッフル）＆ LANケーブル切断
// ----------------------------------------------------------------------------
const MALWARE_OPTIONS = [
  { code: 'trojan', label: '🐴 トロイの木馬' },
  { code: 'worm', label: '🐛 ワーム' },
  { code: 'virus', label: '🦠 ウイルス' }
];

const EMERGENCY_OPTIONS = [
  { code: 'unplug', label: '🔌 直ちにLANケーブルを抜く（Wi-Fiを切る）' },
  { code: 'email', label: '📧 社内ネットワークから全員にメールで連絡する' },
  { code: 'reboot', label: '🔄 LANにつないだままPCを何度も再起動する' }
];

function renderStep2Stage(stage) {
  const allSpecimens = stateStep2.trojan && stateStep2.worm && stateStep2.virus;
  const specs = [
    {
      key: 'trojan',
      solved: stateStep2.trojan,
      title: '👾 検体A：無害な無料アプリに偽装',
      tag1: '<span class="s-tag red">自己増殖：❌ しない</span>',
      tag2: '<span class="s-tag">存在形態：📦 単独で存在</span>',
      okMsg: '⭕ 【トロイの木馬】増殖せず偽装！'
    },
    {
      key: 'worm',
      solved: stateStep2.worm,
      title: '👾 検体B：ネットワークで勝手に増殖',
      tag1: '<span class="s-tag green">自己増殖：⭕ する</span>',
      tag2: '<span class="s-tag gold">存在形態：📦 単独で存在（宿主不要）</span>',
      okMsg: '⭕ 【ワーム】単独で自己増殖！'
    },
    {
      key: 'virus',
      solved: stateStep2.virus,
      title: '👾 検体C：他のファイルを書き換え潜伏',
      tag1: '<span class="s-tag green">自己増殖：⭕ する</span>',
      tag2: '<span class="s-tag red">存在形態：🦠 宿主ファイルに寄生</span>',
      okMsg: '⭕ 【ウイルス】宿主に寄生し増殖！'
    }
  ];
  const emBtns = stateStep2.unplugged ? EMERGENCY_OPTIONS : shuffleArray(EMERGENCY_OPTIONS);

  stage.innerHTML = `
    <div class="lab-sub-header">
      <span class="lab-sub-title">🔬 ① レントゲン特徴タグからマルウェア3種を連続正解せよ！（※ミスで全リセット）</span>
      <span class="lab-progress-pill">連続検疫: ${[stateStep2.trojan, stateStep2.worm, stateStep2.virus].filter(Boolean).length} / 3</span>
    </div>
    ${stateStep2.lastError ? `<div style="margin-bottom:8px;padding:8px 12px;border-radius:8px;background:rgba(244,63,94,0.2);border:1.5px solid #fb7185;color:#fecdd3;font-size:0.82rem;font-weight:900;">${stateStep2.lastError}</div>` : ''}

    <div class="malware-lab-grid">
      ${specs.map(sp => {
        const btns = sp.solved ? MALWARE_OPTIONS : shuffleArray(MALWARE_OPTIONS);
        return `
          <div class="specimen-card ${sp.solved ? 'identified' : ''}">
            <div class="inc-title">${sp.title}</div>
            <div class="spec-badges">${sp.tag1}${sp.tag2}</div>
            <div class="cia-btn-group">
              ${btns.map(b => `
                <button class="cia-choice-btn" onclick="identifyMalware('${sp.key}', '${b.code}')" ${sp.solved ? 'disabled' : ''}>${b.label}</button>
              `).join('')}
            </div>
            <div class="inc-result-msg" id="mal-msg-${sp.key}">${sp.solved ? sp.okMsg : '👆 どれ？'}</div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="lan-emergency-box ${stateStep2.unplugged ? 'safe' : ''}">
      <div style="font-size:0.98rem;font-weight:900;color:#fde047;">
        ${stateStep2.unplugged ? '🛡️ ネットワーク遮断完了！感染拡大を阻止しました！' : '🚨 ② 社員PCがマルウェア感染！真っ先にやるべき初動対応は？（※間違えると検体A〜Cからやり直し！）'}
      </div>
      <div class="cable-plug-visual">
        <span>💻 感染PC</span>
        <span style="color:${stateStep2.unplugged ? '#34d399' : '#fb7185'};">
          ${stateStep2.unplugged ? '🔌❌ ━━ [スポーン！切断済] ━━ ❌🌐 社内LAN' : '🔌⚡ ━━ [接続中！感染拡大の危機] ━━ 🌐 社内LAN'}
        </span>
      </div>
      <div class="unplug-action-row">
        ${emBtns.map(eb => `
          <button class="emergency-btn" onclick="handleEmergencyAction('${eb.code}')" ${(!allSpecimens || stateStep2.unplugged) ? 'disabled' : ''}>
            ${eb.label}
          </button>
        `).join('')}
      </div>
      <div id="emergency-feedback" style="margin-top:6px;font-size:0.8rem;font-weight:800;color:#fef08a;">
        ${!allSpecimens ? '※まず上の検体A〜Cを3つ連続で正しく仕分けよう！' : (stateStep2.unplugged ? '⭕ 鉄則：被害拡大を防ぐため、直ちにネットワークから切断する！' : '👆 初動対応をクリック！')}
      </div>
    </div>
  `;
}

window.identifyMalware = function (target, pick) {
  if (target === pick) {
    sfxCorrect();
    stateStep2[target] = true;
    stateStep2.lastError = '';
    addScore(15);
  } else {
    sfxWrong();
    addMiss();
    stateStep2.trojan = false;
    stateStep2.worm = false;
    stateStep2.virus = false;
    stateStep2.unplugged = false;
    stateStep2.lastError = '❌ 不正解！3つの検体すべてがリセット＆シャッフルされたニャ！「自己増殖するか」「宿主ファイルに寄生するか」をよく見て選ぶニャ！';
  }
  renderStep2Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

window.handleEmergencyAction = function (action) {
  if (action === 'unplug') {
    sfxUnplug();
    stateStep2.unplugged = true;
    stateStep2.lastError = '';
    addScore(30);
  } else {
    sfxWrong();
    addMiss();
    stateStep2.trojan = false;
    stateStep2.worm = false;
    stateStep2.virus = false;
    stateStep2.unplugged = false;
    stateStep2.lastError = '❌ 初動対応ミスで社内LAN全体に感染が広がってしまったワン！検体A〜Cの仕分けからやり直しだワン！';
  }
  renderStep2Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

// ----------------------------------------------------------------------------
// STEP 3: ポリシー3階層ピラミッド（一括判定・ミスでリセット）＆ VLAN技術選択
// ----------------------------------------------------------------------------
function renderStep3Stage(stage) {
  const vlanChoices = stateStep3.vlanSolved ? ['VLAN（仮想LAN）', 'VPN（仮想専用線）', 'DMZ（非武装地帯）'] : shuffleArray(['VLAN（仮想LAN）', 'VPN（仮想専用線）', 'DMZ（非武装地帯）']);
  stage.innerHTML = `
    ${stateStep3.lastError ? `<div style="margin-bottom:8px;padding:8px 12px;border-radius:8px;background:rgba(244,63,94,0.2);border:1.5px solid #fb7185;color:#fecdd3;font-size:0.82rem;font-weight:900;">${stateStep3.lastError}</div>` : ''}
    <div class="step3-dual-grid">
      <div class="sub-panel">
        <div class="lab-sub-header">
          <span class="lab-sub-title">🏛️ ① セキュリティポリシー3階層</span>
          <span class="lab-progress-pill">${stateStep3.pyramidVerified ? '⭕ 判定OK！' : '未判定'}</span>
        </div>

        <div class="pyramid-slot">
          <span><strong style="color:#fde047;">【上段】</strong>組織の基本的な考え方・宣言</span>
          <select onchange="setPolicyTier(1, this.value)" class="tier-select" ${stateStep3.pyramidVerified ? 'disabled' : ''}>
            <option value="">▼ 選択</option>
            <option value="対策基準" ${stateStep3.tier1 === '対策基準' ? 'selected' : ''}>対策基準</option>
            <option value="実施手順" ${stateStep3.tier1 === '実施手順' ? 'selected' : ''}>実施手順</option>
            <option value="基本方針" ${stateStep3.tier1 === '基本方針' ? 'selected' : ''}>基本方針</option>
          </select>
        </div>

        <div class="pyramid-slot">
          <span><strong style="color:#38bdf8;">【中段】</strong>方針を守るための具体的な規則・基準</span>
          <select onchange="setPolicyTier(2, this.value)" class="tier-select" ${stateStep3.pyramidVerified ? 'disabled' : ''}>
            <option value="">▼ 選択</option>
            <option value="実施手順" ${stateStep3.tier2 === '実施手順' ? 'selected' : ''}>実施手順</option>
            <option value="基本方針" ${stateStep3.tier2 === '基本方針' ? 'selected' : ''}>基本方針</option>
            <option value="対策基準" ${stateStep3.tier2 === '対策基準' ? 'selected' : ''}>対策基準</option>
          </select>
        </div>

        <div class="pyramid-slot">
          <span><strong style="color:#34d399;">【下段】</strong>具体的な操作手続き・マニュアル</span>
          <select onchange="setPolicyTier(3, this.value)" class="tier-select" ${stateStep3.pyramidVerified ? 'disabled' : ''}>
            <option value="">▼ 選択</option>
            <option value="基本方針" ${stateStep3.tier3 === '基本方針' ? 'selected' : ''}>基本方針</option>
            <option value="対策基準" ${stateStep3.tier3 === '対策基準' ? 'selected' : ''}>対策基準</option>
            <option value="実施手順" ${stateStep3.tier3 === '実施手順' ? 'selected' : ''}>実施手順</option>
          </select>
        </div>

        <button class="quiz-trigger-btn" style="margin-top:8px;width:100%;" onclick="verifyPolicyPyramid()" ${stateStep3.pyramidVerified ? 'disabled' : ''}>
          ${stateStep3.pyramidVerified ? '⭕ 【基本方針 ➔ 対策基準 ➔ 実施手順】完成！' : '🔍 3階層ピラミッドを判定する！'}
        </button>
      </div>

      <div class="sub-panel">
        <div class="lab-sub-header">
          <span class="lab-sub-title">🔀 ② スイッチによる部署別ネットワーク分離</span>
          <span class="lab-progress-pill">${stateStep3.vlanSolved ? '⭕ 分離済' : '未分離'}</span>
        </div>

        <div class="vlan-port-grid">
          <div class="vlan-pc-card ${stateStep3.vlanSolved ? 'vlan-a' : ''}">
            <strong>💻 ポート1 (開発部)</strong>
            <div style="font-size:0.75rem;color:#a7f3d0;">${stateStep3.vlanSolved ? '🟢 グループ1 (開発VLAN)' : '🌐 同一LAN（感染リスク）'}</div>
          </div>
          <div class="vlan-pc-card ${stateStep3.vlanSolved ? 'vlan-b' : ''}">
            <strong>💻 ポート2 (人事部)</strong>
            <div style="font-size:0.75rem;color:#fde68a;">${stateStep3.vlanSolved ? '🟠 グループ2 (人事VLAN)' : '🌐 同一LAN（感染リスク）'}</div>
          </div>
          <div class="vlan-pc-card ${stateStep3.vlanSolved ? 'vlan-a' : ''}">
            <strong>💻 ポート3 (開発部)</strong>
            <div style="font-size:0.75rem;color:#a7f3d0;">${stateStep3.vlanSolved ? '🟢 グループ1 (開発VLAN)' : '🌐 同一LAN（感染リスク）'}</div>
          </div>
          <div class="vlan-pc-card ${stateStep3.vlanSolved ? 'vlan-b' : ''}">
            <strong>💻 ポート4 (人事部)</strong>
            <div style="font-size:0.75rem;color:#fde68a;">${stateStep3.vlanSolved ? '🟠 グループ2 (人事VLAN)' : '🌐 同一LAN（感染リスク）'}</div>
          </div>
        </div>

        <div style="font-size:0.8rem;font-weight:800;color:#fde047;margin-bottom:6px;">
          ❓ 物理的な配線に関係なく、スイッチのポート単位で仮想的なLANグループを作る技術はどれ？（※間違えると①もリセット！）
        </div>
        <div class="cia-btn-group">
          ${vlanChoices.map(vc => `
            <button class="cia-choice-btn" onclick="pickVlanTech('${vc}')" ${(!stateStep3.pyramidVerified || stateStep3.vlanSolved) ? 'disabled' : ''}>${vc}</button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

window.setPolicyTier = function (tierNum, val) {
  sfxClick();
  stateStep3[`tier${tierNum}`] = val;
};

window.verifyPolicyPyramid = function () {
  if (stateStep3.tier1 === '基本方針' && stateStep3.tier2 === '対策基準' && stateStep3.tier3 === '実施手順') {
    sfxCorrect();
    stateStep3.pyramidVerified = true;
    stateStep3.lastError = '';
    addScore(30);
  } else {
    sfxWrong();
    addMiss();
    stateStep3.tier1 = '';
    stateStep3.tier2 = '';
    stateStep3.tier3 = '';
    stateStep3.pyramidVerified = false;
    stateStep3.vlanSolved = false;
    stateStep3.lastError = '❌ 3階層の順番が違うワン！プルダウンがリセットされたワン。上段（宣言）➔中段（規則）➔下段（手順）の順に選んで判定ボタンを押すワン！';
  }
  renderStep3Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

window.pickVlanTech = function (picked) {
  if (picked.startsWith('VLAN')) {
    sfxCorrect();
    stateStep3.vlanSolved = true;
    stateStep3.lastError = '';
    addScore(30);
  } else {
    sfxWrong();
    addMiss();
    stateStep3.tier1 = '';
    stateStep3.tier2 = '';
    stateStep3.tier3 = '';
    stateStep3.pyramidVerified = false;
    stateStep3.vlanSolved = false;
    stateStep3.lastError = `❌ 「${picked}」ではないワン！連打防止のため①の3階層ピラミッドもリセットされたワン！もう一度①から慎重に選ぼう！`;
  }
  renderStep3Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

// ----------------------------------------------------------------------------
// STEP 4: アクセス制御パズル（ネタバレ削除・ミスでプルダウン全リセット）
// ----------------------------------------------------------------------------
function renderStep4Stage(stage) {
  stage.innerHTML = `
    <div class="lab-sub-header">
      <span class="lab-sub-title">🗝️ 3つの条件タグと表を見比べて、A部・B部・C部を当てよう！（※ミスで選択リセット）</span>
      <span class="lab-progress-pill">${stateStep4.solved ? '⭕ 特定完了！' : '推理中'}</span>
    </div>

    <div class="rule-tags-row">
      <div class="rule-chip">📌 条件①：自部署DBは <strong>⭕読み書き</strong> 可</div>
      <div class="rule-chip">📌 条件②：<strong>経理部DB</strong> ➔ 営業部に <strong>📖読み出し</strong> 可</div>
      <div class="rule-chip gold">📌 条件③：<strong>営業部DB</strong> ➔ 他2部署に <strong>📖読み出し</strong> 可</div>
    </div>

    <table class="access-table">
      <thead>
        <tr>
          <th>データベース</th>
          <th>A部の社員</th>
          <th>B部の社員</th>
          <th>C部の社員</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>DB①（A部のDB）</strong></td>
          <td class="perm-rw">⭕ 読み書き</td>
          <td class="perm-no">❌ 不可</td>
          <td class="perm-no">❌ 不可</td>
        </tr>
        <tr>
          <td><strong>DB②（B部のDB）</strong></td>
          <td class="perm-no">❌ 不可</td>
          <td class="perm-rw">⭕ 読み書き</td>
          <td class="perm-r">📖 読み出し</td>
        </tr>
        <tr>
          <td><strong>DB③（C部のDB）</strong></td>
          <td class="perm-r">📖 読み出し</td>
          <td class="perm-r">📖 読み出し</td>
          <td class="perm-rw">⭕ 読み書き</td>
        </tr>
      </tbody>
    </table>

    <div class="dept-select-bar">
      <div>
        <strong style="color:#fde047;">A部 ＝ </strong>
        <select onchange="updateDeptGuess('deptA', this.value)" class="tier-select" ${stateStep4.solved ? 'disabled' : ''}>
          <option value="">▼ 選択</option>
          <option value="人事部" ${stateStep4.deptA === '人事部' ? 'selected' : ''}>人事部</option>
          <option value="経理部" ${stateStep4.deptA === '経理部' ? 'selected' : ''}>経理部</option>
          <option value="営業部" ${stateStep4.deptA === '営業部' ? 'selected' : ''}>営業部</option>
        </select>
      </div>
      <div>
        <strong style="color:#38bdf8;">B部 ＝ </strong>
        <select onchange="updateDeptGuess('deptB', this.value)" class="tier-select" ${stateStep4.solved ? 'disabled' : ''}>
          <option value="">▼ 選択</option>
          <option value="人事部" ${stateStep4.deptB === '人事部' ? 'selected' : ''}>人事部</option>
          <option value="経理部" ${stateStep4.deptB === '経理部' ? 'selected' : ''}>経理部</option>
          <option value="営業部" ${stateStep4.deptB === '営業部' ? 'selected' : ''}>営業部</option>
        </select>
      </div>
      <div>
        <strong style="color:#34d399;">C部 ＝ </strong>
        <select onchange="updateDeptGuess('deptC', this.value)" class="tier-select" ${stateStep4.solved ? 'disabled' : ''}>
          <option value="">▼ 選択</option>
          <option value="人事部" ${stateStep4.deptC === '人事部' ? 'selected' : ''}>人事部</option>
          <option value="経理部" ${stateStep4.deptC === '経理部' ? 'selected' : ''}>経理部</option>
          <option value="営業部" ${stateStep4.deptC === '営業部' ? 'selected' : ''}>営業部</option>
        </select>
      </div>
      <button class="cia-choice-btn" style="padding:8px 18px;background:#10b981;color:#022c22;border-color:#fff;" onclick="verifyDeptPuzzle()" ${stateStep4.solved ? 'disabled' : ''}>
        🔍 判定する！
      </button>
    </div>

    <div id="step4-feedback" style="margin-top:8px;text-align:center;font-size:0.84rem;font-weight:900;color:${stateStep4.solved ? '#34d399' : '#fde047'};">
      ${stateStep4.solved ? '🎉 正解！【 A部：人事部 ／ B部：経理部 ／ C部：営業部 】ニャ！' : '👆 3つの部署をすべて選んで「🔍 判定する！」を押そう！'}
    </div>
  `;
}

window.updateDeptGuess = function (key, val) {
  sfxClick();
  stateStep4[key] = val;
};

window.verifyDeptPuzzle = function () {
  if (stateStep4.deptA === '人事部' && stateStep4.deptB === '経理部' && stateStep4.deptC === '営業部') {
    sfxCorrect();
    stateStep4.solved = true;
    addScore(60);
    renderStep4Stage(document.getElementById('interactive-stage'));
    updateQuizUnlockState();
  } else {
    sfxWrong();
    addMiss();
    stateStep4.deptA = '';
    stateStep4.deptB = '';
    stateStep4.deptC = '';
    renderStep4Stage(document.getElementById('interactive-stage'));
    const fb = document.getElementById('step4-feedback');
    if (fb) {
      fb.innerHTML = '❌ 不正解！3つの選択がリセットされたニャ！条件③「他2つの部に読み出しを許可しているDB③（C部）」がどの部署か考えてみよう！';
      fb.style.color = '#fb7185';
    }
  }
};

// ----------------------------------------------------------------------------
// STEP 5: DMZ配置ゾーン3択 ＆ FWの限界3択（ミスで両方リセット＆シャッフル）
// ----------------------------------------------------------------------------
const FW_LIMIT_OPTIONS = [
  { code: 'cannot_judge', label: '通り道は制限できるが、許可された通信の「内容の良否」までは判断できない' },
  { code: 'can_judge', label: '通信データの「内容の良否」やウイルス感染まで100%完璧に判断できる' },
  { code: 'no_ip', label: '送信元や宛先のIPアドレス・ポート番号を見ることができない' }
];

function renderStep5Stage(stage) {
  const fwOpts = stateStep5.fwTested ? FW_LIMIT_OPTIONS : shuffleArray(FW_LIMIT_OPTIONS);
  stage.innerHTML = `
    <div class="lab-sub-header">
      <span class="lab-sub-title">🧱 ① 公開Webサーバを配置すべきゾーンを選び、② FWの限界を特定せよ！（※ミスでリセット）</span>
      <span class="lab-progress-pill">${(stateStep5.dmzMoved && stateStep5.fwTested) ? '⭕ 要塞完了！' : '防衛設定中'}</span>
    </div>
    ${stateStep5.lastError ? `<div style="margin-bottom:8px;padding:8px 12px;border-radius:8px;background:rgba(244,63,94,0.2);border:1.5px solid #fb7185;color:#fecdd3;font-size:0.82rem;font-weight:900;">${stateStep5.lastError}</div>` : ''}

    <div class="dmz-zone-grid">
      <div class="zone-box">
        <div style="font-weight:900;color:#fb7185;">🌐 ゾーンA：外部（インターネット）</div>
        <div style="font-size:0.78rem;margin:6px 0;color:#cbd5e1;">ファイアウォールの外側（無防備）</div>
        <button class="cia-choice-btn" style="width:100%;" onclick="pickServerZone('ext')" ${stateStep5.dmzMoved ? 'disabled' : ''}>
          ここに公開Webサーバを置く
        </button>
      </div>

      <div class="zone-box ${stateStep5.dmzMoved ? 'dmz-active' : ''}">
        <div style="font-weight:900;color:#fde047;">🛡️ ゾーンB：DMZ（非武装地帯）</div>
        <div style="font-size:0.78rem;margin:6px 0;color:#cbd5e1;">外部からも内部からも隔離された緩衝地帯</div>
        <button class="cia-choice-btn" style="width:100%;" onclick="pickServerZone('dmz')" ${stateStep5.dmzMoved ? 'disabled' : ''}>
          ${stateStep5.dmzMoved ? '⭕ DMZに隔離配置完了！' : 'ここに公開Webサーバを置く'}
        </button>
      </div>

      <div class="zone-box">
        <div style="font-weight:900;color:#34d399;">🏢 ゾーンC：内部（社内LAN）</div>
        <div style="font-size:0.78rem;margin:6px 0;color:#cbd5e1;">社外秘DBや社員PCがある重要区域</div>
        <button class="cia-choice-btn" style="width:100%;" onclick="pickServerZone('int')" ${stateStep5.dmzMoved ? 'disabled' : ''}>
          ここに公開Webサーバを置く
        </button>
      </div>
    </div>

    <div style="background:#0d262f;border:2px solid #38bdf8;border-radius:12px;padding:12px;text-align:center;">
      <div style="font-weight:900;color:#fde047;margin-bottom:8px;">
        🔥 ② ファイアウォール（フィルタリング・IP変換・遠隔監理）の「限界」として正しいものはどれ？（※間違えると①もリセット！）
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;max-width:680px;margin:0 auto;">
        ${fwOpts.map(o => `
          <button class="cia-choice-btn" style="padding:10px 14px;" onclick="testFirewallLimit('${o.code}')" ${(!stateStep5.dmzMoved || stateStep5.fwTested) ? 'disabled' : ''}>
            ${o.label}
          </button>
        `).join('')}
      </div>
      <div id="step5-fw-msg" style="margin-top:8px;font-size:0.82rem;font-weight:900;color:${stateStep5.fwTested ? '#34d399' : '#fde047'};">
        ${!stateStep5.dmzMoved ? '※まず上の①で公開Webサーバを置くべきゾーンを選ぼう！' : (stateStep5.fwTested ? '⭕ 正解！FWは通り道の検問はできるが、「通信内容の良否」までは判断できないワン！' : '👆 正しい特徴をクリック！')}
      </div>
    </div>
  `;
}

window.pickServerZone = function (zone) {
  if (zone === 'dmz') {
    sfxCorrect();
    stateStep5.dmzMoved = true;
    stateStep5.lastError = '';
    addScore(30);
  } else {
    sfxWrong();
    addMiss();
    stateStep5.dmzMoved = false;
    stateStep5.fwTested = false;
    stateStep5.lastError = zone === 'int'
      ? '❌ 社内LANに公開サーバを置くと、侵入されたときに社外秘DBまで一気に盗まれてしまうワン！外部と内部の中間の緩衝地帯を選ぶワン！'
      : '❌ ファイアウォールの外（外部）に裸で置くと無防備すぎるワン！緩衝地帯を選ぶワン！';
  }
  renderStep5Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

window.testFirewallLimit = function (choice) {
  if (choice === 'cannot_judge') {
    sfxCorrect();
    stateStep5.fwTested = true;
    stateStep5.lastError = '';
    addScore(40);
  } else {
    sfxWrong();
    addMiss();
    stateStep5.dmzMoved = false;
    stateStep5.fwTested = false;
    stateStep5.lastError = '❌ 不正解！連打防止のため①のサーバ配置からリセットされたワン！FWは宛先や送信元を見て通行の可否を決めるため、中身の良否までは判断できないワン！';
  }
  renderStep5Stage(document.getElementById('interactive-stage'));
  updateQuizUnlockState();
};

// ===== 検収ミニテストモーダル（一発勝負・選択肢シャッフル・ミス時はモーダル閉鎖） =====
window.openStepQuiz = function () {
  sfxClick();
  const cfg = STEPS_CONFIG[currentStep - 1];
  const q = cfg.quiz;

  document.getElementById('qm-badge').textContent = q.badge;
  document.getElementById('qm-title').textContent = q.title + '（一発勝負！）';
  document.getElementById('qm-question').textContent = q.question;

  const choicesEl = document.getElementById('qm-choices');
  choicesEl.innerHTML = '';
  const prefixes = ['ア', 'イ', 'ウ', 'エ'];
  const indexedChoices = q.choices.map((cText, idx) => ({ text: cText, isAns: idx === q.answerIndex }));
  const shuffled = shuffleArray(indexedChoices);

  shuffled.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.className = 'qm-choice-btn';
    btn.textContent = `${prefixes[idx]}. ${item.text}`;
    btn.onclick = () => checkStepQuizAnswer(item.isAns, btn);
    choicesEl.appendChild(btn);
  });

  document.getElementById('qm-feedback').classList.add('hidden');
  document.getElementById('quiz-modal').classList.remove('hidden');
};

function checkStepQuizAnswer(isCorrect, btnEl) {
  const cfg = STEPS_CONFIG[currentStep - 1];
  const q = cfg.quiz;
  const allBtns = document.querySelectorAll('.qm-choice-btn');
  allBtns.forEach(b => (b.disabled = true));

  const fb = document.getElementById('qm-feedback');
  const nextBtn = document.getElementById('qm-next-btn');

  if (isCorrect) {
    sfxCorrect();
    btnEl.classList.add('correct');

    if (!clearedSteps[currentStep]) {
      clearedSteps[currentStep] = true;
      addScore(50);
    }
    if (currentStep < 5 && unlockedStep < currentStep + 1) {
      unlockedStep = currentStep + 1;
    }

    document.getElementById('qm-result-title').textContent = '⭕ 一発クリア！';
    document.getElementById('qm-explanation').textContent = q.explanation;
    nextBtn.onclick = () => proceedNextStep();
    nextBtn.innerHTML = currentStep < 5
      ? `<span>STEP ${currentStep + 1} へ進む ➔</span>`
      : `<span>🎉 クリア画面（あいことば）へ ➔</span>`;
    fb.classList.remove('hidden');
  } else {
    sfxWrong();
    addMiss();
    btnEl.classList.add('wrong');
    document.getElementById('qm-result-title').textContent = '❌ 不正解！（連打防止のため再挑戦時はシャッフルされます）';
    document.getElementById('qm-explanation').textContent = 'もう一度ステージの要点タグを確認してから、理解度チェックに再挑戦しよう！';
    nextBtn.onclick = () => {
      sfxClick();
      document.getElementById('quiz-modal').classList.add('hidden');
    };
    nextBtn.innerHTML = '<span>🔄 ステージに戻って再挑戦する</span>';
    fb.classList.remove('hidden');
  }
}

window.proceedNextStep = function () {
  sfxClick();
  document.getElementById('quiz-modal').classList.add('hidden');
  if (currentStep < 5) {
    loadStep(currentStep + 1);
  } else {
    const allCleared = [1, 2, 3, 4, 5].every(s => !!clearedSteps[s]);
    if (!allCleared) {
      const firstUncleared = [1, 2, 3, 4, 5].find(s => !clearedSteps[s]) || 1;
      loadStep(firstUncleared);
      return;
    }
    sfxFanfare();
    document.getElementById('clear-score').textContent = `${score} 点`;
    document.getElementById('clear-miss').textContent = `${missCount} 回`;
    showScreen('screen-clear');
  }
};

window.copyKeyword = function () {
  const word = document.getElementById('secret-keyword-text').textContent.trim();
  const btn = document.getElementById('copy-keyword-btn');
  navigator.clipboard.writeText(word).then(() => {
    sfxCorrect();
    btn.textContent = '✅ コピー完了！';
    setTimeout(() => { btn.textContent = '📋 あいことばをコピー'; }, 2500);
  }).catch(() => {});
};
