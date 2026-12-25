/* Local, code-drawn classroom illustrations. No model calls or production-task writes. */
(function () {
  'use strict';

  const bound = new WeakSet();
  const contexts = {};
  let serial = 0;
  let audioContext = null;
  let audioSources = [];
  let audioTimer = null;
  let audioVersion = 0;
  let audioRoot = null;
  const state = {
    outline: 'vindication',
    action: 0,
    errors: [],
    view: 'mid',
    motion: 'fixed',
    ambient: true,
    track: false,
    order: ['S2', 'S1', 'S3'],
    audioPlaying: false,
    audioMessage: ''
  };
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const button = (text, action, value, active, disabled) => '<button type="button" class="agc-button' + (active ? ' agc-active' : '') + '" data-agc-action="' + action + '" data-agc-value="' + escape(value) + '"' + (active !== undefined ? ' aria-pressed="' + !!active + '"' : '') + (disabled ? ' disabled' : '') + '>' + escape(text) + '</button>';
  const output = text => '<div class="agc-output"><strong>带到下一步：</strong>' + text + '</div>';
  const knowledge = (title, text) => '<details class="agc-knowledge"><summary>' + title + '</summary>' + text + '</details>';
  const reducedMotion = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  function person(x, role, phase, bad) {
    const specs = {
      lin: { name: '林晚 · 24 岁', fill: bad ? '#5e9d83' : '#f3eadb', stroke: '#c8bda9', hair: '#293441', tie: false },
      gu: { name: '顾沉 · 30 岁', fill: '#23456b', stroke: '#18334e', hair: '#25323e', tie: true },
      zhou: { name: '周曼 · 28 岁', fill: '#8a354d', stroke: '#69263a', hair: '#3d2c35', tie: false }
    };
    const c = specs[role];
    let arms = '<path d="M-31 186L-39 228M31 186L38 229" fill="none" stroke="' + c.fill + '" stroke-width="15" stroke-linecap="round"/>';
    if (role === 'lin') arms = '<path d="M-31 186L-40 229M31 186L48 211L69 228" fill="none" stroke="' + c.fill + '" stroke-width="15" stroke-linecap="round"/><path d="M61 224L77 231" stroke="#e8baa0" stroke-width="10" stroke-linecap="round"/><path d="M62 222L60 231" stroke="#cf3948" stroke-width="4" stroke-linecap="round"/>';
    if (role === 'zhou' && phase === 'conflict') arms = '<path d="M-31 186L-64 203L-92 204M31 186L38 229" fill="none" stroke="' + c.fill + '" stroke-width="15" stroke-linecap="round"/><path d="M-91 204L-107 204" stroke="#e8baa0" stroke-width="9" stroke-linecap="round"/>';
    if (role === 'gu' && phase !== 'conflict' && phase !== 'assets') arms = '<path d="M-31 186L-51 209L-70 218M31 186L51 205" fill="none" stroke="' + c.fill + '" stroke-width="15" stroke-linecap="round"/><path d="M-70 218L-79 214M51 205L58 201" stroke="#e8baa0" stroke-width="9" stroke-linecap="round"/>';
    const hair = role === 'lin' ? '<path d="M-25 116C-32 78 26 77 28 113L32 176H-31Z" fill="' + c.hair + '"/>' : role === 'zhou' ? '<path d="M-25 117C-34 80 25 80 29 115L23 156H-26Z" fill="' + c.hair + '"/>' : '<path d="M-26 113C-31 85 21 78 27 111L11 98L-6 106Z" fill="' + c.hair + '"/>';
    return '<g transform="translate(' + x + ' 0)">' + hair +
      '<rect x="-10" y="143" width="20" height="24" rx="5" fill="#e8baa0"/><ellipse cx="0" cy="122" rx="23" ry="29" fill="#efc3a6"/>' +
      '<path d="M-24 117Q-14 90 14 98L25 116L8 104L-5 110Z" fill="' + c.hair + '"/>' +
      '<path d="M-34 164Q0 148 34 164L39 252H-39Z" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="2"/>' +
      '<path d="M-13 160L0 205L13 160" fill="#fffaf1"/><path d="M-13 160L-20 183L-9 194M13 160L20 183L9 194" fill="none" stroke="' + c.stroke + '" stroke-width="2"/>' +
      (c.tie ? '<path d="M0 169L6 178L3 208H-3L-6 178Z" fill="#7488a2"/>' : '') + arms +
      '<circle cx="-7" cy="121" r="2.5" fill="#263744"/><circle cx="7" cy="121" r="2.5" fill="#263744"/><path d="M-6 137H6" stroke="#9f6d5e" stroke-width="2" stroke-linecap="round"/></g>';
  }

  function scene(options) {
    const opt = Object.assign({ view: 'wide', phase: 'evidence', bad: false, markers: [], ambient: false, motion: 'fixed', label: '林晚、顾沉、周曼在公司会议室的课堂图示' }, options);
    const id = 'agc-scene-' + (++serial);
    const viewBox = { wide: '0 0 640 360', mid: '115 75 475 265', detail: '258 25 350 148' }[opt.view] || '0 0 640 360';
    const dynamic = !reducedMotion();
    let screen;
    if (opt.phase === 'conflict') screen = '<text x="421" y="66" text-anchor="middle" fill="#f1f6fc" font-size="21">项目提案评审</text><text x="421" y="98" text-anchor="middle" fill="#bfd1e5" font-size="15">周曼质疑原创 · 方案被退回</text><text x="421" y="128" text-anchor="middle" fill="#bfd1e5" font-size="14">此时尚未展示原稿版本记录</text>';
    else if (opt.phase === 'recognition') screen = '<text x="421" y="63" text-anchor="middle" fill="#f1f6fc" font-size="21">项目主导：林晚</text><text x="421" y="95" text-anchor="middle" fill="#b8ead9" font-size="17">方案署名：林晚</text><text x="421" y="125" text-anchor="middle" fill="#bfd1e5" font-size="14">依据公司系统原稿版本记录确认</text>';
    else if (opt.phase === 'assets') screen = '<text x="421" y="72" text-anchor="middle" fill="#f1f6fc" font-size="21">公司会议室</text><text x="421" y="107" text-anchor="middle" fill="#bfd1e5" font-size="14">资产组合核对 · 不是故事分镜</text>';
    else screen = '<text x="421" y="57" text-anchor="middle" fill="#f1f6fc" font-size="18">公司系统 · 原稿版本记录</text><text x="289" y="90" fill="#b8ead9" font-size="18">林晚：提交更早</text><text x="289" y="119" fill="#d2ddea" font-size="18">周曼：提交较晚</text><text x="421" y="141" text-anchor="middle" fill="#bfd1e5" font-size="12">顾沉核对记录后要求道歉</text>';
    const driveY = opt.bad ? 191 : 267;
    const connectorX = opt.bad ? 333 : 321;
    if (opt.view === 'detail') {
      return '<svg class="agc-diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-labelledby="' + id + '-title"><title id="' + id + '-title">证据特写：无遮挡的公司系统原稿版本记录，林晚提交更早、周曼提交较晚</title><rect width="640" height="360" fill="#eaf1f7"/><rect x="36" y="29" width="568" height="294" rx="13" fill="#213f5c" stroke="#648399" stroke-width="5"/><g font-family="sans-serif"><text x="320" y="77" text-anchor="middle" fill="#f1f6fc" font-size="25">公司系统 · 原稿版本记录</text><text x="320" y="109" text-anchor="middle" fill="#bfd1e5" font-size="17">同一方案 · 核对原稿、作者与版本</text><rect x="71" y="136" width="498" height="56" rx="8" fill="#315f65"/><text x="94" y="172" fill="#d0f5e6" font-size="25">林晚：提交更早</text><rect x="71" y="206" width="498" height="56" rx="8" fill="#304d68"/><text x="94" y="242" fill="#e0e8f2" font-size="25">周曼：提交较晚</text><text x="320" y="296" text-anchor="middle" fill="#bfd1e5" font-size="16">顾沉核对同一方案记录后要求道歉</text></g></svg>';
    }

    let picture = '<rect x="-100" y="-80" width="860" height="520" fill="#eaf1f7"/><path d="M-100 277H760V440H-100Z" fill="#cbd7e2"/>' +
      '<rect x="25" y="26" width="187" height="115" rx="5" fill="#c6e0ed" stroke="#9cb9cb" stroke-width="3"/><path d="M38 129V93H65V109H82V71H110V102H136V83H162V108H198V133Z" fill="#91b2c6"/><path d="M25 64H212M25 102H212M120 26V141" stroke="#edf6fb" stroke-width="4"/>' +
      '<rect x="255" y="23" width="353" height="133" rx="8" fill="#213f5c" stroke="#648399" stroke-width="4"/><g font-family="sans-serif">' + screen + '</g>' +
      '<path d="M432 157V190M403 191H461" stroke="#587286" stroke-width="5"/>' +
      '<rect x="140" y="156" width="70" height="102" rx="16" fill="#9eafbe"/><rect x="305" y="156" width="70" height="102" rx="16" fill="#9eafbe"/><rect x="465" y="156" width="70" height="102" rx="16" fill="#9eafbe"/>' +
      person(175, 'lin', opt.phase, opt.bad) + person(340, 'gu', opt.phase, false) + person(500, 'zhou', opt.phase, false) +
      '<ellipse cx="325" cy="327" rx="270" ry="20" fill="#9cadbb" opacity=".45"/><path d="M89 246H552L623 313H19Z" fill="#d0bca4" stroke="#b29b80" stroke-width="3"/><path d="M19 313H623V329H19Z" fill="#a58b70"/><path d="M74 329V351M568 329V351" stroke="#6f6d6a" stroke-width="10"/>' +
      '<g transform="translate(106 263)"><path d="M0 0H98V36H0Z" fill="#fffaf1" stroke="#9daab6"/><path d="M9 9H65M9 16H82" stroke="#b1c0ce" stroke-width="2"/><text x="70" y="28" fill="' + (opt.phase === 'conflict' ? '#b53c4a' : '#42617c') + '" font-family="sans-serif" font-size="13">' + (opt.phase === 'conflict' ? '退稿' : '原稿') + '</text></g>' +
      '<g transform="translate(285 ' + driveY + ')"><rect width="36" height="15" rx="4" fill="#c9d1da" stroke="#6b7b8e" stroke-width="2"/><path d="M7 4H26" stroke="#eef2f7" stroke-width="3"/></g><rect x="' + connectorX + '" y="' + (driveY + 3) + '" width="13" height="9" rx="1" fill="#aebbc8" stroke="#6b7b8e" stroke-width="2"/><path d="M' + (connectorX + 4) + ' ' + (driveY + 5) + 'v4M' + (connectorX + 8) + ' ' + (driveY + 5) + 'v4" stroke="#526779"/>' +
      '<g font-family="sans-serif" font-size="14" fill="#2a465f" text-anchor="middle"><text x="175" y="350">林晚 · 米白西装</text><text x="340" y="350">顾沉 · 深蓝西装</text><text x="500" y="350">周曼 · 酒红西装</text></g>';
    if (opt.phase === 'recognition') picture += '<g font-family="sans-serif"><rect x="40" y="12" width="208" height="60" rx="9" fill="#fff9e9" stroke="#d1a767"/><text x="144" y="27" text-anchor="middle" fill="#7a674f" font-size="10">片尾疑问字幕 · 无配音</text><text x="144" y="47" text-anchor="middle" fill="#5b4b37" font-size="15">十年前救我的人，</text><text x="144" y="65" text-anchor="middle" fill="#5b4b37" font-size="15">是你？</text></g>';
    if (opt.ambient) picture += '<circle cx="590" cy="36" r="5" fill="#a7e4c9">' + (dynamic ? '<animate attributeName="opacity" values=".3;1;.3" dur="2.5s" repeatCount="indefinite"/>' : '') + '</circle>';
    if (opt.markers.includes('clothes')) picture += '<rect x="129" y="158" width="92" height="84" rx="8" fill="none" stroke="#d74539" stroke-width="4" stroke-dasharray="7 4"/>';
    if (opt.markers.includes('usb')) picture += '<rect x="314" y="184" width="40" height="31" rx="5" fill="none" stroke="#d74539" stroke-width="4" stroke-dasharray="7 4"/>';
    if (opt.markers.includes('floating')) picture += '<path d="M275 180H352V219H275ZM307 221V246M301 238L307 246L313 238" fill="none" stroke="#d74539" stroke-width="3" stroke-dasharray="6 4"/>';
    if (opt.motion === 'push') picture = '<g transform="translate(360 140)"><g>' + (dynamic ? '<animateTransform attributeName="transform" type="scale" values="1;1.16;1" dur="7s" repeatCount="indefinite"/>' : '') + '<g transform="translate(-360 -140)">' + picture + '</g></g></g>';
    if (opt.motion === 'pan') picture = '<g>' + (dynamic ? '<animateTransform attributeName="transform" type="translate" values="0 0;-35 0;0 0" dur="7s" repeatCount="indefinite"/>' : '') + picture + '</g>';
    return '<svg class="agc-diagram" xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '" role="img" aria-labelledby="' + id + '-title" preserveAspectRatio="xMidYMid slice"><title id="' + id + '-title">' + escape(opt.label) + '</title>' + picture + '</svg>';
  }

  function assetReferenceSheet() {
    return '<svg class="agc-diagram" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="独立资产参考：林晚24岁米白西装红绳手链、顾沉30岁深蓝西装、周曼28岁酒红西装、银色U盘与公司会议室"><rect width="640" height="360" rx="10" fill="#f1f6fb"/><path d="M210 12V205M425 12V205M15 208H625" stroke="#cadce9"/><g transform="translate(1 -35) scale(.75)">' + person(139, 'lin', 'assets', false) + person(425, 'gu', 'assets', false) + person(707, 'zhou', 'assets', false) + '</g><g font-family="sans-serif" text-anchor="middle" fill="#234f70" font-size="14"><text x="105" y="185">林晚 · 24 岁设计师</text><text x="105" y="202">米白西装 · 红绳手链</text><text x="319" y="185">顾沉 · 30 岁总裁</text><text x="319" y="202">深蓝西装</text><text x="530" y="185">周曼 · 28 岁竞争者</text><text x="530" y="202">酒红西装</text></g><path d="M47 270C47 235 152 235 152 270C152 306 47 306 47 270Z" fill="none" stroke="#cf3948" stroke-width="7"/><path d="M150 269l18 17M150 269l16-16" stroke="#cf3948" stroke-width="4"/><rect x="267" y="254" width="76" height="31" rx="6" fill="#c9d1da" stroke="#6b7b8e" stroke-width="3"/><rect x="343" y="260" width="25" height="20" rx="2" fill="#aebbc8" stroke="#6b7b8e" stroke-width="3"/><path d="M352 265V275M361 265V275" stroke="#526779" stroke-width="2"/><rect x="453" y="232" width="146" height="76" rx="5" fill="#e2ecf4" stroke="#b0c4d5"/><rect x="480" y="242" width="94" height="33" rx="3" fill="#23456b"/><path d="M473 283H580L592 298H462Z" fill="#cbb69c"/><g font-family="sans-serif" text-anchor="middle" fill="#234f70" font-size="14"><text x="105" y="335">红绳：S1 先入画，S3 再呼应</text><text x="319" y="335">银色 U 盘：材料载体</text><text x="530" y="335">唯一主场景：公司会议室</text></g></svg>';
  }

  function audioFeedback(message) {
    state.audioMessage = message;
    const node = audioRoot && audioRoot.querySelector('[data-agc-audio-feedback]');
    if (node) node.textContent = message;
    const control = audioRoot && audioRoot.querySelector('[data-agc-action="audio"]');
    if (control) {
      control.textContent = state.audioPlaying ? '停止试听' : '试听教学音轨（6 秒）';
      control.setAttribute('aria-pressed', String(state.audioPlaying));
      control.classList.toggle('agc-active', state.audioPlaying);
    }
  }

  function stopAudio(message) {
    if (!audioContext && !state.audioPlaying && !audioSources.length && audioTimer === null) {
      if (typeof message === 'string') audioFeedback(message);
      return;
    }
    audioVersion++;
    if (audioTimer !== null) window.clearTimeout(audioTimer);
    audioTimer = null;
    audioSources.forEach(source => { try { source.stop(); } catch (_) {} });
    audioSources = [];
    const current = audioContext;
    audioContext = null;
    state.audioPlaying = false;
    if (current && current.state !== 'closed') {
      try { const closing = current.close(); if (closing && typeof closing.catch === 'function') closing.catch(() => {}); } catch (_) {}
    }
    audioFeedback(typeof message === 'string' ? message : '试听已停止。');
  }

  async function playAudio(root) {
    audioRoot = root;
    if (state.audioPlaying) { stopAudio(); return; }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) { audioFeedback('当前浏览器不支持本地合成试听，可展开文字音轨查看声音安排。'); return; }
    stopAudio('');
    const version = audioVersion;
    try {
      const context = new Audio();
      audioContext = context;
      if (context.state === 'suspended') await context.resume();
      if (version !== audioVersion) return;
      const start = context.currentTime + 0.04;
      const master = context.createGain();
      master.gain.setValueAtTime(0, start);
      master.gain.linearRampToValueAtTime(0.6, start + 0.12);
      master.gain.setValueAtTime(0.6, start + 5.6);
      master.gain.linearRampToValueAtTime(0, start + 6);
      master.connect(context.destination);
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 6), context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * 0.28;
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      const lowPass = context.createBiquadFilter();
      lowPass.type = 'lowpass';
      lowPass.frequency.value = 420;
      const roomGain = context.createGain();
      roomGain.gain.value = 0.018;
      noise.connect(lowPass);
      lowPass.connect(roomGain);
      roomGain.connect(master);
      noise.start(start);
      noise.stop(start + 6);
      audioSources.push(noise);
      function tone(frequency, offset, duration, gainValue) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start + offset);
        gain.gain.linearRampToValueAtTime(gainValue, start + offset + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + duration);
        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start(start + offset);
        oscillator.stop(start + offset + duration);
        audioSources.push(oscillator);
      }
      tone(523.25, 2, 0.22, 0.02);
      tone(349.23, 4, 1.45, 0.014);
      tone(440, 4.28, 1.25, 0.012);
      state.audioPlaying = true;
      audioFeedback('正在试听：本地合成室内底噪、提示音与简短配乐，最多 6 秒，非视频原声。');
      audioTimer = window.setTimeout(() => { if (version === audioVersion) stopAudio('试听结束。室内底噪建立环境，提示音标出记录出现，配乐强调反转。'); }, 6150);
    } catch (_) {
      if (version === audioVersion) stopAudio('当前无法播放本地合成音轨，可通过文字音轨查看声音安排。');
    }
  }


  function outline() {
    const options = {
      vindication: {
        title: '侧重点 A：女主主动翻盘',
        beats: ['S1 · 8 秒：周曼指控林晚抄袭并退稿，林晚的红绳手链已入画。', 'S2 · 10 秒：林晚主动提交公司系统原稿版本记录，屏幕显示她提交更早；顾沉核对同一方案原稿、作者与版本后，要求周曼道歉。', 'S3 · 12 秒：林晚要求方案署名，顾沉确认她主导项目；随后看到红绳，片尾出现疑问字幕“十年前救我的人，是你？”'],
        reason: '冲突 → 主动反击 → 证据反转 → 地位兑现 → 感情钩子。先凭记录澄清原创与争取署名，再留下情感悬念。'
      },
      foreshadow: {
        title: '侧重点 B：先埋伏笔，最后呼应',
        beats: ['S1 · 8 秒：退稿落桌，林晚攥紧方案时露出红绳；周曼的抄袭指控形成压力。', 'S2 · 10 秒：仍由林晚主动提交公司系统原稿版本记录，显示她提交更早；顾沉核对后要求道歉。', 'S3 · 12 秒：署名与项目主导权先兑现，再切到顾沉看向红绳的反应，用未配音的疑问字幕“十年前救我的人，是你？”收尾。'],
        reason: '证据事实与人物行动完全不变，只把红绳在开头与结尾的呼应拍得更明显；悬念不是原创归属的证明。'
      }
    };
    const current = options[state.outline];
    return '<p class="agc-intro">本例是成人职场爽剧《总裁，先给我的方案署名》。大纲把“受阻—主动反击—证据反转—权益兑现—悬念”讲顺；选择侧重点，比较同一事实怎样组织。</p>' +
      '<div class="agc-toolbar">' + button('侧重女主主动翻盘', 'outline', 'vindication', state.outline === 'vindication') + button('侧重红绳前后呼应', 'outline', 'foreshadow', state.outline === 'foreshadow') + '</div>' +
      '<div class="agc-result" aria-live="polite"><h4>' + current.title + '</h4><ol>' + current.beats.map(x => '<li>' + x + '</li>').join('') + '</ol><p>' + current.reason + '</p></div>' +
      knowledge('类型、题材与爽点分别是什么？', '<p><strong>作品类型：</strong>本例用 AI 真人短剧形式教学，也可以改成漫剧；广告、宣传、科普、MV 有各自的用途和内容结构。</p><p><strong>题材：</strong>都市职场、原创争议、人物地位变化；<strong>背景：</strong>唯一主场景是公司会议室；<strong>情感线：</strong>成年人物因红绳产生身世疑问，结尾不立刻恋爱。</p><p>三人均为成年虚构角色：林晚 24 岁、顾沉 30 岁、周曼 28 岁。爽点来自林晚主动拿出可核对的记录、提出署名要求，而不是总裁凭偏爱替她证明原创。红绳只是悬念线索，不足以单独证明十年前的身份。本例按虚构剧情核对同一方案的原稿、作者与版本，不把“提交更早”单独当作完整判断。</p>') +
      output('30 秒、8＋10＋12 秒的三段大纲。下一步把抽象情绪改成动作、对白与声音。');
  }

  function script() {
    const choices = [
      { label: '“委屈”怎样看见？', picture: 'S1：退回的方案落在会议桌上。林晚攥紧纸页，红绳手链入画；她停一拍，抬头看向周曼，没有立刻争吵。', sound: '周曼：“抄袭的方案，退回去。”随后留一点停顿与会议室底噪。', time: '属于 S1 的 8 秒，需要给指控与反应留出时间。', meaning: '把“她很委屈”变成可拍的手部动作与反应，也提前埋入红绳。' },
      { label: '“霸气反击”怎样拍？', picture: 'S2：林晚把银色 U 盘放上会议桌，主动打开公司系统原稿版本记录。屏幕显示她提交更早；顾沉看屏幕核对，而非直接站队。', sound: '林晚：“请核对公司记录。”顾沉：“记录属实，道歉。”记录出现可配一个轻提示音。', time: '属于 S2 的 10 秒，包含提交、看清记录和核对反应。', meaning: '反击需要具体行动与可核对依据。U 盘是材料载体，公司系统的版本记录才是这次反转的依据。' },
      { label: '情感钩子怎样留？', picture: 'S3：林晚先要求方案署名，顾沉确认她主导项目。她收回手时红绳再次入画，顾沉的视线停住，反应留一拍，片尾转为疑问字幕。', sound: '林晚：“我要署名。”顾沉：“项目你主导。”末 4 秒显示疑问字幕“十年前救我的人，是你？”，不配对白。', time: '属于 S3 的 12 秒，先交代权益兑现，再留身份疑问。', meaning: '用视线、停顿和未配音的疑问字幕启动情感线；不直接写成两人已经相爱，也不让红绳代替证据。' }
    ];
    const current = choices[state.action];
    return '<p class="agc-intro">脚本用文字让人想得到画面与声音。“委屈、霸气、心动”都是抽象词，点开一种，看看怎样写成角色能做、观众能看到的动作。</p>' +
      '<div class="agc-toolbar">' + choices.map((x, i) => button(x.label, 'action', i, state.action === i)).join('') + '</div>' +
      '<div class="agc-result" aria-live="polite"><h4>写成可制作的脚本</h4><p><strong>画面与动作：</strong>' + current.picture + '</p><p><strong>声音：</strong>' + current.sound + '</p><p><strong>时间：</strong>' + current.time + '</p><p>' + current.meaning + '</p></div>' +
      knowledge('脚本与分镜图有什么区别？', '<p><strong>脚本交代内容：</strong>人物做什么、说什么、观众听见什么，以及大致时间。必要时用“中景”“特写”等词帮助想象，不必堆砌术语。</p><p><strong>分镜图把镜头画出来：</strong>三个人站在哪里，谁看屏幕，红绳怎样入画，版本记录能否看清。先把故事和证据因果写明，再安排构图和镜头。</p><p>开头指控不等于事实，后面的公司系统记录才支持反转；结尾红绳引出疑问，不等于身世已经证实。</p>') +
      output('可制作的三段脚本。继续准备三位成年角色、红绳手链、银色 U 盘、方案稿与会议室参考。');
  }

  function assets() {
    const issues = [
      { id: 'clothes', label: '林晚西装颜色变了', reason: '林晚固定穿米白西装，右图变成绿色。仍是同一场会议，服装与人物识别特征应该接得上。' },
      { id: 'usb', label: 'U 盘接头断开了', reason: '银色 U 盘的接头与盘身之间出现空隙，结构不合理。道具再好看也要检查连接关系。' },
      { id: 'floating', label: 'U 盘悬在空中', reason: 'U 盘没有落在桌面，也没有被手托住，需放回桌面或补充合理支撑；不能靠画面美感忽略物理关系。' }
    ];
    const chosen = issues.filter(x => state.errors.includes(x.id));
    return '<p class="agc-intro">资产图先固定人物、道具和场景。这里把独立资产拼在一起做核对，不是故事分镜；比较两图，找出服装、道具结构和支撑关系的问题。</p>' +
      '<div class="agc-grid"><figure class="agc-card">' + scene({ phase: 'assets', label: '资产组合核对 A：林晚米白西装、顾沉深蓝西装、周曼酒红西装，完整银色U盘落在桌面' }) + '<figcaption class="agc-caption">组合核对 A：固定外观与合理结构</figcaption></figure><figure class="agc-card">' + scene({ phase: 'assets', bad: true, markers: state.errors, label: '待核对组合 B：林晚衣服变色、U盘接头断开、U盘悬浮' }) + '<figcaption class="agc-caption">组合核对 B：哪里需要修正？</figcaption></figure></div>' +
      '<div class="agc-toolbar">' + issues.map(x => button(x.label, 'error', x.id, state.errors.includes(x.id))).join('') + '</div>' +
      '<div class="agc-feedback" aria-live="polite">' + (chosen.length ? '<ul>' + chosen.map(x => '<li><strong>' + x.label + '：</strong>' + x.reason + '</li>').join('') + '</ul>' : '<p>点选问题，对照图中的位置看依据。</p>') + '</div>' +
      knowledge('人物、道具、场景分别怎样保存？', assetReferenceSheet() + '<p>人物、红绳、U 盘与会议室分别保存参考，供多个镜头调用。林晚的红绳在 S1 已出现，S3 才能形成呼应；不能结尾突然多出这个关键道具。</p><p><strong>准确：</strong>年龄、服装、道具外观是否符合设定。<strong>一致：</strong>同一个人的发型、服装、手链位置是否相互对应。<strong>物理关系：</strong>手是否接触道具，道具是否落在桌面，U 盘接头是否连着盘身。</p><p><strong>审美：</strong>米白、深蓝、酒红帮助区分三人，主体和关键道具要清楚。资产图只是准备好的参考，不等于故事画面或真实成片已经完成。</p>') +
      output('三位角色、红绳、银色 U 盘、方案稿和公司会议室的可用参考；再将它们放进具体故事镜头。');
  }

  function frames() {
    const views = {
      wide: { title: '全景：交代会议室与三人关系', detail: '先看清谁坐在哪里、谁在指控、谁在核对；同一场戏前后位置要能接得上。屏幕文字在远处可能读不清。' },
      mid: { title: '中景：看人物对峙与主动行动', detail: '保留三人的上半身与会议桌，能看见林晚的手、红绳和提交材料的动作，以及顾沉的核对反应。' },
      detail: { title: '证据特写：让观众看清反转依据', detail: '把公司系统原稿版本记录放大，明确“林晚提交更早”。这条信息承担剧情反转，不能只一闪而过，也不是随便补气氛的装饰镜头。' }
    };
    const current = views[state.view];
    return '<p class="agc-intro">同样的人物、道具与会议室，取景不同，观众接收到的信息也不同。切换全景、中景和证据特写，看看这一镜到底要交代关系、动作还是依据。</p>' +
      '<div class="agc-tabs agc-toolbar">' + button('全景：会议关系', 'view', 'wide', state.view === 'wide') + button('中景：人物对峙', 'view', 'mid', state.view === 'mid') + button('特写：版本记录', 'view', 'detail', state.view === 'detail') + '</div>' +
      '<figure class="agc-card">' + scene({ phase: 'evidence', view: state.view, label: current.title }) + '<figcaption class="agc-caption">' + current.title + '</figcaption></figure>' +
      '<div class="agc-result" aria-live="polite"><p>' + current.detail + '</p></div>' +
      knowledge('构图、视线、光影与物理关系', '<p><strong>构图：</strong>主体和证据放在容易看清的位置，别让字幕遮住记录或红绳。<strong>视线：</strong>顾沉核对时看屏幕，提问时再看向林晚；视线变化需要前后原因。</p><p><strong>光影：</strong>同一会议室的主要光向要有依据，脸与桌面不要忽明忽暗。<strong>物理关系：</strong>手、U 盘、方案稿与会议桌接触合理，三个人的位置保持连贯。</p><p>资产图说明“林晚长什么样、U 盘什么样”；分镜图进一步说明“此刻谁在做什么，观众先看什么”。证据特写与红绳特写用途不同，不应互相代替。</p>') +
      output('与冲突、证据反转和结尾悬念对应的分镜图；再安排动作、运镜和声音。');
  }

  function video() {
    const descriptions = {
      fixed: '相机固定：先看清林晚提交材料、顾沉核对记录，适合把关键行动与证据讲明白。',
      push: '缓慢推进：从人物关系收紧到屏幕或反应，强调“记录被看见”的时刻；不表示人物走向相机。',
      pan: '水平摇镜：在同一位置转动相机视线，依次关注林晚、记录或顾沉；它不同于把相机横向搬动。'
    };
    return '<p class="agc-intro">图生视频要分清人物动作、相机运动和环境变化。同一会议室画面比较固定、推进和水平摇镜；以下是取景教学动画，不是生成视频。</p>' +
      '<div class="agc-toolbar">' + button('相机固定', 'motion', 'fixed', state.motion === 'fixed') + button('缓慢推进', 'motion', 'push', state.motion === 'push') + button('水平摇镜', 'motion', 'pan', state.motion === 'pan') + '</div>' +
      '<div class="agc-motion-stage">' + scene({ phase: 'evidence', ambient: state.ambient, motion: state.motion, label: '公司会议室运镜教学图示：' + descriptions[state.motion] }) + '</div>' +
      '<div class="agc-toolbar"><label class="agc-choice"><input type="checkbox" data-agc-change="ambient"' + (state.ambient ? ' checked' : '') + '>显示屏幕提示动效</label><label class="agc-choice"><input type="checkbox" data-agc-change="track"' + (state.track ? ' checked' : '') + '>显示文字音轨</label>' + button(state.audioPlaying ? '停止试听' : '试听教学音轨（6 秒）', 'audio', 'play', state.audioPlaying) + '</div><p class="agc-caption" data-agc-audio-feedback role="status" aria-live="polite">' + escape(state.audioMessage || '显式点击才播放：本地合成室内底噪、提示音与简短配乐，不是人物对白或生成视频原声。') + '</p>' +
      '<div class="agc-result" aria-live="polite"><p>' + descriptions[state.motion] + '</p>' + (state.track ? '<div class="agc-audio-track"><strong>文字音轨安排</strong><p>0—2 秒：会议室底噪建立环境 → 2 秒：原稿版本记录出现时加轻提示音 → 4—6 秒：反转后简短配乐进入。</p><p>这是压缩的 6 秒声音教学示意；完整 30 秒仍需按三段脚本配对白、停顿和字幕。</p></div>' : '') + '</div>' +
      knowledge('怎样把动作与视听要求说清楚？', '<p>例如：<strong>人物动作</strong>是林晚把 U 盘放到桌面并主动调出公司系统原稿版本记录；<strong>相机运动</strong>是先固定看清动作，再选择是否推进；<strong>环境变化</strong>可以是屏幕的轻微提示光；<strong>保持要求</strong>是三人的外貌、服装、红绳位置与会议室关系不变。</p><p>二维缩放与平移只示意取景。真实推进会改变相机位置与前后景关系；变焦只改变焦距。摇镜是在相机位置基本不变时转动视线，也不等于横向移动相机。</p><p>先控制一个动作，再增加运镜。提示音不能代替证据画面；悬念处可以留停顿，但不应让音乐盖住关键对白。</p><p>声音可以先行：先试读对白、计时、定音乐再调整镜头；MV 应先确定音乐与段落。</p>') +
      output('人物动作、运镜、屏幕变化与声音进入点明确的镜头要求；实际片段仍需生成、筛选和核对。');
  }

  function editing() {
    const shots = {
      S1: { title: '8 秒：指控与退稿', text: '周曼指控林晚抄袭。红绳先入画，此时不展示翻盘结局。', phase: 'conflict', view: 'wide' },
      S2: { title: '10 秒：提交记录，证据反转', text: '林晚主动提交公司系统记录，顾沉核对她提交更早，要求道歉。', phase: 'evidence', view: 'detail' },
      S3: { title: '12 秒：署名兑现，红绳留钩子', text: '先确认林晚署名与项目主导，再用顾沉看红绳的反应与片尾疑问字幕留下悬念。', phase: 'recognition', view: 'wide' }
    };
    const ordered = state.order.join(',') === 'S1,S2,S3';
    return '<p class="agc-intro">粗剪先把“受阻—证据反击—权益兑现与悬念”接顺，细剪再调整停顿、声音与字幕。重排三段，让 8＋10＋12 秒的因果关系清楚。</p>' +
      '<div class="agc-timeline">' + state.order.map((id, i) => '<article class="agc-shot-card"><span>' + (i + 1) + ' / ' + id + '</span>' + scene({ phase: shots[id].phase, view: shots[id].view, label: shots[id].title + '的独立课堂图示' }) + '<h4>' + shots[id].title + '</h4><p>' + shots[id].text + '</p><div class="agc-toolbar">' + button('前移', 'move', id + ':-1', undefined, i === 0) + button('后移', 'move', id + ':1', undefined, i === state.order.length - 1) + '</div></article>').join('') + '</div>' +
      '<div class="agc-feedback" aria-live="polite"><strong>' + (ordered ? '顺叙的证据与权益链已经清楚。' : '再看看指控、证据与结果的顺序。') + '</strong><p>' + (ordered ? '先提出原创争议，再由林晚提交可核对记录，最后兑现署名和项目主导权；红绳疑问放在结尾，不代替证据反转。' : '若先展示署名确认，观众可能还不知道争议与翻盘依据。倒叙也能使用，但需要另作设计；本次先练清楚的顺叙。') + '</p></div>' +
      knowledge('粗剪、细剪与 B-roll 怎么用？', '<p><strong>粗剪：</strong>按 S1 8 秒、S2 10 秒、S3 12 秒接顺。<strong>细剪：</strong>给版本记录留阅读时间，在顾沉看向红绳时留停顿，删去重复指控，保证“署名”对白听得清。</p><p><strong>B-roll 是支持主线的补充画面。</strong>可用会议室时钟、退回稿件边角或人物翻页补充环境与动作。但“林晚提交更早”的记录是反转依据，“红绳”是结尾伏笔，它们在本例承担关键信息，不能当无关气氛一闪而过。特写本身不等于 B-roll。</p><p>复杂转场不能修复不成立的证据链。剪辑要让观众知道谁行动、根据什么改变判断、最终兑现了什么。</p>') +
      knowledge('想多懂一点：J／L、匹配与交叉剪辑', '<p><strong>J-cut：</strong>先听到林晚“请核对公司记录”，再切到屏幕。<strong>L-cut：</strong>屏幕画面切走后，顾沉“记录属实，道歉”的话继续覆盖人物反应。</p><p><strong>匹配剪辑：</strong>用相近动作或构图连接镜头。<strong>交叉剪辑：</strong>交替呈现两条行动线；本例只有一间会议室，不必为了炫技凭空增加异地情节。</p><p>红绳可做前后呼应：S1 先入画，S3 再特写与反应，但仍只引出疑问，不直接证明身世。</p>') +
      '<div class="agc-output"><strong>这一环节交出：</strong>30 秒清楚表达冲突、反击、证据、署名与悬念的剪辑版本，并检查字幕、声音和来源。图示互动不代表真实成片已经制作完成。</div>';
  }

  function render(step, context) {
    const index = Math.max(0, Math.min(5, Number(step) || 0));
    contexts[index] = context || {};
    const body = [outline, script, assets, frames, video, editing][index]();
    return '<section class="agc-lab" data-agc-root data-agc-step="' + index + '" aria-label="总裁先给我的方案署名课堂图示"><p class="agc-note">课堂爽剧：《总裁，先给我的方案署名》 · 30 秒开篇图示</p>' + body + '</section>';
  }

  function redraw(root, focusAction, focusValue) {
    const step = Number(root.dataset.agcStep);
    const focusedChange = document.activeElement && document.activeElement.dataset.agcChange;
    const holder = document.createElement('div');
    holder.innerHTML = render(step, contexts[step]);
    const replacement = holder.firstElementChild;
    root.replaceWith(replacement);
    if (step === 4) audioRoot = replacement;
    if (focusAction) {
      const target = Array.from(replacement.querySelectorAll('[data-agc-action]')).find(el => el.dataset.agcAction === focusAction && el.dataset.agcValue === focusValue);
      if (target && !target.disabled) target.focus({ preventScroll: true });
    } else if (focusedChange) {
      const target = replacement.querySelector('[data-agc-change="' + focusedChange + '"]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  function init(mount) {
    if (!mount || bound.has(mount)) return;
    bound.add(mount);
    mount.addEventListener('click', event => {
      const target = event.target.closest('[data-agc-action]');
      if (!target || target.disabled) return;
      const root = target.closest('[data-agc-root]');
      if (!root || !mount.contains(root)) return;
      const action = target.dataset.agcAction;
      const value = target.dataset.agcValue;
      if (action === 'audio') { playAudio(root); return; }
      if (action === 'outline' && ['vindication', 'foreshadow'].includes(value)) state.outline = value;
      else if (action === 'action' && ['0', '1', '2'].includes(value)) state.action = Number(value);
      else if (action === 'error' && ['clothes', 'usb', 'floating'].includes(value)) state.errors = state.errors.includes(value) ? state.errors.filter(x => x !== value) : state.errors.concat(value);
      else if (action === 'view' && ['wide', 'mid', 'detail'].includes(value)) state.view = value;
      else if (action === 'motion' && ['fixed', 'push', 'pan'].includes(value)) state.motion = value;
      else if (action === 'move') {
        const parts = value.split(':');
        const from = state.order.indexOf(parts[0]);
        const to = from + Number(parts[1]);
        if (from < 0 || to < 0 || to >= state.order.length) return;
        [state.order[from], state.order[to]] = [state.order[to], state.order[from]];
      } else return;
      redraw(root, action, value);
    });
    mount.addEventListener('change', event => {
      const target = event.target;
      const key = target.dataset.agcChange;
      if (!['ambient', 'track'].includes(key)) return;
      const root = target.closest('[data-agc-root]');
      if (!root || !mount.contains(root)) return;
      state[key] = !!target.checked;
      redraw(root);
    });
  }

  window.AIGC_CLASSROOM = { render: render, init: init, stopAudio: stopAudio };
}());
