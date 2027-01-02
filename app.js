/* Winter Echoes — original educational visual novel.
   Accounts and progress are stored locally in the player's browser. */
(() => {
  'use strict';
  const ACCOUNT_KEY = 'winterEchoes.accounts.v1';
  const SESSION_KEY = 'winterEchoes.session.v1';
  const MUSIC_KEY = 'winterEchoes.musicEnabled.v1';
  const $ = (id) => document.getElementById(id);
  const LANGUAGE_KEY = 'winterEchoes.language.v1';
  let currentLanguage = ['zh','en','ja'].includes(localStorage.getItem(LANGUAGE_KEY)) ? localStorage.getItem(LANGUAGE_KEY) : 'zh';
  const localePack = () => currentLanguage === 'zh' ? null : (window.WE_CONTENT?.[currentLanguage] || null);
  const uiPack = () => window.WE_UI?.[currentLanguage] || {};
  function t(value){
    if(currentLanguage==='zh' || value==null) return value == null ? '' : String(value);
    const key=String(value); return uiPack()[key] || key;
  }
  function languageTag(){ return currentLanguage==='en'?'en-US':currentLanguage==='ja'?'ja-JP':'zh-CN'; }
  function languageName(){ return currentLanguage==='en'?'English':currentLanguage==='ja'?'日本語':'中文'; }
  function localCharacterName(id){
    const data=localePack()?.names;
    if(data && data[id]) return data[id];
    return ({jiacan:'小灿',dongming:'西鸟',hanbai:'小柏',jiaqi:'小祺',hanyu:'涵予',tongtong:'潼潼'})[id] || '旁白';
  }
  function localSpeaker(line){
    if(currentLanguage==='zh') return line?.speaker || '旁白';
    const role=line?.char || ({'旁白':'narrator','你':'you','小灿':'jiacan','西鸟':'dongming','小柏':'hanbai','小祺':'jiaqi','涵予':'hanyu','潼潼':'tongtong'})[line?.speaker];
    return localePack()?.names?.[role] || line?.speaker || localePack()?.names?.narrator || 'Narrator';
  }
  function setLocalizedText(selector, zhText){ const el=document.querySelector(selector); if(el) el.textContent=t(zhText); }
  function applyStaticLocale(){
    document.querySelectorAll('.interaction-kicker').forEach(el=>{if(!el.dataset.sourceText)el.dataset.sourceText=el.textContent.trim();el.textContent=t(el.dataset.sourceText);});
    document.querySelectorAll('.atlas-total span').forEach(el=>{if(!el.dataset.sourceText)el.dataset.sourceText=el.textContent.trim();el.textContent=t(el.dataset.sourceText);});
    document.documentElement.lang=currentLanguage==='en'?'en':currentLanguage==='ja'?'ja':'zh-CN';
    document.documentElement.dataset.language=currentLanguage;
    document.title=currentLanguage==='en'?'Winter Echoes':currentLanguage==='ja'?'雪が降る前のこだま':'雪落前的回声';
    const visualTitle=currentLanguage==='en'?'Winter<br><em>Echoes</em>':currentLanguage==='ja'?'雪が降る前の<br><em>こだま</em>':'雪落前的<br><em>回声</em>';
    document.querySelectorAll('.start-title,.auth-copy h1,.hero-content h1').forEach(el=>el.innerHTML=visualTitle);
    setLocalizedText('.welcome-row .eyebrow','12月18日 · 校园展演');
    setLocalizedText('.hero-kicker','主线故事 · 第一季');
    setLocalizedText('.hero-stamp b','档案');
    setLocalizedText('.hero-bottom span:nth-child(1)','序章 — 第05章');
    setLocalizedText('.hero-bottom span:nth-child(2)','5项知识挑战');
    setLocalizedText('.hero-bottom span:nth-child(3)','分支故事');
    setLocalizedText('#view-atlas .eyebrow','知识图鉴');
    setLocalizedText('#view-characters .eyebrow','人物档案');
    setLocalizedText('#view-records .eyebrow','玩家日志');
    setLocalizedText('.side-story-section .eyebrow','角色路线 · 支线故事');
    ['language-select','language-select-start'].forEach(id=>{const el=$(id);if(el)el.value=currentLanguage;});
    setLocalizedText('#start-subtitle','在初雪降临之前，与你一同寻找遗失的记忆。');
    setLocalizedText('.start-button-label','启动游戏');
    setLocalizedText('#start-hint','点击屏幕开始 · 按下启动按钮');
    const startScreen=$('start-screen');if(startScreen)startScreen.setAttribute('aria-label',t('游戏启动界面'));
    setLocalizedText('.start-kicker','冬日故事 · 2026');
    setLocalizedText('.auth-copy .eyebrow','知识与协作的故事');
    setLocalizedText('.auth-art-caption span:nth-child(1)','第01章');
    setLocalizedText('.auth-art-caption span:nth-child(2)','冬日档案');
    setLocalizedText('.auth-art-caption span:nth-child(3)','12.18 — 12.24');
    setLocalizedText('.auth-divider span','本地存档');
    setLocalizedText('.nav-label','主菜单');
    setLocalizedText('.topbar .brand-button small','雪落前的回声');
    setLocalizedText('.brand-lockup small','冬日档案 · 原创故事游戏');
    setLocalizedText('.start-brand small','原创视觉小说');
    setLocalizedText('.start-footer span:nth-child(1)','冬日档案');
    setLocalizedText('.start-footer span:nth-child(2)','知识 · 记忆 · 联结');
    setLocalizedText('.start-footer span:nth-child(3)','© 2026 雪落前的回声');
    setLocalizedText('.dialogue-mark','冬日档案');
    setLocalizedText('.side-story-visual-caption b','冬日档案');
    setLocalizedText('.ending-overline','雪落前的回声');
    ['language-select','language-select-start'].forEach(id=>{const el=$(id);if(el)el.setAttribute('aria-label',t('语言'));});
    setLocalizedText('#user-label','玩家');setLocalizedText('#profile-name','玩家');
    setLocalizedText('.mobile-brand span:last-child','雪落前的回声');
    setLocalizedText('#auth-lead','十二月，校园里最后一场冬季展演即将开始。五位同伴与男主潼潼、一份遗失的档案，以及等待被重新点亮的知识。');
    setLocalizedText('#auth-bottom-note','原创视觉小说 × 跨学科知识挑战');
    setLocalizedText('label[for="player-name"]','玩家昵称');
    setLocalizedText('label[for="player-pass"]','游戏口令');
    if($('player-name'))$('player-name').placeholder=t('输入游戏昵称');
    if($('player-pass'))$('player-pass').placeholder=t('至少 6 位字符');
    setLocalizedText('.form-hint','档案仅保存在当前浏览器中。请勿使用现实账户密码。');
    setLocalizedText('.privacy-note','这是无需服务器账号系统的本地试玩版。更换浏览器或设备不会自动同步存档。');
    setLocalizedText('.auth-footer','雪落前的回声 · 版本 1.13 © 2027');
    setLocalizedText('.auth-copy .auth-lead','十二月，校园里最后一场冬季展演即将开始。五位同伴与男主潼潼、一份遗失的档案，以及等待被重新点亮的知识。');
    const save=document.querySelector('.save-indicator'); if(save)save.innerHTML='<i></i> '+escapeHtml(t('本地存档'));
    const sound=$('sound-button'); if(sound){sound.title=t('动态雪景效果开关');sound.setAttribute('aria-label',t('动态雪景效果开关'));}
    const rank=$('profile-rank'); if(rank)rank.textContent=t('冬日见习记录员');
    setLocalizedText('.profile-stats > div:nth-child(1) span','知识点');setLocalizedText('.profile-stats > div:nth-child(2) span','正确率');
    setLocalizedText('.progress-label > span','故事进度');
    document.querySelectorAll('.nav-name').forEach((el,i)=>{const keys=['总览','故事章节','知识图鉴','人物档案','学习记录'];el.textContent=t(keys[i]);});
    document.querySelectorAll('.nav-item small').forEach((el,i)=>{const keys=['HOME','STORY','ATLAS','CAST','RECORDS'];el.textContent=t(keys[i]);});
    setLocalizedText('#sidebar-quote','“重要的不是把答案背下来，而是找到它们彼此连接的方式。”');
    const logout=$('logout-button');if(logout)logout.innerHTML='↪ '+t('退出当前档案');
    setLocalizedText('#player-file-label','玩家档案');
    setLocalizedText('#home-intro','冬日的篇章还在继续。准备好和大家一起整理那份遗失的档案了吗？');
    setLocalizedText('#weather-text','校园 · 初雪将至');
    setLocalizedText('#hero-description','六位伙伴，一场展演，一份等待被拼合的知识档案。在故事的分岔处作出选择，用所学点亮冬日。');
    setLocalizedText('.welcome-row h2','欢迎回来，');
    const h2=document.querySelector('.welcome-row h2'); if(h2){const span=$('welcome-name');if(span){h2.textContent=t('欢迎回来，');h2.appendChild(document.createTextNode(''));h2.appendChild(span);h2.appendChild(document.createTextNode(currentLanguage==='zh'?'。':currentLanguage==='ja'?'。':'!'));}}
    const sectionHeadings=document.querySelectorAll('#view-home .section-heading h3'); if(sectionHeadings[0])sectionHeadings[0].textContent=t('本次旅程');if(sectionHeadings[1])sectionHeadings[1].textContent=t('知识领域');
    const homeTextButtons=document.querySelectorAll('#view-home .section-heading .text-button');if(homeTextButtons[0])homeTextButtons[0].textContent=t('查看全部记录')+' →';if(homeTextButtons[1])homeTextButtons[1].textContent=t('打开知识图鉴')+' →';
    const metricLabels=document.querySelectorAll('#view-home .metric-card > span');['已掌握知识点','答题正确率','团队默契'].forEach((k,i)=>{if(metricLabels[i])metricLabels[i].textContent=t(k);});
    const metricSubs=document.querySelectorAll('#view-home .metric-card > small');['通过答题获得','基于已完成挑战','来自故事中的协作选择'].forEach((k,i)=>{if(metricSubs[i])metricSubs[i].textContent=t(k);});
    const speechLabel=document.querySelectorAll('.speech-mode-label');speechLabel.forEach(el=>el.textContent=t('配音模式'));
    document.querySelectorAll('.dialogue-hint').forEach(el=>el.textContent=t('可在两种模式间随时切换'));
    document.querySelectorAll('[data-speech-mode="auto"]').forEach(el=>el.textContent=t('播放完配音后自动到下一篇'));
    document.querySelectorAll('[data-speech-mode="manual"]').forEach(el=>el.textContent=t('手动跳过到下一篇'));
    setLocalizedText('#choice-panel .interaction-kicker','你的决定');
    setLocalizedText('#story-footer span:nth-child(1)','自动保存已开启');setLocalizedText('#story-footer span:nth-child(2)','主线共 11 章 · 答题与选择会影响结局');
    setLocalizedText('#restart-story','重新开始本章 ↺');
    setLocalizedText('.side-story-section h3','角色支线');
    setLocalizedText('.side-story-section .muted','在主线推进过程中逐步解锁。每段支线都有独立事件、选择与知识札记。');
    setLocalizedText('#ending-home','返回总览');setLocalizedText('#ending-replay','重新体验故事');
    setLocalizedText('#view-atlas h2','知识图鉴');setLocalizedText('#view-atlas .page-heading .muted','把故事里遇见的知识点整理成可以反复查阅的地图。');
    const filterNames=['全部领域','数学','物理','化学','生物','英语','语文','历史','地理','政治'];document.querySelectorAll('#atlas-filters [data-filter]').forEach((el,i)=>el.textContent=t(filterNames[i]));
    setLocalizedText('#source-note-title','与原知识库相连');setLocalizedText('#source-note-copy','图鉴中的“查看原笔记”会打开你的 Tong\'s Knowledge Base 对应知识页。题目与讲解为本游戏原创整理。');setLocalizedText('.source-note a','打开知识库首页');
    setLocalizedText('#view-characters h2','人物档案');setLocalizedText('#view-characters .page-heading .muted','五位同伴与男主潼潼，各自带来一种看待问题的方式。');setLocalizedText('#character-footnote','以上人物均为本游戏原创虚构角色。故事中的关系以同学情谊、团队协作与共同成长为主。');
    setLocalizedText('#view-records h2','学习记录');setLocalizedText('#view-records .page-heading .muted','每一次作答，都会成为下一次理解的起点。');setLocalizedText('#export-records','导出学习记录 ↓');
    const recordLabels=document.querySelectorAll('.records-overview article span');['已完成挑战','答对题目','累计知识点','团队默契'].forEach((k,i)=>{if(recordLabels[i])recordLabels[i].textContent=t(k);});
    setLocalizedText('#view-records .record-box:first-child h3','错题回看');setLocalizedText('#view-records .record-box:nth-child(2) h3','团队默契');
    setLocalizedText('.danger-zone strong','重置本地进度');setLocalizedText('.danger-zone p','只清除当前玩家的故事和答题记录，不会删除账号档案。');setLocalizedText('#reset-progress','重置进度');
    setLocalizedText('#practice-title','快速练习');setLocalizedText('#practice-another','再来一题');setLocalizedText('#practice-done','完成');setLocalizedText('#practice-close','×');
    setLocalizedText('#feedback-link','在知识库中查看本节内容 ↗');setLocalizedText('#practice-feedback-link','打开知识原笔记 ↗');
    setLocalizedText('.side-story-knowledge > span','知识札记');
    setLocalizedText('.side-story-count','已完成');
    setLocalizedText('.source-note a','打开知识库首页');
    setLocalizedText('.records-columns .record-box:nth-child(2) .box-heading > span','团队协作');
    const sideClose=$('side-story-close');if(sideClose)sideClose.setAttribute('aria-label',t('关闭'));
    document.querySelectorAll('[aria-label="剧情配音模式"],[aria-label="选择配音推进方式"],[aria-label="支线剧情配音模式"]').forEach(el=>el.setAttribute('aria-label',t('配音模式')));
  }
  // Register early so image caching can start warming before the player enters a story.
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .catch(() => { /* the game still works without offline caching */ });
  }

  const sceneBackgroundFiles = {
    intro: 'activity-room.webp',
    archive: 'archive-room.webp',
    chemistry: 'chemistry-lab.webp',
    physics: 'physics-hall.webp',
    biology: 'greenhouse.webp',
    english: 'editorial-room.webp',
    winter: 'campus-winter.webp'
  };
  const sceneImageLayerIds = ['scene-background-image', 'scene-background-next'];
  let activeSceneLayerIndex = 0;
  let sceneRequestToken = 0;
  let portraitRequestToken = 0;
  const warmedImages = new Map();

  // Keep a decoded copy of an image in memory. Low-priority warmups are promoted
  // when the image becomes the current scene or character.
  function warmImage(source, priority = 'low') {
    const existing = warmedImages.get(source);
    if (existing) {
      if (priority === 'high' && existing.image) {
        try { existing.image.fetchPriority = 'high'; } catch (_) {}
      }
      return existing.promise;
    }
    const image = new Image();
    image.decoding = 'async';
    try { image.fetchPriority = priority; } catch (_) {}
    const record = { image, promise: null };
    let settled = false;
    const promise = new Promise((resolve, reject) => {
      const finish = async (ok) => {
        if (settled) return;
        settled = true;
        if (!ok) {
          reject(new Error('Image failed: ' + source));
          return;
        }
        try { if (typeof image.decode === 'function') await image.decode(); } catch (_) {}
        resolve(true);
      };
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.src = source;
      if (image.complete) {
        if (image.naturalWidth > 0) finish(true);
        else finish(false);
      }
    });
    record.promise = promise;
    warmedImages.set(source, record);
    promise.then(() => {
      // Do not retain decoded Image objects forever on memory-constrained tablets.
      if (warmedImages.get(source) === record) record.image = null;
    }, () => {
      if (warmedImages.get(source) === record) warmedImages.delete(source);
    });
    return promise;
  }

  function sceneImageSource(sceneName) {
    const file = sceneBackgroundFiles[sceneName] || sceneBackgroundFiles.winter;
    return './assets/scenes/' + file;
  }

  // Two image layers prevent a blank frame during a transition. A stale request
  // can never overwrite a newer chapter's background.
  function loadSceneBackground(sceneName) {
    const stage = $('novel-stage');
    if (!stage) return;
    const source = sceneImageSource(sceneName);
    stage.dataset.sceneSource = source;

    const current = $(sceneImageLayerIds[activeSceneLayerIndex]);
    if (current?.dataset.loadedSource === source && current.classList.contains('is-active')) return;

    const targetIndex = 1 - activeSceneLayerIndex;
    const target = $(sceneImageLayerIds[targetIndex]);
    if (!target) return;
    const token = ++sceneRequestToken;

    const activate = () => {
      if (token !== sceneRequestToken || stage.dataset.sceneSource !== source) return;
      target.dataset.loadedSource = source;
      target.classList.add('is-active');
      current?.classList.remove('is-active');
      activeSceneLayerIndex = targetIndex;
    };

    if (target.dataset.loadedSource === source && target.complete && target.naturalWidth > 0) {
      activate();
      return;
    }

    target.onload = activate;
    target.onerror = () => {
      if (token !== sceneRequestToken) return;
      target.dataset.loadedSource = '';
      target.classList.remove('is-active');
      target.removeAttribute('src');
    };
    target.decoding = 'async';
    try { target.fetchPriority = 'high'; } catch (_) {}
    if (target.getAttribute('src') !== source) target.src = source;
    if (target.complete && target.naturalWidth > 0) activate();
  }

  function setSceneCharacter(character) {
    const image = $('scene-character-image');
    if (!image || !character) return;
    image.alt = character.name + '人物立绘';
    if (image.dataset.character === character.id && image.complete && image.naturalWidth > 0) return;

    const token = ++portraitRequestToken;
    warmImage(character.image, 'high').then(() => {
      if (token !== portraitRequestToken) return;
      if (image.dataset.character === character.id && image.complete && image.naturalWidth > 0) return;
      image.src = character.image;
      image.dataset.character = character.id;
      image.classList.remove('portrait-enter');
      requestAnimationFrame(() => {
        if (token === portraitRequestToken) image.classList.add('portrait-enter');
      });
    }).catch(() => {
      if (token !== portraitRequestToken) return;
      image.src = character.image;
      image.dataset.character = character.id;
      image.classList.remove('portrait-enter');
      requestAnimationFrame(() => {
        if (token === portraitRequestToken) image.classList.add('portrait-enter');
      });
    });
  }

  function warmNextStoryAssets(scene, progress) {
    if (!scene || !progress) return;
    const nextScene = scenes[progress.sceneIndex + 1];
    const nextLine = scene.lines[progress.lineIndex + 1];
    let nextCharacterId = nextLine?.char && charById[nextLine.char] ? nextLine.char : '';
    if (!nextCharacterId && progress.lineIndex >= scene.lines.length - 2) {
      nextCharacterId = nextScene?.lines?.[0]?.char || nextScene?.character || '';
    }

    const sources = [];
    if (nextCharacterId && charById[nextCharacterId]) {
      sources.push(charById[nextCharacterId].image);
    }
    if (nextScene && progress.lineIndex >= scene.lines.length - 2 && nextScene.bg !== scene.bg) {
      sources.push(sceneImageSource(nextScene.bg || 'winter'));
    }
    if (!sources.length) return;

    const warm = () => sources.forEach(source => warmImage(source, 'low').catch(() => {}));
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(warm, { timeout: 1400 });
    } else {
      window.setTimeout(warm, 700);
    }
  }
  const musicPlayer = $('background-music');
  const musicTracks = ['./assets/audio/track-2.mp3', './assets/audio/track-1.mp3'];
  let musicEnabled = localStorage.getItem(MUSIC_KEY) !== 'false';
  let musicTrackIndex = 0;
  let musicStarted = false;
  function updateMusicButton(){
    const button = $('music-button');
    if(button){
      button.textContent = musicEnabled ? '♫' : '♪̸';
      button.setAttribute('aria-pressed', String(musicEnabled));
      button.setAttribute('aria-label', musicEnabled ? t('关闭背景音乐') : t('开启背景音乐'));
      button.title = musicEnabled ? t('背景音乐：开启（点击关闭）') : t('背景音乐：关闭（点击开启）');
      button.classList.toggle('music-muted', !musicEnabled);
    }
    const splashButton = $('splash-music-toggle');
    if(splashButton){
      splashButton.innerHTML = musicEnabled ? '♫ <span>'+t('音乐开启')+'</span>' : '♪̸ <span>'+t('音乐关闭')+'</span>';
      splashButton.setAttribute('aria-pressed', String(musicEnabled));
      splashButton.setAttribute('aria-label', musicEnabled ? t('关闭背景音乐') : t('开启背景音乐'));
      splashButton.title = musicEnabled ? t('背景音乐：开启（点击关闭）') : t('背景音乐：关闭（点击开启）');
      splashButton.classList.toggle('is-muted', !musicEnabled);
    }
  }
  async function startBackgroundMusic(){
    if(!musicEnabled || !musicPlayer)return;
    if(!musicPlayer.src) musicPlayer.src = musicTracks[musicTrackIndex];
    try{ await musicPlayer.play(); musicStarted = true; }
    catch(_){ musicStarted = false; /* iOS/Safari may require a user gesture */ }
  }
  function stopBackgroundMusic(){ if(!musicPlayer)return; musicPlayer.pause(); musicStarted = false; }
  if(musicPlayer){
    musicPlayer.volume = 0.42;
    musicPlayer.addEventListener('ended',()=>{
      if(!musicEnabled)return;
      musicTrackIndex = (musicTrackIndex + 1) % musicTracks.length;
      musicPlayer.src = musicTracks[musicTrackIndex];
      startBackgroundMusic();
    });
    musicPlayer.addEventListener('error',()=>toast('背景音乐加载失败，请检查音频文件是否完整。'));
  }
  updateMusicButton();
  const characters = [
    { id:'jiacan', name:'小灿', role:'MATHEMATICS · ARCHIVE', subject:'数学', image:'./assets/characters/zhang-jiacan.webp', palette:'ice', short:'安静、细致，擅长从看似无关的线索中找出结构。', quote:'先把条件写清楚，答案就会慢慢显形。', stat:'结构推理' },
    { id:'dongming', name:'西鸟', role:'CHEMISTRY · COORDINATION', subject:'化学', image:'./assets/characters/hu-dongming.webp', palette:'wine', short:'行动力很强，喜欢把复杂任务拆成清晰步骤。', quote:'别急着下结论，我们先看看变量改变了什么。', stat:'统筹执行' },
    { id:'hanbai', name:'小柏', role:'BIOLOGY · OBSERVATION', subject:'生物', image:'./assets/characters/zhang-hanbai.webp', palette:'forest', short:'观察敏锐、逻辑严谨，总能注意到容易被忽略的细节。', quote:'先理解系统，再判断其中一个部分的作用。', stat:'系统观察' },
    { id:'jiaqi', name:'小祺', role:'PHYSICS · EXPERIMENT', subject:'物理', image:'./assets/characters/liu-jiaqi.webp', palette:'amber', short:'好奇心旺盛，愿意亲手验证每一个猜想。', quote:'纸面上的规律，也要经得起实验台的检验。', stat:'实验验证' },
    { id:'hanyu', name:'涵予', role:'ENGLISH · EDITORIAL', subject:'英语', image:'./assets/characters/hu-hanyu.webp', palette:'lilac', short:'对语言和表达很敏感，擅长让复杂内容变得清楚。', quote:'把意思说准确，本身就是一种能力。', stat:'语言表达' },
    { id:'tongtong', name:'潼潼', role:'MALE LEAD · ARCHIVE COORDINATOR', subject:'综合', image:'./assets/characters/tongtong.webp', palette:'winter', short:'小组的临时协调员，善于倾听、记录并把不同线索连接起来。', quote:'先把每个人的思路放在一起，再决定下一步怎么走。', stat:'综合协调' }
  ];
  const charById = Object.fromEntries(characters.map(c => [c.id,c]));

  // Character-specific visual-novel voice direction. Browser/OS speech synthesis
  // supplies the actual timbre; distinct Chinese voices are assigned when installed,
  // and role-specific pitch/rate profiles preserve character identity as a fallback.
  const SPEECH_MODE_KEY = 'winterEchoes.speechMode.v1';
  const speechSynth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
  const speechModeProfiles = {
    narrator: { pitch:0.82, rate:0.90, volume:0.94 },
    jiacan:   { pitch:1.18, rate:0.93, volume:1.00 },
    dongming: { pitch:0.86, rate:0.98, volume:1.00 },
    hanbai:   { pitch:1.04, rate:0.91, volume:0.98 },
    jiaqi:    { pitch:1.24, rate:1.02, volume:1.00 },
    hanyu:    { pitch:1.11, rate:0.95, volume:0.98 },
    tongtong: { pitch:0.93, rate:0.96, volume:1.00 }
  };
  const speechRoleOrder = ['narrator','jiacan','dongming','hanbai','jiaqi','hanyu','tongtong'];
  const speechRoleGender = { narrator:'neutral', jiacan:'female', dongming:'male', hanbai:'female', jiaqi:'female', hanyu:'female', tongtong:'male' };
  const speakerRoleMap = {'旁白':'narrator','小灿':'jiacan','西鸟':'dongming','小柏':'hanbai','小祺':'jiaqi','涵予':'hanyu','潼潼':'tongtong','你':'tongtong'};
  let speechMode = localStorage.getItem(SPEECH_MODE_KEY)==='auto' ? 'auto' : 'manual';
  let speechRunId = 0, activeSpeechKey = null, activeSpeechOwner = null;
  let speechLineFinished = false, activeSpeechOnEnd = null, activeSpeechLabel = '';
  let speechVoices = [], speechVoiceAssignments = {};
  const femaleVoiceHints = ['female','女','xiaoxiao','xiaoyi','tingting','huihui','yating','yaoyao','lili','xiaohan','xiaorui','xiaomei','xiaojun'];
  const maleVoiceHints = ['male','男','yunxi','yunyang','yunfeng','kangkang','boyang','xiaoming','david','jiajun'];
  function refreshSpeechVoices(){
    if(!speechSynth)return;
    const available=speechSynth.getVoices?speechSynth.getVoices():[];
    const prefix=currentLanguage==='en'?'en':currentLanguage==='ja'?'ja':'zh|cmn';
    const voicePattern=currentLanguage==='zh'?/^(zh|cmn)([_-]|$)/i:new RegExp('^'+prefix+'([_-]|$)','i');
    speechVoices=available.filter(v=>voicePattern.test(v.lang||''));
    speechVoices=speechVoices.slice().sort((a,b)=>Number(b.localService)-Number(a.localService)||a.name.localeCompare(b.name));
    const used=new Set();const assignments={};
    for(const role of speechRoleOrder){
      if(!speechVoices.length)break;
      const gender=speechRoleGender[role];
      const preferred=gender==='female'?femaleVoiceHints:(gender==='male'?maleVoiceHints:[]);
      const opposite=gender==='female'?maleVoiceHints:(gender==='male'?femaleVoiceHints:[]);
      const ranked=speechVoices.map((voice,index)=>{
        const name=(voice.name+' '+voice.lang).toLowerCase();
        const match=preferred.some(h=>name.includes(h));
        const mismatch=opposite.some(h=>name.includes(h));
        const natural=/natural|neural|premium|enhanced|siri/i.test(voice.name)?4:0;
        return {voice,index,score:(match?100:0)-(mismatch?80:0)+(voice.localService?3:0)+natural};
      }).sort((a,b)=>b.score-a.score||a.index-b.index);
      const selected=ranked.find(x=>!used.has(x.index))||ranked[0];
      assignments[role]=selected.voice;used.add(selected.index);
    }
    speechVoiceAssignments=assignments;
  }
  refreshSpeechVoices();
  function updateDialogueActionButtons(){
    const automatic=speechMode==='auto';
    const main=$('next-line');
    if(main){main.innerHTML=automatic?t('配音结束后自动继续')+' <span>…</span>':t('手动跳过到下一篇')+' <span>↓</span>';main.disabled=automatic;main.setAttribute('aria-disabled',String(automatic));}
    const side=$('side-story-next');
    if(side){side.textContent=automatic?t('配音结束后自动继续')+'…':t('手动跳过到下一篇')+' →';side.disabled=automatic;side.setAttribute('aria-disabled',String(automatic));}
  }
  function updateSpeechControls(status){
    document.querySelectorAll('[data-speech-mode]').forEach(button=>{
      const selected=button.dataset.speechMode===speechMode;
      button.classList.toggle('active',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
    if(status!==undefined){
      const localizedStatus=String(status).replace('正在配音',t('正在配音')).replace('等待配音',t('等待配音')).replace('配音结束',t('配音结束')).replace('配音已停止',t('配音已停止')).replace('当前浏览器不支持系统配音',t('当前浏览器不支持系统配音')).replace('配音不可用，按文本时长继续',t('配音不可用，按文本时长继续')).replace('配音受限',t('配音受限')).replace('配音启动失败',t('配音启动失败')).replace('配音待命',t('配音待命')).replace('未检测到对应语言的系统语音',t('未检测到对应语言的系统语音')).replace('手动跳过到下一篇',t('手动跳过到下一篇')).replace('播放完配音后自动到下一篇',t('播放完配音后自动到下一篇'));
      if($('speech-status'))$('speech-status').textContent=localizedStatus;
      if($('side-speech-status'))$('side-speech-status').textContent=localizedStatus;
      const speaking=String(status).startsWith('正在配音');
      $('dialogue-panel')?.classList.toggle('is-speaking',speaking&&activeSpeechOwner==='main');
      $('side-story-dialogue')?.classList.toggle('is-speaking',speaking&&activeSpeechOwner==='side');
    }
    updateDialogueActionButtons();
  }
  function stopSpeech(){
    speechRunId++;
    if(speechSynth){try{speechSynth.cancel();}catch(_){}}
    activeSpeechKey=null;activeSpeechOwner=null;speechLineFinished=false;activeSpeechOnEnd=null;activeSpeechLabel='';
    updateSpeechControls('配音已停止');
  }
  function setSpeechMode(mode){
    if(mode!=='manual'&&mode!=='auto')return;
    speechMode=mode;localStorage.setItem(SPEECH_MODE_KEY,mode);
    updateSpeechControls(mode==='manual'?'手动跳过到下一篇':'播放完配音后自动到下一篇');
    if(mode==='auto'&&speechLineFinished&&typeof activeSpeechOnEnd==='function'){
      const token=speechRunId;const callback=activeSpeechOnEnd;
      setTimeout(()=>{if(token===speechRunId&&speechMode==='auto'&&speechLineFinished)callback();},320);
    }
  }
  function roleForLine(line){
    if(line?.voiceRole&&speechModeProfiles[line.voiceRole])return line.voiceRole;
    if(line?.char&&speechModeProfiles[line.char])return line.char;
    return speakerRoleMap[line?.speaker]||'narrator';
  }
  function voiceForRole(role){
    if(!speechSynth)return null;
    if(!speechVoices.length)refreshSpeechVoices();
    return speechVoiceAssignments[role]||speechVoices[0]||null;
  }
  function speakDialogueLine(line,key,owner,onEnd){
    const role=roleForLine(line);const label=line?.speaker||'旁白';
    if(activeSpeechKey===key&&(speechLineFinished||(speechSynth&&(speechSynth.speaking||speechSynth.pending))))return;
    stopSpeech();
    activeSpeechKey=key;activeSpeechOwner=owner;activeSpeechLabel=label;activeSpeechOnEnd=onEnd;
    const token=speechRunId;
    if(!speechSynth||typeof SpeechSynthesisUtterance==='undefined'){
      speechLineFinished=false;updateSpeechControls('当前浏览器不支持系统配音');
      if(speechMode==='auto')setTimeout(()=>{if(token===speechRunId&&speechMode==='auto'&&activeSpeechKey===key){speechLineFinished=true;updateSpeechControls('配音不可用，按文本时长继续');onEnd();}},Math.max(1800,(line?.text||'').length*180));
      return;
    }
    const utterance=new SpeechSynthesisUtterance(line.text||'');
    const profile=speechModeProfiles[role]||speechModeProfiles.narrator;
    const voice=voiceForRole(role);
    utterance.lang=languageTag();if(voice)utterance.voice=voice;
    utterance.pitch=profile.pitch;utterance.rate=profile.rate;utterance.volume=profile.volume;
    utterance.onstart=()=>{if(token===speechRunId)updateSpeechControls((speechVoices.length?'正在配音':'未检测到对应语言的系统语音')+' · '+label);};
    utterance.onend=()=>{
      if(token!==speechRunId)return;
      speechLineFinished=true;updateSpeechControls('配音结束 · '+label);
      if(speechMode==='auto')setTimeout(()=>{if(token===speechRunId&&speechMode==='auto'&&speechLineFinished)onEnd();},420);
    };
    utterance.onerror=(event)=>{
      if(token!==speechRunId||['canceled','interrupted'].includes(event.error))return;
      speechLineFinished=true;updateSpeechControls('配音受限 · '+label);
      if(speechMode==='auto')setTimeout(()=>{if(token===speechRunId&&speechMode==='auto'&&speechLineFinished)onEnd();},900);
    };
    try{speechSynth.speak(utterance);updateSpeechControls('等待配音 · '+label);}
    catch(_){
      speechLineFinished=true;updateSpeechControls('配音启动失败');
      if(speechMode==='auto')setTimeout(()=>{if(token===speechRunId&&speechMode==='auto'&&speechLineFinished)onEnd();},700);
    }
  }
  document.querySelectorAll('[data-speech-mode]').forEach(button=>button.addEventListener('click',()=>setSpeechMode(button.dataset.speechMode)));
  if(speechSynth){if(typeof speechSynth.addEventListener==='function')speechSynth.addEventListener('voiceschanged',refreshSpeechVoices);speechSynth.onvoiceschanged=refreshSpeechVoices;}
  updateSpeechControls('配音待命');

  const questions = [
    { id:'math-ellipse-c', topic:'math', label:'MATHEMATICS', title:'椭圆的焦点位于 x 轴，且 a = 5、b = 3。半焦距 c 等于多少？', context:'从椭圆的基本量关系出发，先写出 a、b、c 的关系。', options:['4','8','√34','2'], correct:0, explanation:'由 c² = a² − b² = 25 − 9 = 16，且 c > 0，所以 c = 4。这是椭圆焦点在 x 轴时的基本量关系。', url:'https://tongtong20260127-stack.github.io/mathematics/conic-sections/ellipse/' },
    { id:'math-ellipse-e', topic:'math', label:'MATHEMATICS', title:'椭圆的离心率 e 与 a、c 的关系是哪一个？', context:'注意 a 是长半轴长，c 是半焦距，并且 0 < e < 1。', options:['e = a / c','e = c / a','e = b / a','e = c / b'], correct:1, explanation:'椭圆离心率 e = c/a。因为 0 < c < a，所以离心率位于 0 与 1 之间。', url:'https://tongtong20260127-stack.github.io/mathematics/conic-sections/ellipse/' },
    { id:'math-ellipse-standard', topic:'math', label:'MATHEMATICS', title:'中心在原点、焦点在 x 轴上的椭圆，标准方程应满足什么特点？', context:'长轴沿 x 轴，因此 x² 项的分母对应较大的 a²。', options:['x²/a² + y²/b² = 1，a > b > 0','x²/b² + y²/a² = 1，a > b > 0','x²/a² − y²/b² = 1','x² + y² = a²'], correct:0, explanation:'焦点在 x 轴上时，椭圆标准方程为 x²/a² + y²/b² = 1（a > b > 0），焦点坐标为 (±c,0)。', url:'https://tongtong20260127-stack.github.io/mathematics/conic-sections/ellipse/' },
    { id:'physics-vt', topic:'physics', label:'PHYSICS', title:'在 v-t 图像中，图线的斜率和图线与时间轴围成的面积分别表示什么？', context:'分别回忆导数意义与速度对时间的累积意义。', options:['位移、加速度','加速度、位移','速度、路程','加速度、速度'], correct:1, explanation:'v-t 图像的斜率表示加速度；图线与时间轴围成的有向面积表示位移。', url:'https://tongtong20260127-stack.github.io/physics/mechanics/kinematics-newton/' },
    { id:'physics-newton', topic:'physics', label:'PHYSICS', title:'质量保持不变，物体所受合外力变为原来的 2 倍，加速度如何变化？', context:'使用牛顿第二定律的矢量关系。', options:['变为 1/2','保持不变','变为 2 倍','变为 4 倍'], correct:2, explanation:'由 F合 = ma，在质量不变时，加速度与合外力成正比，因此合外力变为 2 倍，加速度也变为 2 倍。', url:'https://tongtong20260127-stack.github.io/physics/mechanics/kinematics-newton/' },
    { id:'physics-third', topic:'physics', label:'PHYSICS', title:'一对作用力与反作用力的共同特点是什么？', context:'注意这两个力作用在几个物体上。', options:['大小相等、方向相反，作用在同一物体上','大小相等、方向相反，作用在不同物体上','大小不等、方向相反，作用在不同物体上','方向相同，作用在不同物体上'], correct:1, explanation:'作用力与反作用力大小相等、方向相反，分别作用在两个不同物体上，因此不能把它们相互抵消为同一物体的合力。', url:'https://tongtong20260127-stack.github.io/physics/mechanics/kinematics-newton/' },
    { id:'chem-catalyst', topic:'chemistry', label:'CHEMISTRY', title:'催化剂通常通过什么方式加快化学反应速率？', context:'从反应历程与活化能的角度思考。', options:['提高反应物的初始浓度','降低反应的活化能','改变反应的焓变','增加生成物的质量'], correct:1, explanation:'催化剂提供不同的反应途径，降低反应的活化能，使更多分子能够有效越过能垒，从而加快反应速率。催化剂不改变反应的焓变。', url:'https://tongtong20260127-stack.github.io/chemistry/reaction/rate/' },
    { id:'chem-temp', topic:'chemistry', label:'CHEMISTRY', title:'一般情况下，升高温度会使反应速率加快，主要原因是什么？', context:'关键不是简单地说“粒子运动更快”，而是关注活化分子。', options:['活化分子百分数增加','反应物质量增加','平衡常数一定增大','催化剂自动生成'], correct:0, explanation:'升高温度会使具有足够能量、能够发生有效碰撞的分子比例增加，因此反应速率通常加快。', url:'https://tongtong20260127-stack.github.io/chemistry/reaction/rate/' },
    { id:'chem-stoich', topic:'chemistry', label:'CHEMISTRY', title:'同一反应中，用不同反应物表示的化学反应速率之间有什么关系？', context:'关注化学方程式中的化学计量数。', options:['一定相等','速率之比等于相应化学计量数之比','与化学计量数无关','总是互为倒数'], correct:1, explanation:'同一反应中，各物质表示的反应速率之比等于对应化学计量数之比。比较速率时需要除以对应计量数，才能比较反应进行的快慢。', url:'https://tongtong20260127-stack.github.io/chemistry/reaction/rate/' },
    { id:'bio-ribosome', topic:'biology', label:'BIOLOGY', title:'细胞中，直接承担蛋白质合成任务的细胞器是？', context:'可以从细胞器的分工记忆。', options:['高尔基体','核糖体','溶酶体','液泡'], correct:1, explanation:'核糖体是蛋白质合成的场所。内质网、高尔基体等参与蛋白质的加工、运输和分类包装。', url:'https://tongtong20260127-stack.github.io/biology/cell/structure/' },
    { id:'bio-mito', topic:'biology', label:'BIOLOGY', title:'真核细胞进行有氧呼吸的主要场所是？', context:'把细胞器结构与功能对应起来。', options:['叶绿体','核糖体','线粒体','中心体'], correct:2, explanation:'线粒体是有氧呼吸的主要场所；叶绿体是光合作用的场所。', url:'https://tongtong20260127-stack.github.io/biology/cell/structure/' },
    { id:'bio-homeostasis', topic:'biology', label:'BIOLOGY', title:'内环境稳态指的是什么？', context:'注意关键词是“相对稳定”，而不是绝对不变。', options:['细胞外液的成分和理化性质保持相对稳定','体内所有物质含量永远不变','细胞停止与外界交换物质','体温始终固定为一个绝对数值'], correct:0, explanation:'内环境稳态是指内环境的化学成分和理化性质保持相对稳定，是机体正常生命活动的必要条件。', url:'https://tongtong20260127-stack.github.io/biology/homeostasis/internal/' },
    { id:'english-passive', topic:'english', label:'ENGLISH', title:'英语被动语态最基本的结构是？', context:'被动语态的时态变化主要体现在哪里？', options:['have/has + done','be + 过去分词','do/does + doing','will + be + doing'], correct:1, explanation:'被动语态的基本结构是 be + 过去分词。不同的时态通过 be 动词的形式体现，例如一般过去时的被动语态为 was/were + 过去分词。', url:'https://tongtong20260127-stack.github.io/english/grammar/tense-voice/' },
    { id:'english-perfect', topic:'english', label:'ENGLISH', title:'“过去发生并对现在有影响”通常对应哪一种时态？', context:'这是现在完成时的核心语义之一。', options:['一般过去时','现在进行时','现在完成时','过去完成时'], correct:2, explanation:'现在完成时的基本结构是 have/has + 过去分词，常表示过去发生的动作对现在造成影响，或从过去持续到现在。', url:'https://tongtong20260127-stack.github.io/english/grammar/tense-voice/' },
    { id:'chinese-context', topic:'chinese', label:'CHINESE', title:'文言实词在不同语境中可能有多个义项。最稳妥的判断方法是？', context:'不要把一个字的常见义项机械地套到所有句子中。', options:['只记第一个常见义项','结合语境判断，并用代入检验','完全按照现代汉语词义翻译','忽略上下文，只看字形'], correct:1, explanation:'结合语境判断义项，并用“代入检验”检查哪一种解释最通顺。还要注意古今异义，避免把现代汉语的含义直接套用到文言文中。', url:'https://tongtong20260127-stack.github.io/chinese/classical/words/' },
    { id:'history-selection', topic:'history', label:'HISTORY', title:'知识库梳理的中国古代选官制度演变中，九品中正之后是？', context:'按时间顺序回忆：世官 → 察举 → 九品中正 → ……', options:['科举','世官','察举','分封制'], correct:0, explanation:'知识库给出的选官制度演变线索是：世官 → 察举 → 九品中正 → 科举。注意它与政治制度的演变线索是两条不同的梳理主线。', url:'https://tongtong20260127-stack.github.io/history/ancient/institutions/' },
    { id:'geography-rotation', topic:'geography', label:'GEOGRAPHY', title:'地球自转产生的主要地理现象之一是？', context:'区分地球自转与公转的地理意义。', options:['昼夜更替和地方时差异','昼夜长短的季节变化','四季更替','太阳直射点在南北回归线间移动'], correct:0, explanation:'地球自转带来昼夜更替、地方时差异和地转偏向力等现象；昼夜长短变化、正午太阳高度变化与四季五带等主要与公转有关。', url:'https://tongtong20260127-stack.github.io/geography/physical/earth-atmosphere/' },
    { id:'politics-development', topic:'politics', label:'POLITICS', title:'新发展理念的五个关键词中，不包括下列哪一个？', context:'回忆创新、协调、绿色、开放、共享这五个关键词。', options:['创新','协调','竞争','绿色'], correct:2, explanation:'新发展理念包括创新、协调、绿色、开放、共享。“竞争”不是这五个关键词之一。', url:'https://tongtong20260127-stack.github.io/politics/economy/market/' }
  ];
  const questionById = Object.fromEntries(questions.map(q => [q.id,q]));
  function localizedQuestion(id){
    const source=questionById[id]; if(!source)return null;
    const trq=localePack()?.questions?.[id];
    if(!trq)return source;
    return {...source,...trq,label:({math:'MATHEMATICS',physics:'PHYSICS',chemistry:'CHEMISTRY',biology:'BIOLOGY',english:'ENGLISH',chinese:'CHINESE',history:'HISTORY',geography:'GEOGRAPHY',politics:'POLITICS'})[source.topic]||source.label};
  }
  function localizedScene(index){
    const source=scenes[index]; if(!source)return source;
    const loc=localePack()?.scenes?.[index]; if(!loc)return source;
    const lines=source.lines.map((line,i)=>{const role=line.char || ({'旁白':'narrator','你':'you','小灿':'jiacan','西鸟':'dongming','小柏':'hanbai','小祺':'jiaqi','涵予':'hanyu','潼潼':'tongtong'})[line.speaker];const voiceRole=role==='you'?'tongtong':role;return {...line,voiceRole,char:line.char||(voiceRole&&voiceRole!=='narrator'?voiceRole:undefined),speaker:localSpeaker(line),text:loc.lines[i]||line.text};});
    let choice=source.choice;
    if(choice&&loc.choice)choice={...choice,title:loc.choice.title,note:loc.choice.note,options:choice.options.map((option,i)=>({...option,text:loc.choice.options[i]||option.text}))};
    let chapter=source.chapter;
    if(currentLanguage==='ja'){
      const topics={MATHEMATICS:'数学',CHEMISTRY:'化学',PHYSICS:'物理',BIOLOGY:'生物',ENGLISH:'英語',HISTORY:'歴史',GEOGRAPHY:'地理',POLITICS:'公民',CHINESE:'国語'};
      const match=source.chapter.match(/^CHAPTER (\d+) · ([A-Z]+)$/);
      chapter=source.chapter.startsWith('PROLOGUE')?'序章 · 00':match?`第${match[1]}章 · ${topics[match[2]]||match[2]}`:source.chapter.startsWith('FINAL')?'最終章 · 冬の展示会':source.chapter;
    }
    return {...source,chapter,title:loc.title,subtitle:loc.subtitle,location:loc.location,lines,choice};
  }
  function localizedSideStory(source){
    if(!source)return source;
    const index=sideStories.findIndex(item=>item.id===source.id);const loc=localePack()?.sideStories?.[index];if(!loc)return source;
    const lines=source.lines.map((line,i)=>{const role=line.char || ({'旁白':'narrator','你':'you','小灿':'jiacan','西鸟':'dongming','小柏':'hanbai','小祺':'jiaqi','涵予':'hanyu','潼潼':'tongtong'})[line.speaker];const voiceRole=role==='you'?'tongtong':role;return {...line,voiceRole,char:line.char||(voiceRole&&voiceRole!=='narrator'?voiceRole:undefined),speaker:localSpeaker(line),text:loc.lines[i]||line.text};});
    const choice=source.choice&&loc.choice?{...source.choice,title:loc.choice.title,options:source.choice.options.map((option,i)=>({...option,text:loc.choice.options[i]||option.text}))}:source.choice;
    return {...source,title:loc.title,subtitle:loc.subtitle,summary:loc.summary,knowledge:loc.knowledge,lines,choice};
  }
  function localizedCharacter(character){
    const loc=localePack()?.characters?.[character.id];
    return loc?{...character,...loc,name:localCharacterName(character.id)}:{...character,name:localCharacterName(character.id)};
  }

  const scenes = [
    {
      title:'雪落之前', chapter:'PROLOGUE · 00', subtitle:'十二月十八日，旧校舍活动室。', location:'旧校舍 · 活动室', bg:'intro', character:'tongtong',
      lines:[
        { speaker:'旁白', text:'十二月的风穿过教学楼之间。冬季跨学科展演只剩下一周，旧校舍活动室却比平时更亮。桌上摊着几张空白展板、一叠旧资料，以及一份被雪水洇开的节目单。' },
        { speaker:'西鸟', char:'dongming', text:'原本的计划是做一场“知识如何连接”的展演。可现在，实验记录和讲解稿对不上，展板也少了最重要的那一页。我们得把档案重新整理出来。' },
        { speaker:'小灿', char:'jiacan', text:'我在旧资料室找到了一些索引。数学、物理、化学、生物和英语的线索似乎被拆开了……如果能按逻辑重新拼起来，缺失的部分应该会出现。' },
        { speaker:'潼潼', char:'tongtong', text:'那我来负责把每一份材料的来源和修改记录编号，避免线索重新整理时丢失上下文。' },
        { speaker:'旁白', text:'你——潼潼，作为临时协调员加入了小组。窗外天色渐暗，大家把桌上的资料重新排开。第一步，应该从哪里开始？' },
        { speaker:'潼潼', char:'tongtong', text:'我们先不急着补空白。把每条线索的来源、推导和修改过程都留下来，最后才能知道它们为什么能拼在一起。' },
        { speaker:'小祺', char:'jiaqi', text:'我刚才检查了展演大厅的设备。投影仪和实验装置都没坏，真正缺失的是一份能把各组记录串起来的总目录。' },
        { speaker:'小柏', char:'hanbai', text:'我还在资料袋里发现了五张不同颜色的索引卡。卡片边缘都有相同的雪花印记，像是有人刻意把它们分开保存。' },
        { speaker:'涵予', char:'hanyu', text:'卡片背面有一句英文：A record is more than its result. 我觉得它不只是提醒我们整理结果，也是在提醒我们别丢掉过程。' },
        { speaker:'旁白', text:'五张卡片被依次放在桌面中央。空白展板上，第一次出现了清晰的路线：先找到线索，再理解线索为什么会在这里。' }
      ],
      choice:{ title:'你决定先从哪里入手？', note:'这不是对错题，而是一次团队分工。你的选择会影响协作默契。', options:[
        { text:'先和小灿整理旧档案，建立清晰的线索目录。', impact:'jiacan' },
        { text:'先和西鸟检查展演流程，找出最紧急的缺口。', impact:'dongming' }
      ] }
    },
    {
      title:'椭圆与未完成的地图', chapter:'CHAPTER 01 · MATHEMATICS', subtitle:'十二月十九日，资料室。', location:'旧校舍 · 资料室', bg:'archive', character:'jiacan',
      lines:[
        { speaker:'小灿', char:'jiacan', text:'你看这张路线草图。它不是随手画出的闭合曲线，两个固定点到曲线上任意一点的距离之和保持不变。也许它对应的正是椭圆的定义。' },
        { speaker:'旁白', text:'小灿在草图上标出两个焦点，又在旁边写下 a、b、c。缺失的档案要求根据长半轴与短半轴，求出焦点的位置。' },
        { speaker:'小灿', char:'jiacan', text:'别急着套公式。先确认 a 和 b 分别是什么，再从基本量关系推出 c。把推导写清楚，别人才能复核。' },
        { speaker:'潼潼', char:'tongtong', text:'我把推导步骤整理成索引，之后即使有人只看到结论，也能顺着记录复核每一步。' },
        { speaker:'旁白', text:'草图边缘还有一行很浅的铅笔字：“不要把焦点当成终点。”字迹像是多年前留下的。' },
        { speaker:'小灿', char:'jiacan', text:'我以前总想尽快得到唯一答案。后来才发现，别人能不能沿着我的步骤走到同一个结论，同样重要。' },
        { speaker:'潼潼', char:'tongtong', text:'我们把两个焦点、长短轴和关键量关系重新标注。原本零散的线条终于变成一张可以复核的地图。' }
      ], quizId:'math-ellipse-c',
      choice:{ title:'如何把这条数学线索保存下来？', note:'选择一种你认为更有利于团队复核的整理方式。', options:[
        { text:'逐步写下 a、b、c 的关系和推导过程。', impact:'jiacan' },
        { text:'画出焦点、长短轴和顶点的结构示意图。', impact:'jiacan' }
      ] }
    },
    {
      title:'反应的时间', chapter:'CHAPTER 02 · CHEMISTRY', subtitle:'十二月二十日，实验准备室。', location:'实验楼 · 准备室', bg:'chemistry', character:'dongming',
      lines:[
        { speaker:'西鸟', char:'dongming', text:'找到了！展演的第二组数据记录了同一反应在不同条件下的变化。浓度、温度、压强、催化剂，都可能影响反应速率。' },
        { speaker:'西鸟', char:'dongming', text:'但我们不能只写“加入催化剂后更快了”。真正要解释的是：催化剂改变了反应历程中的什么？' },
        { speaker:'旁白', text:'一张被折起的实验卡片上，留下了“活化能”三个字。西鸟把记录表推到你面前。' },
        { speaker:'西鸟', char:'dongming', text:'两份记录看起来相互矛盾：一份写着反应明显加快，另一份却几乎没有变化。我们不能挑自己喜欢的数据。' },
        { speaker:'小柏', char:'hanbai', text:'先看看实验条件是否一致。温度、浓度、催化剂用量，任何一个变量不同，都可能影响比较。' },
        { speaker:'潼潼', char:'tongtong', text:'我来把三份记录的条件并排列出来。先分清哪些变量相同，才能判断数据是否真的矛盾。' },
        { speaker:'西鸟', char:'dongming', text:'对。把控制变量写出来，再谈结论。真正可靠的协作，不是替队友遮住错误，而是一起找到错误从哪里开始。' }
      ], quizId:'chem-catalyst',
      choice:{ title:'为了让实验结论更可靠，你会？', note:'把一次观察变成可复核的证据。', options:[
        { text:'重新核对催化剂加入前后的数据与控制变量。', impact:'dongming' },
        { text:'设计一组对照，把实验条件和现象逐项记录。', impact:'dongming' }
      ] }
    },
    {
      title:'看得见的规律', chapter:'CHAPTER 03 · PHYSICS', subtitle:'十二月二十一日，展演大厅。', location:'综合楼 · 展演大厅', bg:'physics', character:'jiaqi',
      lines:[
        { speaker:'小祺', char:'jiaqi', text:'滑轨装置已经能正常运行了，不过讲解板上少了 v-t 图像的说明。大家看图时，常把斜率和面积的含义弄混。' },
        { speaker:'小祺', char:'jiaqi', text:'我们把小车的运动过程重新测一遍。图像不是装饰，它把运动信息压缩成了可以读取的规律。' },
        { speaker:'旁白', text:'小祺把测量数据投到屏幕上。小车匀加速前进，速度随时间逐渐增加。你需要帮她确认图像中藏着什么。' },
        { speaker:'小祺', char:'jiaqi', text:'第一次测量的起点有一点偏差。我差点想把那组数据删掉，但后来觉得，异常值也许正好提醒我们检查装置。' },
        { speaker:'小灿', char:'jiacan', text:'如果把每次测量都标在图上，就能看出偏差是否随机出现。图像不只是结果，也能暴露方法的问题。' },
        { speaker:'潼潼', char:'tongtong', text:'我把原始数据和处理后的图像分开保存，展板上既展示规律，也保留测量依据。' },
        { speaker:'小祺', char:'jiaqi', text:'那就把测量步骤、数据和误差来源一起放进展板。我们不需要假装每次实验都完美。' }
      ], quizId:'physics-vt',
      choice:{ title:'你准备怎样完成这块展板？', note:'实践和推理并不冲突，关键是让结论可验证。', options:[
        { text:'亲自回到装置旁检查数据采集和测量步骤。', impact:'jiaqi' },
        { text:'先画出图像，再逐项标注斜率与面积的物理意义。', impact:'jiaqi' }
      ] }
    },
    {
      title:'细胞之内', chapter:'CHAPTER 04 · BIOLOGY', subtitle:'十二月二十二日，生物实验室。', location:'实验楼 · 生物实验室', bg:'biology', character:'hanbai',
      lines:[
        { speaker:'小柏', char:'hanbai', text:'生物组的展板终于找到了。它想展示的是：细胞并不是一堆结构的简单集合，每一种细胞器都有相对明确的分工。' },
        { speaker:'小柏', char:'hanbai', text:'比如核糖体负责蛋白质合成，内质网和高尔基体参与加工与运输。把结构和功能对应起来，比单独背名称更有用。' },
        { speaker:'旁白', text:'小柏在细胞示意图旁留下一处空白。那里需要填入真正承担蛋白质合成任务的细胞器名称。' },
        { speaker:'小柏', char:'hanbai', text:'有人建议把每一种细胞器单独做成一张卡片。我觉得还可以再往前一步：把它们之间的联系也画出来。' },
        { speaker:'涵予', char:'hanyu', text:'像一条生产线？从信息到合成，再到加工和运输？这样观众就不会只记住几个孤立的名字。' },
        { speaker:'潼潼', char:'tongtong', text:'我来把这些结构之间的联系画成一张总图。这样观众看到的就不只是名称，而是一个完整的系统。' },
        { speaker:'小柏', char:'hanbai', text:'正是这样。一个系统的功能，往往来自各部分有次序的协作，而不是某一个结构单独完成所有事情。' }
      ], quizId:'bio-ribosome',
      choice:{ title:'你会如何帮助小柏完善图解？', note:'把零散记忆整理成一个有联系的系统。', options:[
        { text:'按照“结构—功能—相互联系”重新绘制示意图。', impact:'hanbai' },
        { text:'先整理细胞器分工表，再为每一项补充例子。', impact:'hanbai' }
      ] }
    },
    {
      title:'最后一页旁白', chapter:'CHAPTER 05 · ENGLISH', subtitle:'十二月二十四日，展演前夜。', location:'旧校舍 · 编辑室', bg:'english', character:'hanyu',
      lines:[
        { speaker:'涵予', char:'hanyu', text:'最后一份材料是双语讲解稿。中文稿已经完成，英文稿却有几处时态和语态没有统一。' },
        { speaker:'涵予', char:'hanyu', text:'被动语态并不只是把句子里的主语换个位置。要先找到动作承受者，再确认 be 动词的时态，最后接过去分词。' },
        { speaker:'旁白', text:'窗外的雪终于落了下来。涵予把最后一段稿件递给你，等待你完成最后一次校对。' },
        { speaker:'涵予', char:'hanyu', text:'我把初稿和修改稿都留下了。初稿写得很快，却把“谁完成了这项工作”说得含糊；修改稿更准确，但少了一点温度。' },
        { speaker:'西鸟', char:'dongming', text:'那就不要只保留最后一版。把修改理由也放进档案，让观众看到一句话是怎样变得准确的。' },
        { speaker:'潼潼', char:'tongtong', text:'我会把初稿、修改稿和修改理由放在同一页，读者就能看见表达逐渐准确的过程。' },
        { speaker:'涵予', char:'hanyu', text:'谢谢。语言不只是把信息送出去，也决定别人能不能真正理解我们做过的事。' }
      ], quizId:'english-passive',
      choice:{ title:'最后，你们决定怎样完成双语讲解？', note:'此刻最重要的是让每个人的工作真正汇合。', options:[
        { text:'由涵予统一英文旁白，再请全组共同校对。', impact:'hanyu' },
        { text:'每个人负责自己章节的英文表达，最后统一术语。', impact:'hanyu' }
      ] }
    },
    {
      title:'底稿的另一面', chapter:'CHAPTER 06 · HISTORY', subtitle:'十二月二十四日，旧档案室。', location:'旧校舍 · 地下档案室', bg:'archive', character:'jiacan',
      lines:[
        { speaker:'旁白', text:'展演材料似乎已经齐全，但五张索引卡拼在一起后，仍然缺少最后一页。卡片背后出现了一组年份和几种不同的档案编号。' },
        { speaker:'小灿', char:'jiacan', text:'这些编号不是按学科排列的，而是按时间排列。看来上一届的记录员想让我们先还原一段历史，再理解展板为什么会被拆开。' },
        { speaker:'西鸟', char:'dongming', text:'我找到了选官制度的时间线。世官、察举、九品中正、科举——顺序一旦错了，后面的解释就会全部偏掉。' },
        { speaker:'小柏', char:'hanbai', text:'这和我们整理实验记录很像。先确定每份材料来自什么时候、处在什么背景，再比较它们的内容。' },
        { speaker:'潼潼', char:'tongtong', text:'我来统一记录每份史料的时间、出处和背景。顺序理清以后，才能解释制度变化之间的联系。' },
        { speaker:'旁白', text:'档案夹里夹着一张旧便签：“不要只留下最后的答案。请把每一次修正也留在这里。”' },
        { speaker:'小灿', char:'jiacan', text:'原来那一页不是被遗失了，而是被故意放进了另一段时间线里。我们要先把时间顺序理清。' }
      ], quizId:'history-selection',
      choice:{ title:'你们决定怎样保存这段历史线索？', note:'史料需要时间、背景与出处。', options:[
        { text:'按年代排列材料，并在每条记录旁标注来源。', impact:'jiacan', flag:'evidence' },
        { text:'先写一段简明叙述，再把原始材料作为附件。', impact:'hanyu', flag:'narrative' }
      ] }
    },
    {
      title:'温室里的微光', chapter:'CHAPTER 07 · GEOGRAPHY', subtitle:'十二月二十五日，校园温室。', location:'校园 · 冬季温室', bg:'biology', character:'hanbai',
      lines:[
        { speaker:'旁白', text:'小组沿着旧地图来到校园温室。地图上标注了太阳照射方向、通风口和水循环示意，旁边还有一行被圈起的“地方时”。' },
        { speaker:'小柏', char:'hanbai', text:'这里的记录跨了好几个月。植物状态变化不能只看某一天的温度，还要结合光照、供水和环境条件。' },
        { speaker:'小祺', char:'jiaqi', text:'地图上标注的日照时间也不一样。地球自转会造成昼夜更替和地方时差异，公转则与昼夜长短的季节变化有关。' },
        { speaker:'涵予', char:'hanyu', text:'所以展板不能只写“冬天光照少”。我们得说明是在什么地点、什么时段观察到的。' },
        { speaker:'旁白', text:'温室玻璃上凝着薄雾，几张植物观察表被夹在窗边。小柏把它们按日期和区域重新排列。' },
        { speaker:'小柏', char:'hanbai', text:'当我们把环境看成一个相互联系的系统，就不会把单一因素误当成全部原因。' },
        { speaker:'潼潼', char:'tongtong', text:'我把不同日期的光照、温度和供水记录放到同一张时间线上，方便大家比较它们的联系。' }
      ], quizId:'geography-rotation',
      choice:{ title:'温室记录应该怎样呈现？', note:'选择一种能让观察过程更清楚的方式。', options:[
        { text:'绘制区域示意图，标出光照、通风和观测位置。', impact:'hanbai', flag:'systems' },
        { text:'制作按日期排列的观察日志，突出变化过程。', impact:'jiaqi', flag:'evidence' }
      ] }
    },
    {
      title:'广播室里的分歧', chapter:'CHAPTER 08 · POLITICS', subtitle:'十二月二十五日，校园广播室。', location:'综合楼 · 校园广播室', bg:'english', character:'dongming',
      lines:[
        { speaker:'旁白', text:'距离展演只剩一天，广播室里却出现了新的分歧。有人希望把所有内容压缩成一句口号，也有人坚持保留过程和不同观点。' },
        { speaker:'西鸟', char:'dongming', text:'我想让介绍更有冲击力，但不能为了好听就省略条件。尤其是涉及经济与社会议题时，概念必须说准确。' },
        { speaker:'涵予', char:'hanyu', text:'表达可以简洁，但不能偷换意思。把关键概念讲清楚，再用例子帮助听众理解，可能更有说服力。' },
        { speaker:'潼潼', char:'tongtong', text:'我建议把每个关键词都对应到具体行动和证据，试播时也请大家检查有没有遗漏条件。' },
        { speaker:'小灿', char:'jiacan', text:'新发展理念的五个关键词可以作为一个结构：创新、协调、绿色、开放、共享。少掉任何一个，都会让整体变形。' },
        { speaker:'小祺', char:'jiaqi', text:'我们可以把口号拆成五个可观察的行动，而不是让它停留在墙上的文字。' },
        { speaker:'旁白', text:'控制台上的红灯亮起，试播即将开始。你需要帮助大家确认这组关键词中有没有混入不属于它的概念。' }
      ], quizId:'politics-development',
      choice:{ title:'你会怎样处理这场分歧？', note:'不同意见可以成为完善方案的起点。', options:[
        { text:'保留不同版本，逐条比较依据后再形成共识。', impact:'dongming', flag:'dialogue' },
        { text:'先确定共同目标，再由每个人补充自己负责的部分。', impact:'hanyu', flag:'team' }
      ] }
    },
    {
      title:'写在雪里的注脚', chapter:'CHAPTER 09 · CHINESE', subtitle:'十二月二十六日，旧校舍走廊。', location:'旧校舍 · 长廊', bg:'winter', character:'hanyu',
      lines:[
        { speaker:'旁白', text:'试播结束后，大家在走廊里看见一块旧展板。展板上有几句被反复改写的文字，旁边密密麻麻写着“语境”“义项”“证据”。' },
        { speaker:'涵予', char:'hanyu', text:'这像是一段文言文阅读的批注。一个词放在不同句子里，意思可能不一样，不能只背最熟悉的那个解释。' },
        { speaker:'小灿', char:'jiacan', text:'就像数学里的符号，离开条件就可能被误用。我们要先看它出现在什么关系里。' },
        { speaker:'西鸟', char:'dongming', text:'所以这份档案一直在提醒我们同一件事：答案不能脱离它成立的条件。' },
        { speaker:'潼潼', char:'tongtong', text:'我会把原文、批注和最终解释并列归档。这样后来的人也能知道结论是怎样一步步形成的。' },
        { speaker:'旁白', text:'你翻到展板背面，发现缺失的最后一页其实是一封写给后来者的信。信的开头只有一句：“请不要害怕留下修订痕迹。”' },
        { speaker:'涵予', char:'hanyu', text:'那就让我们把初稿、批注和最终版一起展示。一个观点怎样被理解、质疑、修正，本身就是值得分享的内容。' }
      ], quizId:'chinese-context',
      choice:{ title:'这封信应该怎样放进展览？', note:'阅读需要语境，档案也需要保留来路。', options:[
        { text:'把原文、批注和最终解释并列展示。', impact:'hanyu', flag:'revision' },
        { text:'整理成一份阅读方法卡，附上完整原始文本。', impact:'jiacan', flag:'method' }
      ] }
    },
    {
      title:'雪幕开启', chapter:'FINAL · WINTER EXHIBITION', subtitle:'十二月二十七日，冬季展演现场。', location:'综合楼 · 冬季展演大厅', bg:'physics', character:'jiaqi',
      lines:[
        { speaker:'旁白', text:'展演当天，雪落在大厅外的台阶上。五张索引卡已经拼成完整的时间线，空白展板也被一页页填满。潼潼站在大家身旁，最后核对着目录。' },
        { speaker:'小祺', char:'jiaqi', text:'装置运行正常，测量数据和误差说明都在。现在我终于不再担心别人会问起那次失败的实验了——它也在展板里。' },
        { speaker:'小柏', char:'hanbai', text:'细胞器的结构图旁边，我们也放了系统关系图。观众可以看到一个部分怎样与其他部分共同完成任务。' },
        { speaker:'西鸟', char:'dongming', text:'实验记录、时间线和方案讨论都在这里。我们没有把争论删掉，而是把证据和修订过程摆出来。' },
        { speaker:'小灿', char:'jiacan', text:'五张索引卡最后拼出的不是一张标准答案，而是一条可以继续延伸的路线。' },
        { speaker:'涵予', char:'hanyu', text:'英文标题我改成了“Keep the Questions Alive”。希望看完展览的人，不只记住结论，也愿意继续提问。' },
        { speaker:'潼潼', char:'tongtong', text:'目录核对完毕。五张卡片没有哪一张是孤立的，就像我们每个人的想法，放在一起才看得见完整的路线。' },
        { speaker:'旁白', text:'灯光亮起，第一位观众走进展厅。六个人站在展板两侧，没有谁站在最前面。你们终于明白，这份档案记录的从来不只是一个小组的成果。' }
      ],
      choice:{ title:'最后，你想把哪句话留在档案封底？', note:'最终结局将综合你的知识挑战表现、团队默契和已完成的支线。', options:[
        { text:'“答案会更新，但求证的方法值得一直保留。”', impact:'jiacan', flag:'method' },
        { text:'“重要的不是独自完成，而是让每个人都能参与。”', impact:'hanyu', flag:'team' },
        { text:'“把错误和修订也写下来，下一位读者才能走得更远。”', impact:'dongming', flag:'revision' }
      ] }
    }
  ];

  const sideStories = [
    { id:'jiacan', char:'jiacan', title:'图纸背面的坐标', subtitle:'小灿 · 数学支线', unlockAt:1, summary:'一张画错焦点位置的旧地图，让小灿重新想起她为什么开始喜欢数学。', knowledge:'椭圆的基本量关系：c² = a² − b²；离心率 e = c/a。', lines:[
      {speaker:'旁白',text:'你在资料室整理图纸时，发现一张被折了很多次的路线图。右下角写着小灿的名字，两个焦点却被标在了错误的位置。'},
      {speaker:'小灿',text:'这是我刚开始学圆锥曲线时画的。那时我总觉得只要记住公式就够了，画错了也不愿意让别人看见。'},
      {speaker:'你',text:'但这张图留下了你当时的思路。我们可以沿着它，把错误发生的地方找出来。'},
      {speaker:'小灿',text:'a 是长半轴，b 是短半轴，c 是半焦距。由 c²=a²−b² 得到焦点位置。原来我当时把 b 和 c 的意义混在一起了。'},
      {speaker:'旁白',text:'她把旧图纸和新的推导并排放好，没有撕掉任何一张。'},
      {speaker:'小灿',text:'我想把这张图也放进支线展柜。不是为了展示错误，而是提醒自己：推理可以被检查，也可以被修正。'}
    ], choice:{title:'你会怎样保存这张旧图？',options:[{text:'保留原图，在旁边逐步标注错误与修正。',impact:'jiacan',flag:'revision'},{text:'重新绘制一张规范图，并附上推导步骤。',impact:'jiacan',flag:'method'}]}},
    { id:'dongming', char:'dongming', title:'没有写进报告的那次失败', subtitle:'西鸟 · 化学支线', unlockAt:2, summary:'西鸟面对一组不一致的实验记录，第一次决定不再独自承担所有责任。', knowledge:'催化剂可提供不同反应途径、降低活化能；不改变反应焓变。', lines:[
      {speaker:'旁白',text:'实验准备室只剩下西鸟一个人。他面前摆着三份结果不同的记录表，最上面那份被反复划掉。'},
      {speaker:'西鸟',text:'我原本想把不一致的那组数据排除掉。展演时间已经很紧，我不想让大家再为它返工。'},
      {speaker:'你',text:'如果数据不一致，也许正说明我们还没找到影响结果的条件。'},
      {speaker:'西鸟',text:'第一组温度高了两度，第二组催化剂用量不同，第三组才真正满足控制变量的要求。问题不在于实验失败，而在于我没有把条件写清楚。'},
      {speaker:'小祺',text:'把装置和步骤一起检查吧。只要我们能解释差异，记录就仍然有价值。'},
      {speaker:'西鸟',text:'我以前总习惯把任务揽下来，觉得这样进度更快。现在我想学着把过程摊开，让大家一起核对。'}
    ], choice:{title:'你建议西鸟怎样处理实验报告？',options:[{text:'保留三组结果，明确标注控制变量和偏差来源。',impact:'dongming',flag:'evidence'},{text:'重新做一组对照实验，再把旧数据作为补充材料。',impact:'jiaqi',flag:'experiment'}]}},
    { id:'hanbai', char:'hanbai', title:'温室里的一小片叶子', subtitle:'小柏 · 生物支线', unlockAt:4, summary:'一片叶子的变化，让小柏重新审视“系统”与“局部”的关系。', knowledge:'内环境稳态是内环境成分和理化性质保持相对稳定，并非绝对不变。', lines:[
      {speaker:'旁白',text:'温室角落里有一盆叶片发黄的植物。小柏已经记录了光照、浇水和温度，却迟迟没有写下结论。'},
      {speaker:'小柏',text:'如果只看叶片颜色，很容易把原因归到缺水。但我检查了记录，几天前光照和温度也同时发生了变化。'},
      {speaker:'你',text:'先把每个条件的变化时间标出来，再看它们之间有没有联系。'},
      {speaker:'小柏',text:'对。生命系统需要多个部分共同维持相对稳定。稳态不是所有数值都固定不动，而是在调节中保持相对稳定。'},
      {speaker:'涵予',text:'这样写出来，观众就能知道我们为什么没有只凭一片叶子下结论。'},
      {speaker:'小柏',text:'我想把“观察到什么”和“推断了什么”分成两栏。证据和解释之间，应该留出清楚的边界。'}
    ], choice:{title:'这份观察记录应该采用哪种结构？',options:[{text:'分成现象、变量、推断和待验证问题四栏。',impact:'hanbai',flag:'evidence'},{text:'先画系统关系图，再附上连续观察日志。',impact:'hanbai',flag:'systems'}]}},
    { id:'jiaqi', char:'jiaqi', title:'最后一次计时', subtitle:'小祺 · 物理支线', unlockAt:3, summary:'小祺为了一个更可靠的实验结果，决定重新检查每一次测量。', knowledge:'v-t 图像的斜率表示加速度，图线与时间轴围成的有向面积表示位移。', lines:[
      {speaker:'旁白',text:'展演大厅空无一人。小祺把小车放回轨道，准备再做一次测量。'},
      {speaker:'小祺',text:'我已经做了很多次，但每次计时都有一点差异。我担心最后展示出来的曲线不够漂亮。'},
      {speaker:'你',text:'真实测量不一定会得到完全重合的曲线。重要的是把测量方法和误差说明清楚。'},
      {speaker:'小祺',text:'v-t 图像的斜率对应加速度，图线与时间轴围成的有向面积对应位移。如果只追求曲线平滑，反而可能掩盖真正的信息。'},
      {speaker:'西鸟',text:'我们可以把多次测量放在同一张图上，再说明数据处理的方法。'},
      {speaker:'小祺',text:'好。最后一次计时，我想和大家一起完成。'}
    ], choice:{title:'你选择怎样呈现多次测量？',options:[{text:'将多次数据叠加展示，解释误差与平均趋势。',impact:'jiaqi',flag:'evidence'},{text:'展示一组典型数据，并附上完整的原始记录。',impact:'jiaqi',flag:'experiment'}]}},
    { id:'hanyu', char:'hanyu', title:'两种语言之间', subtitle:'涵予 · 英语支线', unlockAt:5, summary:'涵予试着在准确与自然之间找到平衡，也重新理解了表达的意义。', knowledge:'被动语态基本结构为 be + 过去分词；时态由 be 动词体现。', lines:[
      {speaker:'旁白',text:'编辑室的台灯还亮着。涵予把中英文两份讲解稿放在一起，几处句子被不同颜色的笔圈了出来。'},
      {speaker:'涵予',text:'中文稿强调“我们完成了这项实验”，英文初稿却用了被动语态。有人觉得不一致，我反而觉得两种表达各有重点。'},
      {speaker:'你',text:'主动语态突出执行者，被动语态可以突出动作承受者或结果。关键是语境是否需要强调某一方。'},
      {speaker:'涵予',text:'没错。被动语态要注意 be 的时态和过去分词。语法结构是工具，不是为了让句子看起来复杂。'},
      {speaker:'小灿',text:'那就把两种表达都保留下来，再说明为什么选择其中一种。'},
      {speaker:'涵予',text:'谢谢。我以前总想一次就写出完美的句子。现在我更愿意把修改过程也给别人看。'}
    ], choice:{title:'这两版讲解稿应该怎样呈现？',options:[{text:'并列展示两种语态，解释各自强调的信息。',impact:'hanyu',flag:'revision'},{text:'选用最符合语境的一版，附上修改理由。',impact:'hanyu',flag:'method'}]}},
    { id:'ensemble', char:'tongtong', title:'雪后天台的星图', subtitle:'全员支线 · 特别篇', unlockAt:10, requiresAll:true, summary:'五张个人支线档案全部完成后，潼潼与大家在天台拼出一张新的星图。', knowledge:'跨学科思维：将证据、模型、实验、观察和表达连接起来。', lines:[
      {speaker:'旁白',text:'展演结束后的第二天，潼潼和五位同伴带着各自的支线记录来到天台。城市的灯光落在薄雪上，天空比想象中清楚。'},
      {speaker:'小灿',text:'我把每一张记录都按逻辑关系重新排列了。以前我总想找到唯一的路径，现在发现不同路径也能汇到同一个问题。'},
      {speaker:'西鸟',text:'我保留了实验里不一致的结果。它们提醒我们，结论必须能经受反复检查。'},
      {speaker:'小柏',text:'我把局部观察放进了系统图。只有看到联系，才知道一个变化为什么会影响另一个部分。'},
      {speaker:'小祺',text:'我把多次测量都画进图里。数据不需要伪装成完美，它需要被正确地解释。'},
      {speaker:'涵予',text:'我把所有人的修订记录整理成双语注释。表达不是替大家说话，而是让每个人的思考都能被听见。'},
      {speaker:'潼潼',text:'我把最后一页目录放进档案夹。五张卡片各自保存着不同领域的线索，而你们让它们有了彼此连接的理由。'},
      {speaker:'旁白',text:'他们把五张卡片拼成一张星图。没有哪张卡片位于中央，但少了任何一张，图案都会变得不完整。'},
      {speaker:'小灿',text:'下一次，我们还会遇到新的问题吧？'},
      {speaker:'西鸟',text:'那就继续记录，继续验证。'},
      {speaker:'涵予',text:'把问题留给未来，也把这段共同完成的过程留下来。'}
    ], choice:{title:'你想把这张星图命名为什么？',options:[{text:'“未完成的地图”——知识永远可以继续延伸。',impact:'jiacan',flag:'curiosity'},{text:'“共同的坐标”——每个人都是其中的一部分。',impact:'hanyu',flag:'team'},{text:'“修订的星光”——每次改正都让它更清楚。',impact:'dongming',flag:'revision'}]}}
  ];
  let activeSideStory=null, sideStoryLine=0;

  function emptyProgress(){
    return { sceneIndex:0, lineIndex:0, phase:'dialogue', completed:false, ending:'', attempts:[], mistakes:[], storyAnswerMap:{}, bonds:{jiacan:0,dongming:0,hanbai:0,jiaqi:0,hanyu:0,tongtong:0}, choices:[], flags:{}, sideCompleted:[], sideChoices:[] };
  }
  function getAccounts(){ try{return JSON.parse(localStorage.getItem(ACCOUNT_KEY)||'[]');}catch(_){return [];} }
  function saveAccounts(list){ try{localStorage.setItem(ACCOUNT_KEY,JSON.stringify(list));return true;}catch(_){toast('浏览器未能保存档案，请检查存储权限。');return false;} }
  function makeId(){return 'p_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);}
  async function digest(value){
    if(window.crypto?.subtle && window.isSecureContext){
      const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
      return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('');
    }
    let h=2166136261; for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);} return 'local-'+(h>>>0).toString(16);
  }
  let profile=null, authMode='login', toastTimer=null, practiceTopic='all', activePractice=null;
  function toast(msg){const el=$('toast');el.textContent=t(msg);el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);}
  function normalizeProgress(p){
    const base=emptyProgress(); if(!p)return base;
    const normalized={...base,...p,bonds:{...base.bonds,...(p.bonds||{})},flags:{...(p.flags||{})},sideCompleted:Array.isArray(p.sideCompleted)?p.sideCompleted:[],sideChoices:Array.isArray(p.sideChoices)?p.sideChoices:[],storyAnswerMap:{...(p.storyAnswerMap||{})},attempts:Array.isArray(p.attempts)?p.attempts:[],mistakes:Array.isArray(p.mistakes)?p.mistakes:[],choices:Array.isArray(p.choices)?p.choices:[]};
    // v1.2 ended after the original six scenes. Let completed legacy saves continue
    // directly into the newly added chapter 06 instead of trapping them on the old ending.
    if(p.completed===true && Number(p.sceneIndex||0)<6){normalized.completed=false;normalized.ending='';normalized.sceneIndex=6;normalized.lineIndex=0;normalized.phase='dialogue';normalized.lastStoryResult=null;}
    return normalized;
  }
  function saveProfile(){
    if(!profile)return; const accounts=getAccounts(); const index=accounts.findIndex(a=>a.id===profile.id);
    if(index<0)return; accounts[index]=profile; saveAccounts(accounts);
  }
  function currentProgress(){return normalizeProgress(profile?.progress);}
  function showAuth(){ stopSpeech(); $('start-screen').classList.add('hidden'); $('game-screen').classList.add('hidden'); $('auth-screen').classList.remove('hidden'); $('player-pass').value=''; }
  function showGame(){ $('start-screen').classList.add('hidden'); $('auth-screen').classList.add('hidden'); $('game-screen').classList.remove('hidden'); $('player-pass').value=''; renderAll(); navigate('home'); }
  function setAuthMode(mode){
    authMode=mode; const register=mode==='register';
    $('auth-eyebrow').textContent=t(register?'CREATE YOUR PLAYER FILE':'YOUR STORY STARTS HERE');
    $('auth-title').textContent=register?t('创建新档案'):t('欢迎回来');
    $('auth-subtitle').textContent=register?t('设置一个游戏昵称和专用口令。'):t('登录本地游戏档案，继续你的冬日篇章。');
    $('auth-submit').innerHTML=(register?t('创建并进入'):t('进入档案'))+' <span>→</span>';
    $('auth-switch').innerHTML=register?t('已经有档案？')+' <button type="button" id="switch-auth">'+t('返回登录')+'</button>':t('还没有档案？')+' <button type="button" id="switch-auth">'+t('创建新档案')+'</button>';
    $('player-pass').autocomplete=register?'new-password':'current-password';
  }
  $('auth-switch').addEventListener('click',e=>{if(e.target.closest('#switch-auth'))setAuthMode(authMode==='register'?'login':'register');});
  $('auth-form').addEventListener('submit',async e=>{
    e.preventDefault();
    if(musicEnabled) startBackgroundMusic();
    const username=$('player-name').value.trim(); const password=$('player-pass').value;
    if(username.length<2){toast('昵称至少需要 2 个字符。');return;}
    if(password.length<6){toast('游戏口令至少需要 6 个字符。');return;}
    const accounts=getAccounts(); const key=username.toLocaleLowerCase();
    const existing=accounts.find(a=>a.username.toLocaleLowerCase()===key);
    const submit=$('auth-submit'); submit.disabled=true; submit.textContent=t('正在打开档案…');
    try{
      const passHash=await digest(password+'|winter-echoes-local');
      if(authMode==='register'){
        if(existing){toast('这个昵称已经创建过档案，请直接登录。');return;}
        profile={id:makeId(),username,passHash,createdAt:new Date().toISOString(),progress:emptyProgress()};
        accounts.push(profile); saveAccounts(accounts); sessionStorage.setItem(SESSION_KEY,profile.id); showGame(); toast('档案创建成功，故事开始了。');
      }else{
        if(!existing || existing.passHash!==passHash){toast('昵称或游戏口令不正确。');return;}
        profile=existing; profile.progress=normalizeProgress(profile.progress); sessionStorage.setItem(SESSION_KEY,profile.id); saveProfile(); showGame(); toast(t('欢迎回来，')+profile.username+(currentLanguage==='en'?'!':'。'));
      }
    } finally {submit.disabled=false;submit.innerHTML=(authMode==='register'?t('创建并进入'):t('进入档案'))+' <span>→</span>';}
  });
  function trySession(){const id=sessionStorage.getItem(SESSION_KEY);if(!id)return;const found=getAccounts().find(a=>a.id===id);if(found){profile=found;profile.progress=normalizeProgress(profile.progress);showGame();}}

  function navigate(view){
    if(view!=='story'){
      stopSpeech();
      if(activeSideStory){$('side-story-modal').classList.add('hidden');activeSideStory=null;}
    }
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active-view'));
    $('view-'+view)?.classList.add('active-view');
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
    if(view==='home')renderHome(); if(view==='story')renderStory(); if(view==='atlas')renderAtlas(); if(view==='characters')renderCharacters(); if(view==='records')renderRecords();
    window.scrollTo(0,0);
  }
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
  $('start-game-button').addEventListener('click',()=>{
    // Calling play() directly inside this click also satisfies iOS/Safari's user-gesture rule
    // when automatic playback was rejected on initial page load.
    if(musicEnabled) startBackgroundMusic();
    if(profile){showGame();}else{setAuthMode('login');showAuth();}
  });
  $('splash-music-toggle').addEventListener('click',()=>{
    musicEnabled=!musicEnabled;
    localStorage.setItem(MUSIC_KEY,String(musicEnabled));
    updateMusicButton();
    if(musicEnabled){startBackgroundMusic();}else{stopBackgroundMusic();}
  });
  $('continue-story').addEventListener('click',()=>navigate('story'));
  $('user-menu').addEventListener('click',()=>toast(t('当前玩家档案：')+(profile?.username||t('玩家'))));
  $('logout-button').addEventListener('click',()=>{stopSpeech();saveProfile();sessionStorage.removeItem(SESSION_KEY);profile=null;setAuthMode('login');showAuth();});
  $('sound-button').addEventListener('click',()=>{document.body.classList.toggle('soft-effects');const enabled=!document.body.classList.contains('soft-effects');$('sound-button').setAttribute('aria-pressed',String(enabled));toast(enabled?'动态雪景已开启。':'动态雪景已关闭。');});
  $('music-button').addEventListener('click',()=>{
    musicEnabled = !musicEnabled;
    localStorage.setItem(MUSIC_KEY, String(musicEnabled));
    updateMusicButton();
    if(musicEnabled){startBackgroundMusic();toast('背景音乐已开启，将按 2 → 1 的顺序循环播放。');}
    else{stopBackgroundMusic();toast('背景音乐已关闭。');}
  });
  // For restored sessions, let the first story-screen images start before music
  // competes for bandwidth. If Safari rejects the delayed play(), a later tap retries.
  document.addEventListener('pointerdown',(event)=>{
    const musicControl = event.target.closest?.('#splash-music-toggle, #music-button');
    if(musicControl || !musicEnabled || musicStarted) return;
    const enteringStory = event.target.closest?.('#continue-story, [data-view="story"]');
    if(enteringStory){
      window.setTimeout(()=>{if(musicEnabled && !musicStarted) startBackgroundMusic();},900);
    }else{
      startBackgroundMusic();
    }
  },{passive:true});

  function stats(){const p=currentProgress();const answered=p.attempts.length;const correct=p.attempts.filter(a=>a.correct).length;const bonds=Object.values(p.bonds).reduce((a,b)=>a+b,0);const storyCount=Object.keys(p.storyAnswerMap).length;const storyCorrect=Object.values(p.storyAnswerMap).filter(Boolean).length;return {answered,correct,accuracy:answered?Math.round(correct/answered*100):0,bonds,storyCount,storyCorrect,points:correct*10};}
  function renderAll(){
    if(!profile)return; const name=profile.username; $('user-label').textContent=name; $('user-avatar').textContent=name.slice(0,1).toUpperCase(); $('profile-name').textContent=name; $('profile-avatar').textContent=name.slice(0,1).toUpperCase(); $('welcome-name').textContent=name;
    renderHome();
  }
  function renderHome({skipSideStories=false}={}){
    if(!profile)return;const p=currentProgress(),s=stats();$('stat-score').textContent=s.points;$('stat-correct').textContent=s.answered?s.accuracy+'%':'—';$('home-points').textContent=s.points;$('home-accuracy').textContent=s.answered?s.accuracy+'%':'—';$('home-bonds').textContent=s.bonds;
    const percent=p.completed?100:Math.round((p.sceneIndex+(p.lineIndex/(scenes[Math.min(p.sceneIndex,scenes.length-1)]?.lines.length||1)))/scenes.length*100);
    $('story-percent').textContent=percent+'%';$('story-progress-bar').style.width=percent+'%';
    const subjects=$('home-subjects');
    if(subjects){
      subjects.innerHTML=[['📐','数学','椭圆 · 概率 · 几何'],['⚛','物理','运动 · 力学 · 电磁'],['⚗','化学','反应原理 · 结构'],['🧬','生物','细胞 · 稳态 · 遗传'],['A','英语','词汇 · 语法 · 阅读']].map(x=>`<div class="subject-mini"><span>${x[0]}</span><b>${escapeHtml(t(x[1]))}</b><small>${escapeHtml(t(x[2]))}</small></div>`).join('');
    }
    $('continue-story').innerHTML=t(p.completed?'重温故事':'继续故事')+' <span>'+(p.completed?'↻':'→')+'</span>';
    if(!skipSideStories)renderSideStories();
  }
  function renderStory(){
    if(!profile)return;const p=currentProgress();const ending=$('ending-panel');const stage=$('novel-stage');const choicePanel=$('choice-panel');const quizPanel=$('quiz-panel');const footer=document.querySelector('.story-footer');
    if(p.completed){if(activeSpeechOwner==='main')stopSpeech();stage.classList.add('hidden');choicePanel.classList.add('hidden');quizPanel.classList.add('hidden');footer.classList.add('hidden');ending.classList.remove('hidden');renderEnding();renderSideStories();return;}
    ending.classList.add('hidden');stage.classList.remove('hidden');footer.classList.remove('hidden');
    const scene=localizedScene(Math.min(p.sceneIndex,scenes.length-1));
    $('story-eyebrow').textContent=scene.chapter;$('story-title').textContent=scene.title;$('story-subtitle').textContent=scene.subtitle;$('top-chapter').textContent=scene.chapter;
    $('story-chapter-count').textContent=String(p.sceneIndex+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0');$('chapter-progress').style.width=((p.sceneIndex+1)/scenes.length*100)+'%';$('scene-location').textContent=scene.location;
    const phase=p.phase||'dialogue';
    // Keep a character on stage during dialogue, decisions, quizzes and answer feedback.
    // A narration line inherits the most recently speaking character; every chapter
    // also defines a fallback so the stage can never become an empty dark panel.
    const visibleLine=scene.lines[Math.min(p.lineIndex,scene.lines.length-1)];
    const lastSpeakingLine=scene.lines.slice(0,Math.min(p.lineIndex+1,scene.lines.length)).reverse().find(item=>item.char && charById[item.char]);
    const visibleCharacterId=(visibleLine?.char && charById[visibleLine.char])?visibleLine.char:(lastSpeakingLine?.char || scene.character || 'jiacan');
    const visibleCharacter=localizedCharacter(charById[visibleCharacterId] || characters[0]);
    const art=$('scene-character');
    stage.dataset.scene=scene.bg||'winter';
    loadSceneBackground(scene.bg||'winter');
    art.classList.remove('hidden');
    setSceneCharacter(visibleCharacter);
    warmNextStoryAssets(scene,p);
    if(phase==='dialogue'){
      $('dialogue-panel').classList.remove('hidden');choicePanel.classList.add('hidden');quizPanel.classList.add('hidden');
      const line=visibleLine;$('dialogue-speaker').textContent=line.speaker;$('dialogue-text').textContent=line.text;
      updateDialogueActionButtons();
      speakDialogueLine(line,`main:${p.sceneIndex}:${p.lineIndex}`,'main',advanceMainLine);
    }else{
      if(activeSpeechOwner==='main')stopSpeech();
      if(phase==='quiz'||phase==='feedback'){
        $('dialogue-panel').classList.add('hidden');choicePanel.classList.add('hidden');quizPanel.classList.remove('hidden');renderStoryQuiz(scene,phase);
      }else if(phase==='choice'){
        $('dialogue-panel').classList.add('hidden');quizPanel.classList.add('hidden');choicePanel.classList.remove('hidden');renderChoices(scene);
      }
    }
    // Story dialogue advances frequently. Do not rebuild the six side-story cards
    // (and their portrait images) for every line; refresh them only at chapter entry.
    renderHome({skipSideStories:true});
    if(p.lineIndex===0)renderSideStories();
  }
  function renderStoryQuiz(scene,phase){
    const q=localizedQuestion(scene.quizId);$('quiz-topic').textContent=t(q.label);$('quiz-progress-fill').style.width=(Math.min(100,(Object.keys(currentProgress().storyAnswerMap).length+1)/Math.max(1,scenes.filter(x=>x.quizId).length)*100))+'%';$('quiz-question').textContent=q.title;$('quiz-context').textContent=q.context;
    const p=currentProgress(); const last=p.lastStoryResult;
    $('quiz-options').innerHTML=q.options.map((op,i)=>`<button class="quiz-option" data-answer="${i}" ${phase==='feedback'?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${escapeHtml(op)}</button>`).join('');
    document.querySelectorAll('#quiz-options [data-answer]').forEach(btn=>btn.addEventListener('click',()=>answerStory(q,Number(btn.dataset.answer))));
    if(phase==='feedback'&&last){$('quiz-feedback').classList.remove('hidden');const good=last.correct;$('feedback-title').textContent=t(good?'回答正确 · 线索已归档':'还差一点 · 一起复盘');$('feedback-title').classList.toggle('wrong-title',!good);$('feedback-text').textContent=q.explanation;$('feedback-link').href=q.url;$('quiz-continue').innerHTML=t(currentProgress().sceneIndex===scenes.length-1?'查看结局':'继续剧情')+' <span>→</span>';$('quiz-options').querySelectorAll('[data-answer]').forEach(btn=>{const n=Number(btn.dataset.answer);if(n===q.correct)btn.classList.add('correct');else if(n===last.selected&&!good)btn.classList.add('wrong');});}
    else{$('quiz-feedback').classList.add('hidden');}
  }
  function answerStory(q,selected){
    const p=currentProgress();const correct=selected===q.correct;p.attempts.push({qid:q.id,correct,selected,mode:'story',time:new Date().toISOString()});if(!correct)p.mistakes.unshift({qid:q.id,selected,mode:'story',time:new Date().toISOString()});p.storyAnswerMap[q.id]=correct;p.lastStoryResult={qid:q.id,correct,selected};p.phase='feedback';profile.progress=p;saveProfile();renderStory();renderRecords();
  }
  function renderChoices(scene){
    $('choice-title').textContent=scene.choice.title;$('choice-note').textContent=scene.choice.note;
    $('choice-list').innerHTML=scene.choice.options.map((o,i)=>`<button class="choice-button" data-choice="${i}">${escapeHtml(o.text)}</button>`).join('');
    document.querySelectorAll('#choice-list [data-choice]').forEach(btn=>btn.addEventListener('click',()=>chooseStory(scene,Number(btn.dataset.choice))));
  }
  function chooseStory(scene,index){
    const p=currentProgress();const option=scene.choice.options[index];if(option?.impact&&p.bonds[option.impact]!==undefined)p.bonds[option.impact]+=2;if(option?.flag)p.flags[option.flag]=(p.flags[option.flag]||0)+1;p.choices.push({scene:p.sceneIndex,choice:index,impact:option.impact||null,flag:option.flag||null});p.lastStoryResult=null;advanceScene(p);profile.progress=p;saveProfile();renderStory();renderRecords();toast('选择已记录，故事将继续向前。');
  }
  function advanceMainLine(){
    const p=currentProgress();const scene=scenes[p.sceneIndex];if(!scene||p.phase!=='dialogue')return;
    stopSpeech();
    if(p.lineIndex<scene.lines.length-1){p.lineIndex++;profile.progress=p;saveProfile();renderStory();return;}
    if(scene.quizId){p.phase='quiz';}else if(scene.choice){p.phase='choice';}else{advanceScene(p);}profile.progress=p;saveProfile();renderStory();
  }
  $('next-line').addEventListener('click',advanceMainLine);
  $('quiz-continue').addEventListener('click',()=>{const p=currentProgress();const scene=scenes[p.sceneIndex];p.lastStoryResult=null;if(scene.choice)p.phase='choice';else advanceScene(p);profile.progress=p;saveProfile();renderStory();});
  function advanceScene(p){stopSpeech();if(p.sceneIndex<scenes.length-1){p.sceneIndex++;p.lineIndex=0;p.phase='dialogue';}else{p.completed=true;p.phase='ending';const correct=Object.values(p.storyAnswerMap).filter(Boolean).length;const bondTotal=Object.values(p.bonds).reduce((a,b)=>a+b,0);const sideCount=p.sideCompleted.length;const flags=p.flags||{};if(sideCount>=5&&bondTotal>=18&&correct>=6){p.ending='constellation';}else if(correct>=7&&bondTotal>=16&&(flags.evidence||0)+(flags.revision||0)>=3){p.ending='winter-concerto';}else if(bondTotal>=14||sideCount>=3){p.ending='teamwork';}else{p.ending='open-archive';}}}
  function renderEnding(){
    const p=currentProgress();const correct=Object.values(p.storyAnswerMap||{}).filter(Boolean).length;const quizTotal=scenes.filter(x=>x.quizId).length;const bondTotal=Object.values(p.bonds).reduce((a,b)=>a+b,0);const sideCount=(p.sideCompleted||[]).length;
    const pack=localePack();
    let title='未完档案',copy='展演如期开放，但档案里仍有一些问题没有得到充分验证。你们没有把它们藏起来，而是在最后一页留下了待研究清单。或许真正的结局，是愿意承认自己还不知道什么。';
    if(p.ending==='constellation'){title='雪后星图';copy='你们完成了五条个人支线，也在主线中一次次选择保留证据、倾听彼此。展演结束后，潼潼和五位同伴在天台把各自的记录拼成一张星图。它没有唯一的中心，每一条线都通向另一条线。你们决定把这张图留给下一届，也把尚未解答的问题一起交给未来。';}
    else if(p.ending==='winter-concerto'){title='冬日协奏';copy='最后一盏灯亮起时，五个学科的线索终于在同一张展板上连成完整的图。你们认真保留了实验数据、时间线和每一次修订。掌声落下，大家知道这次合作最珍贵的部分，不是没有犯错，而是每个结论都能说明来处。';}
    else if(p.ending==='teamwork'){title='并肩完成';copy='展演有几处内容仍可完善，但你们没有让任何一个人独自承担。有人重新检查公式，有人补上实验依据，有人把讲解稿读了好几遍。潼潼和五位同伴一起把档案交了上去。它不算完美，却诚实地记录了每一步思考。';}
    const translated={
      '未完档案':['Unfinished Archive','未完成のアーカイブ','The exhibition opened on time, but some questions in the archive have not been fully verified. Rather than hiding them, you left a list for future research on the final page. Perhaps the real ending is being willing to admit what you do not yet know.','展示会は予定通り開かれたが、十分に検証されていない問いがまだ残っている。あなたたちはそれを隠さず、最後のページに今後の研究課題を残した。本当の結末は、まだ知らないことを認めることなのかもしれない。'],
      '雪后星图':['Star Map After Snow','雪上がりの星図','You completed all five personal routes and repeatedly chose to preserve evidence and listen to one another. After the exhibition, Tongtong and the five companions joined their records into a star map on the rooftop. It has no single center; every line leads to another. You decide to leave it for the next class, along with the unanswered questions.','五人の個別ルートを完了し、証拠を残し、互いの声を聞く選択を重ねた。展示会の後、Tongtongと五人の仲間は屋上でそれぞれの記録を星図につないだ。中心は一つではなく、すべての線が別の線へ続いている。この図と未解決の問いを次の世代に残すことにした。'],
      '冬日协奏':['Winter Concerto','冬の協奏曲','As the final light comes on, clues from five fields connect on one display board. You carefully preserved the experiment data, timeline and every revision. The most valuable part of the collaboration was not that no one made mistakes, but that every conclusion could explain where it came from.','最後の灯りがともると、五つの分野の手がかりが一枚の展示パネルでつながった。実験データ、年表、すべての修正を丁寧に残した。協力の最も価値ある点は、誰も間違えなかったことではなく、すべての結論の根拠を説明できることだった。'],
      '并肩完成':['Completed Together','力を合わせて完成','Some parts of the exhibition could still be improved, but you did not leave anyone to carry the burden alone. Someone checked the formulas, someone added experimental evidence, and someone reviewed the script again and again. Tongtong and the five companions submitted the archive together. It was not perfect, but it honestly recorded every step of the thinking process.','展示には改善できる部分も残っていたが、誰か一人に責任を押しつけなかった。公式を確認する人、実験の根拠を補う人、原稿を何度も読み直す人がいた。Tongtongと五人の仲間は一緒にアーカイブを提出した。完璧ではないが、考えた過程を正直に記録している。']
    };
    if(pack&&translated[title]){const item=translated[title];title=item[currentLanguage==='en'?0:1];copy=item[currentLanguage==='en'?2:3];}
    $('ending-title').textContent=title;$('ending-copy').textContent=copy;$('ending-stats').innerHTML=`<span>${t('知识')}　${correct} / ${quizTotal}</span><span>${t('团队')}　${bondTotal}</span><span>${t('支线故事')}　${sideCount} / ${sideStories.length}</span>`;
  }
  $('ending-home').addEventListener('click',()=>navigate('home'));
  $('ending-replay').addEventListener('click',()=>{stopSpeech();const p=currentProgress();p.sceneIndex=0;p.lineIndex=0;p.phase='dialogue';p.completed=false;p.ending='';p.storyAnswerMap={};p.lastStoryResult=null;p.bonds={jiacan:0,dongming:0,hanbai:0,jiaqi:0,hanyu:0,tongtong:0};p.choices=[];p.flags={};p.sideCompleted=[];p.sideChoices=[];profile.progress=p;saveProfile();navigate('story');});
  $('restart-story').addEventListener('click',()=>{stopSpeech();const p=currentProgress();p.lineIndex=0;p.phase='dialogue';p.lastStoryResult=null;if(p.completed){p.sceneIndex=0;p.completed=false;p.ending='';p.storyAnswerMap={};p.bonds={jiacan:0,dongming:0,hanbai:0,jiaqi:0,hanyu:0,tongtong:0};p.choices=[];p.flags={};}profile.progress=p;saveProfile();renderStory();toast('本章已从头开始。');});

  function renderSideStories(){
    if(!profile)return;const p=currentProgress();const grid=$('side-story-grid');if(!grid)return;
    grid.innerHTML=sideStories.map(sourceItem=>{
      const item=localizedSideStory(sourceItem);
      const unlocked=item.requiresAll?(sideStories.filter(x=>!x.requiresAll).every(x=>p.sideCompleted.includes(x.id))):(p.sceneIndex>=item.unlockAt||p.completed);
      const done=p.sideCompleted.includes(item.id);const cls=done?'completed':unlocked?'unlocked':'locked';
      const char=localizedCharacter(charById[item.char]);
      return `<article class="side-story-card ${cls}"><div class="side-card-art"><img src="${char.image}" alt="${char.name}" loading="lazy"/></div><div class="side-card-copy"><div class="side-card-meta"><span>${escapeHtml(item.subtitle)}</span><b>${escapeHtml(t(done?'已完成':unlocked?'已解锁':'尚未解锁'))}</b></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p><div class="side-card-knowledge"><span>${t('KNOWLEDGE NOTE')}</span>${escapeHtml(item.knowledge)}</div><button class="button ${done?'button-outline':'button-primary'} side-open" data-side-story="${item.id}" ${unlocked?'':'disabled'}>${escapeHtml(t(done?'再次阅读':unlocked?'开始支线':'推进主线解锁'))} <span>→</span></button></div></article>`;
    }).join('');
    grid.querySelectorAll('[data-side-story]').forEach(btn=>btn.addEventListener('click',()=>openSideStory(btn.dataset.sideStory)));
    $('side-story-count').textContent=p.sideCompleted.length+' / '+sideStories.length+' '+t('已完成');
  }
  function openSideStory(id){
    const sourceItem=sideStories.find(x=>x.id===id);if(!sourceItem)return;const item=localizedSideStory(sourceItem);const p=currentProgress();const unlocked=item.requiresAll?sideStories.filter(x=>!x.requiresAll).every(x=>p.sideCompleted.includes(x.id)):(p.sceneIndex>=item.unlockAt||p.completed);if(!unlocked){toast('继续推进主线，解锁这段支线。');return;}
    stopSpeech();activeSideStory=item;sideStoryLine=0;$('side-story-modal').classList.remove('hidden');$('side-story-modal').dataset.phase='dialogue';renderSideStoryLine();
  }
  function renderSideStoryLine(){
    if(!activeSideStory)return;$('side-story-modal').dataset.phase='dialogue';const item=activeSideStory;const line=item.lines[sideStoryLine];const char=localizedCharacter(charById[item.char]);$('side-story-eyebrow').textContent=item.subtitle;$('side-story-title').textContent=item.title;$('side-story-summary').textContent=item.summary;$('side-story-image').src=char.image;$('side-story-image').alt=char.name+' · '+t('角色立绘');$('side-story-speaker').textContent=line.speaker;$('side-story-text').textContent=line.text;$('side-story-knowledge').textContent=item.knowledge;
    $('side-story-dialogue').classList.remove('hidden');$('side-story-choice').classList.add('hidden');updateDialogueActionButtons();
    speakDialogueLine(line,`side:${item.id}:${sideStoryLine}`,'side',advanceSideStoryLine);
  }
  function advanceSideStoryLine(){
    if(!activeSideStory||$('side-story-modal').classList.contains('hidden'))return;
    stopSpeech();
    if(sideStoryLine<activeSideStory.lines.length-1){sideStoryLine++;renderSideStoryLine();return;}
    $('side-story-modal').dataset.phase='choice';renderSideStoryChoice();
  }
  function renderSideStoryChoice(){
    if(!activeSideStory)return;const item=activeSideStory;$('side-story-dialogue').classList.add('hidden');$('side-story-choice').classList.remove('hidden');$('side-story-choice-title').textContent=item.choice.title;$('side-story-choice-list').innerHTML=item.choice.options.map((o,i)=>`<button class="choice-button" data-side-choice="${i}">${escapeHtml(o.text)}</button>`).join('');$('side-story-choice-list').querySelectorAll('[data-side-choice]').forEach(btn=>btn.addEventListener('click',()=>finishSideStory(Number(btn.dataset.sideChoice))));
  }
  function finishSideStory(index){
    if(!activeSideStory)return;stopSpeech();const item=activeSideStory;const option=item.choice.options[index];const p=currentProgress();const firstCompletion=!p.sideCompleted.includes(item.id);if(firstCompletion&&option?.impact&&p.bonds[option.impact]!==undefined)p.bonds[option.impact]+=3;if(firstCompletion&&option?.flag)p.flags[option.flag]=(p.flags[option.flag]||0)+1;if(firstCompletion)p.sideCompleted.push(item.id);p.sideChoices.push({id:item.id,choice:index,impact:option?.impact||null,flag:option?.flag||null,time:new Date().toISOString()});profile.progress=p;saveProfile();$('side-story-modal').classList.add('hidden');activeSideStory=null;renderSideStories();renderHome();renderRecords();if(document.getElementById('view-story')?.classList.contains('active-view'))renderStory();toast('支线完成：获得团队默契与特别档案。');
  }
  $('side-story-next').addEventListener('click',advanceSideStoryLine);
  function closeSideStory(){stopSpeech();$('side-story-modal').classList.add('hidden');activeSideStory=null;if(document.getElementById('view-story')?.classList.contains('active-view'))renderStory();}
  $('side-story-close').addEventListener('click',closeSideStory);
  $('side-story-modal').addEventListener('click',e=>{if(e.target.dataset.closeSideStory)closeSideStory();});

  const atlasItems=[
    {id:'ellipse-a',topic:'math',subject:'MATHEMATICS',name:'椭圆：定义与标准方程',desc:'由到两个定点距离之和为常数的条件定义椭圆，并掌握焦点在不同坐标轴上的标准方程。',icon:'◌',url:questionById['math-ellipse-c'].url,qid:'math-ellipse-c'},
    {id:'ellipse-e',topic:'math',subject:'MATHEMATICS',name:'椭圆：基本量与离心率',desc:'理解 a、b、c 的几何意义，熟练使用 c² = a² − b² 与 e = c/a。',icon:'⌖',url:questionById['math-ellipse-e'].url,qid:'math-ellipse-e'},
    {id:'ellipse-property',topic:'math',subject:'MATHEMATICS',name:'椭圆：几何性质',desc:'整理范围、对称性、顶点、准线、参数方程与焦半径等常用结论。',icon:'◇',url:questionById['math-ellipse-standard'].url,qid:'math-ellipse-standard'},
    {id:'kinematics',topic:'physics',subject:'PHYSICS',name:'运动学图像',desc:'从 x-t 与 v-t 图像读取斜率、面积，理解速度、加速度和位移之间的关系。',icon:'∿',url:questionById['physics-vt'].url,qid:'physics-vt'},
    {id:'newton',topic:'physics',subject:'PHYSICS',name:'牛顿运动定律',desc:'掌握惯性定律、F合 = ma，以及作用力与反作用力的不同作用对象。',icon:'↗',url:questionById['physics-newton'].url,qid:'physics-newton'},
    {id:'rate',topic:'chemistry',subject:'CHEMISTRY',name:'化学反应速率',desc:'理解 v = Δc/Δt、化学计量数关系，以及浓度、温度、压强和催化剂的影响。',icon:'⚗',url:questionById['chem-catalyst'].url,qid:'chem-catalyst'},
    {id:'catalyst',topic:'chemistry',subject:'CHEMISTRY',name:'催化剂与活化能',desc:'从反应历程和活化能理解催化剂的作用，不混淆速率变化与反应焓变。',icon:'⌁',url:questionById['chem-temp'].url,qid:'chem-temp'},
    {id:'organelles',topic:'biology',subject:'BIOLOGY',name:'细胞器的分工',desc:'对应线粒体、叶绿体、核糖体、内质网、高尔基体、溶酶体等结构与功能。',icon:'◎',url:questionById['bio-ribosome'].url,qid:'bio-ribosome'},
    {id:'membrane',topic:'biology',subject:'BIOLOGY',name:'细胞膜与细胞结构',desc:'流动镶嵌模型以磷脂双分子层为基本支架，细胞膜参与分隔、交换和信息交流。',icon:'◍',url:questionById['bio-mito'].url,qid:'bio-mito'},
    {id:'homeostasis',topic:'biology',subject:'BIOLOGY',name:'内环境与稳态',desc:'细胞外液构成内环境；内环境成分和理化性质保持相对稳定是正常生命活动的条件。',icon:'⟲',url:questionById['bio-homeostasis'].url,qid:'bio-homeostasis'},
    {id:'tenses',topic:'english',subject:'ENGLISH',name:'英语主要时态',desc:'辨析一般现在、一般过去、一般将来、现在进行、现在完成与过去完成时。',icon:'A',url:questionById['english-perfect'].url,qid:'english-perfect'},
    {id:'passive',topic:'english',subject:'ENGLISH',name:'被动语态',desc:'掌握 be + 过去分词的基本结构，时态变化主要体现在 be 动词上。',icon:'✎',url:questionById['english-passive'].url,qid:'english-passive'},
    {id:'chinese',topic:'chinese',subject:'CHINESE',name:'文言文、阅读与写作',desc:'覆盖常见实词虚词、句式翻译、现代文阅读、议论文结构与名句梳理。',icon:'文',url:'https://tongtong20260127-stack.github.io/chinese/classical/words/',qid:'chinese-context'},
    {id:'history',topic:'history',subject:'HISTORY',name:'中国史与世界史',desc:'按中国古代史、中国近现代史和世界史建立时空线索，关注制度、经济与思想文化。',icon:'⌛',url:'https://tongtong20260127-stack.github.io/history/ancient/institutions/',qid:'history-selection'},
    {id:'geography',topic:'geography',subject:'GEOGRAPHY',name:'自然、人文与区域地理',desc:'从地球运动、大气、水与地貌，到人口城市、产业和区域发展，建立综合思维。',icon:'🌐',url:'https://tongtong20260127-stack.github.io/geography/physical/earth-atmosphere/',qid:'geography-rotation'},
    {id:'politics',topic:'politics',subject:'POLITICS',name:'经济、政治与哲学',desc:'包含市场经济、人民当家作主、文化自信，以及唯物论与辩证法提要。',icon:'⚖',url:'https://tongtong20260127-stack.github.io/politics/'}
  ];
  const subjectColor={math:'math',physics:'physics',chemistry:'chemistry',biology:'biology',english:'english'};
  let currentAtlasFilter='all';
  function renderAtlas(filter=currentAtlasFilter){
    currentAtlasFilter=filter;document.querySelectorAll('#atlas-filters [data-filter]').forEach(el=>el.classList.toggle('active',el.dataset.filter===filter));
    $('atlas-grid').innerHTML=atlasItems.filter(item=>filter==='all'||item.topic===filter).map(source=>{const loc=localePack()?.atlas?.[source.id]||source;return `<article class="atlas-card"><div class="atlas-card-top"><span class="atlas-card-icon">${source.icon}</span><span class="atlas-card-subject">${t(source.subject)}</span></div><h3>${escapeHtml(loc.name)}</h3><p>${escapeHtml(loc.desc)}</p><div class="atlas-card-bottom"><a href="${source.url}" target="_blank" rel="noopener">${t('查看原笔记 ↗')}</a>${source.qid?`<button data-practice="${source.qid}">${t('快速练习 →')}</button>`:`<span class="reference-chip">${t('主题导览')}</span>`}</div></article>`;}).join('');
    $('atlas-total-count').textContent=atlasItems.length;
    document.querySelectorAll('[data-practice]').forEach(btn=>btn.addEventListener('click',()=>startPractice(btn.dataset.practice)));
  }
  $('atlas-filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;document.querySelectorAll('.filter-chip').forEach(c=>c.classList.toggle('active',c.dataset.filter===b.dataset.filter));renderAtlas(b.dataset.filter);});
  function renderCharacters(){
    $('character-grid').innerHTML=characters.map(source=>{const c=localizedCharacter(source);return `<article class="character-card"><div class="character-art"><img src="${c.image}" alt="${escapeHtml(c.name)}" loading="lazy"/></div><div class="character-info"><span class="role">${escapeHtml(c.role)}</span><h3>${escapeHtml(c.name)}</h3><p>${escapeHtml(c.short)}</p><div class="character-stat"><span>${t('擅长领域')}</span><b>${escapeHtml(c.stat)}</b></div></div></article>`;}).join('');
  }
  function renderRecords(){
    if(!profile)return;const p=currentProgress(),s=stats();$('record-answered').textContent=s.answered;$('record-correct').textContent=s.correct;$('record-points').textContent=s.points;$('record-bonds').textContent=s.bonds;$('mistake-count').textContent=p.mistakes.length+' '+t('ITEMS');
    if(!p.mistakes.length){$('mistake-list').innerHTML=`<p class="empty-state">${escapeHtml(t('目前没有错题。完成故事挑战或快速练习后，这里会保存需要复习的内容。'))}</p>`;}
    else{$('mistake-list').innerHTML=p.mistakes.slice(0,12).map((m,i)=>{const q=localizedQuestion(m.qid);if(!q)return '';return `<div class="mistake-item"><strong>${escapeHtml(q.label)} · ${escapeHtml(q.title)}</strong><p>${escapeHtml(t('正确答案：'))}${escapeHtml(q.options[q.correct])}</p><button data-review="${q.id}">${escapeHtml(t('重新练习 ↗'))}</button></div>`;}).join('');document.querySelectorAll('[data-review]').forEach(b=>b.addEventListener('click',()=>startPractice(b.dataset.review)));}
    $('bond-list').innerHTML=characters.map(source=>{const c=localizedCharacter(source);return `<div class="bond-row"><span class="bond-name">${escapeHtml(c.name)}</span><div class="bond-track"><i style="width:${Math.min(100,(p.bonds[c.id]||0)*25)}%"></i></div><span class="bond-value">${p.bonds[c.id]||0}</span></div>`;}).join('');
  }
  function startPractice(qid,preserve=false){
    const q=localizedQuestion(qid);if(!q)return;const prior=activePractice;activePractice=preserve&&prior?.qid===q.id?{...prior}:{qid:q.id,topic:q.topic};
    $('practice-topic').textContent=t(q.label);$('practice-title').textContent=t('快速练习');$('practice-context').textContent=q.context;$('practice-options').classList.remove('hidden');$('practice-options').innerHTML=q.options.map((op,i)=>`<button class="quiz-option" data-practice-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${escapeHtml(op)}</button>`).join('');
    $('practice-feedback').classList.toggle('hidden',activePractice.selected===undefined);
    document.querySelectorAll('[data-practice-answer]').forEach(btn=>btn.addEventListener('click',()=>answerPractice(q,Number(btn.dataset.practiceAnswer))));
    if(activePractice.selected!==undefined){const selected=activePractice.selected,correct=activePractice.correct; $('practice-options').querySelectorAll('button').forEach(btn=>{btn.disabled=true;const i=Number(btn.dataset.practiceAnswer);if(i===q.correct)btn.classList.add('correct');else if(i===selected&&!correct)btn.classList.add('wrong');});$('practice-feedback-title').textContent=t(correct?'回答正确':'再复习一次');$('practice-feedback-title').classList.toggle('wrong-title',!correct);$('practice-feedback-text').textContent=q.explanation;}
    $('practice-feedback-link').href=q.url;$('practice-modal').classList.remove('hidden');
  }
  function answerPractice(q,selected){
    const p=currentProgress();const correct=selected===q.correct;activePractice={qid:q.id,topic:q.topic,selected,correct};p.attempts.push({qid:q.id,correct,selected,mode:'practice',time:new Date().toISOString()});if(!correct)p.mistakes.unshift({qid:q.id,selected,mode:'practice',time:new Date().toISOString()});profile.progress=p;saveProfile();
    $('practice-options').querySelectorAll('button').forEach(btn=>{btn.disabled=true;const i=Number(btn.dataset.practiceAnswer);if(i===q.correct)btn.classList.add('correct');else if(i===selected&&!correct)btn.classList.add('wrong');});$('practice-feedback').classList.remove('hidden');$('practice-feedback-title').textContent=t(correct?'回答正确':'再复习一次');$('practice-feedback-title').classList.toggle('wrong-title',!correct);$('practice-feedback-text').textContent=q.explanation;renderHome();renderRecords();
  }
  function randomPractice(){const pool=activePractice?.topic?questions.filter(q=>q.topic===activePractice.topic):questions;const q=pool[Math.floor(Math.random()*pool.length)];startPractice(q.id);}
  $('practice-close').addEventListener('click',()=>$('practice-modal').classList.add('hidden'));
  $('practice-done').addEventListener('click',()=>$('practice-modal').classList.add('hidden'));
  $('practice-another').addEventListener('click',randomPractice);
  $('practice-modal').addEventListener('click',e=>{if(e.target.dataset.closeModal)$('practice-modal').classList.add('hidden');});

  $('export-records').addEventListener('click',()=>{
    const p=currentProgress();const data={player:profile.username,exportedAt:new Date().toISOString(),progress:p,summary:stats()};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='winter-echoes-study-record.json';a.click();URL.revokeObjectURL(url);toast('学习记录已导出。');
  });
  $('reset-progress').addEventListener('click',()=>{
    if(!confirm(t('确定重置当前玩家的故事进度、答题记录和团队默契吗？此操作无法撤销。')))return;profile.progress=emptyProgress();saveProfile();renderAll();renderRecords();renderStory();toast('本地进度已重置。');
  });
  function setLanguage(language){
    if(!['zh','en','ja'].includes(language))return;
    const sideOpen=!$('side-story-modal').classList.contains('hidden');
    const sideId=activeSideStory?.id||null;
    const sidePhase=$('side-story-modal').dataset.phase||'dialogue';
    const practiceOpen=!$('practice-modal').classList.contains('hidden');
    const practiceQid=activePractice?.qid||null;
    const activeView=document.querySelector('.view.active-view')?.id||'view-home';
    if(language===currentLanguage){
      ['language-select','language-select-start'].forEach(id=>{const el=$(id);if(el)el.value=language;});
      return;
    }

    // Commit the locale first, then synchronously redraw the visible screen.
    // Doing this in the same event turn avoids waiting for the next story/page action.
    stopSpeech();
    currentLanguage=language;
    try{localStorage.setItem(LANGUAGE_KEY,language);}catch(_){/* language still changes for this session */}
    ['language-select','language-select-start'].forEach(id=>{const el=$(id);if(el)el.value=language;});
    refreshSpeechVoices();
    applyStaticLocale();
    updateMusicButton();
    updateSpeechControls('配音待命');

    if(!$('auth-screen').classList.contains('hidden'))setAuthMode(authMode);
    if(profile){
      renderAll(); // refresh player chrome and summary counters
      if(activeView==='view-story')renderStory();
      else if(activeView==='view-atlas')renderAtlas(currentAtlasFilter);
      else if(activeView==='view-characters')renderCharacters();
      else if(activeView==='view-records')renderRecords();
      // The home view was refreshed by renderAll().

      if(sideOpen&&sideId){
        const source=sideStories.find(item=>item.id===sideId);
        if(source){
          activeSideStory=localizedSideStory(source);
          $('side-story-modal').classList.remove('hidden');
          if(sidePhase==='choice'){
            $('side-story-modal').dataset.phase='choice';
            renderSideStoryChoice();
          }else{
            $('side-story-modal').dataset.phase='dialogue';
            renderSideStoryLine();
          }
        }
      }
    }
    if(practiceOpen&&practiceQid)startPractice(practiceQid,true);

    // Apply static chrome last so newly rebuilt elements cannot leave old labels behind.
    applyStaticLocale();
    updateMusicButton();
    // Safari/iPad can paint the native select before the page's DOM update; this
    // second lightweight pass guarantees the selected locale is reflected on screen.
    requestAnimationFrame(()=>{
      if(currentLanguage!==language)return;
      applyStaticLocale();
      updateMusicButton();
    });
  }
  const onLanguageSelected=e=>setLanguage(e.currentTarget.value);
  ['language-select','language-select-start'].forEach(id=>{
    const el=$(id);if(!el)return;
    el.addEventListener('input',onLanguageSelected);
    el.addEventListener('change',onLanguageSelected);
  });
  function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}

  applyStaticLocale();refreshSpeechVoices();renderAtlas('all');renderCharacters();setAuthMode('login');trySession();updateMusicButton();
})();
