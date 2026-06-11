/* =========================================================
   数据配置区：后续改剧情、人物、线索时优先修改这里
   ========================================================= */
const characters = [
  {
    id: "sheppard",
    name: "詹姆斯·谢泼德医生",
    role: "叙述者 / 本村医生",
    unlockAt: 0,
    publicDetail: "小镇医生，冷静记录弗拉尔斯太太离世后的流言与罗杰的异常举动。终局前，他只作为叙述者与见证人出现。"
  },
  {
    id: "caroline",
    name: "卡洛琳·谢泼德",
    role: "医生的姐姐",
    unlockAt: 1,
    publicDetail: "消息灵通、观察力强，常从日常闲谈中捕捉到别人忽略的细节。"
  },
  {
    id: "ferrars",
    name: "弗拉尔斯太太",
    role: "已故富孀",
    unlockAt: 1,
    publicDetail: "长期被传遭人勒索，她的离奇离世成为整起案件的阴影。"
  },
  {
    id: "roger",
    name: "罗杰·艾克罗伊德",
    role: "庄园主人 / 本案死者",
    unlockAt: 2,
    publicDetail: "富有而焦躁的庄园主人，与弗拉尔斯太太关系亲密，案发当晚在书房遇害。"
  },
  {
    id: "parker",
    name: "帕克",
    role: "庄园管家",
    unlockAt: 2,
    publicDetail: "庄园管家，有盗窃前科，因此一度被重点审问。"
  },
  {
    id: "flora",
    name: "弗洛拉·艾克罗伊德",
    role: "罗杰的侄女",
    unlockAt: 3,
    publicDetail: "证词存在前后矛盾，使她在调查早期嫌疑上升。"
  },
  {
    id: "blunt",
    name: "布伦特少校",
    role: "罗杰好友 / 退伍军人",
    unlockAt: 4,
    publicDetail: "案发当晚留宿庄园，气质沉稳，目前暂无明显疑点。"
  },
  {
    id: "poirot",
    name: "赫尔克里·波洛",
    role: "隐居名侦探",
    unlockAt: 5,
    publicDetail: "隐居乡间的名侦探，被卷入案件后开始梳理证词、时间与破绽。"
  }
];

const clues = [
  { id: 1, unlockAt: 0, title: "弗拉尔斯太太死因存疑", content: "弗拉尔斯太太离奇离世，小镇流传她疑似长期被人勒索。" },
  { id: 2, unlockAt: 1, title: "罗杰的焦躁", content: "罗杰与弗拉尔斯太太关系亲密，得知流言后内心焦躁不安，并紧急邀约医生面谈。" },
  { id: 3, unlockAt: 2, title: "密室书房", content: "罗杰在书房遇害，案发现场呈现密室状态。" },
  { id: 4, unlockAt: 2, title: "揭露勒索者的信件", content: "现场留有一封可能揭露勒索者身份的信件。" },
  { id: 5, unlockAt: 3, title: "弗洛拉的矛盾证词", content: "弗洛拉证词前后矛盾，存在撒谎行为。" },
  { id: 6, unlockAt: 4, title: "布伦特留宿庄园", content: "案发当晚布伦特少校留宿庄园，但暂无明显疑点。" },
  { id: 7, unlockAt: 6, title: "帕克并非凶手", content: "帕克有盗窃前科，但审问后可排除其作案嫌疑。" },
  { id: 8, unlockAt: 7, title: "弗洛拉坦白谎言", content: "弗洛拉撒谎是因为偷窃，并非杀人，嫌疑洗清。" },
  { id: 9, unlockAt: 8, title: "书房交谈声", content: "案发时有人听到书房传出两人对话声。" },
  { id: 10, unlockAt: 8, title: "窗边人影", content: "案发时窗边出现可疑人影。" },
  { id: 11, unlockAt: 9, title: "信件被销毁篡改", content: "关键信件部分内容被人为篡改、销毁。" },
  { id: 12, unlockAt: 9, title: "勒索者与凶手关联", content: "调查推断：凶手就是长期勒索弗拉尔斯太太的人。" }
];

const chapters = [
  {
    index: 0,
    label: "序章",
    title: "阴影从一场死亡开始",
    body: "弗拉尔斯太太离奇离世，小镇流传她遭人勒索的传闻。谢泼德医生记录下这阵不安的低语，却没有人知道它会把众人带向罗杰的书房。",
    characterIds: ["sheppard"],
    clueIds: [1]
  },
  {
    index: 1,
    label: "第1章",
    title: "姐姐的流言与紧急邀约",
    body: "姐姐卡洛琳谈论镇上的流言，罗杰随后紧急邀约医生面谈。他与弗拉尔斯太太关系亲密，焦躁的语气让夜晚变得更沉。",
    characterIds: ["caroline", "ferrars"],
    clueIds: [2]
  },
  {
    index: 2,
    label: "第2章",
    title: "书房密室",
    body: "罗杰在密室书房遇害。庄园管家帕克出现在调查视线中，现场那封可能揭露勒索者身份的信件让案件骤然收紧。",
    characterIds: ["roger", "parker"],
    clueIds: [3, 4],
    choices: [
      { label: "先检查书房门锁", feedback: "你把注意力放在密室状态上。提示：密室只是现象，别急着把它当作答案。" },
      { label: "先寻找信件内容", feedback: "你盯住了信件。提示：信件能指向勒索者，但它是否完整仍需确认。" }
    ]
  },
  {
    index: 3,
    label: "第3章",
    title: "弗洛拉的矛盾",
    body: "弗洛拉的证词前后矛盾，嫌疑上升。她似乎隐瞒了某段行动，但隐瞒本身并不等于杀人。",
    characterIds: ["flora"],
    clueIds: [5]
  },
  {
    index: 4,
    label: "第4章",
    title: "少校登场",
    body: "布伦特少校登场，案件陷入僵局。案发当晚他留宿庄园，却暂时没有明显疑点能把他推向中心。",
    characterIds: ["blunt"],
    clueIds: [6]
  },
  {
    index: 5,
    label: "第5章",
    title: "波洛接手",
    body: "隐居的名侦探赫尔克里·波洛接手案件。他并不急于给出结论，而是要求所有人回到事实、时间与证词本身。",
    characterIds: ["poirot"],
    clueIds: [],
    choices: [
      { label: "相信直觉，盯住最可疑的人", feedback: "波洛会提醒你：直觉可作为起点，但不能替代证据。" },
      { label: "整理时间线与证词", feedback: "这是更稳妥的方向。提示：证词之间的不协调，往往比单个疑点更有价值。" }
    ]
  },
  {
    index: 6,
    label: "第6章",
    title: "审问帕克",
    body: "审问管家帕克后，他的盗窃前科被揭开，但案件并未因此结束。已有信息足以排除其作案嫌疑。",
    characterIds: [],
    clueIds: [7]
  },
  {
    index: 7,
    label: "第7章",
    title: "弗洛拉的坦白",
    body: "弗洛拉坦白了自己的谎言。她隐瞒的原因与偷窃有关，并非杀人，因此她的主要嫌疑被洗清。",
    characterIds: [],
    clueIds: [8]
  },
  {
    index: 8,
    label: "第8章",
    title: "声音与人影",
    body: "有人听到书房内传出交谈声，窗边又出现神秘人影。案件像被摆上两枚醒目的棋子，诱导众人看向某个方向。",
    characterIds: [],
    clueIds: [9, 10]
  },
  {
    index: 9,
    label: "第9章",
    title: "被毁的信",
    body: "关键信件部分内容被销毁，波洛推断凶手就是勒索者。真相靠近了，但最后的名字仍被锁在终局之前。",
    characterIds: [],
    clueIds: [11, 12]
  },
  {
    index: 10,
    label: "第10章",
    title: "证词与破绽",
    body: "波洛梳理所有人的证词与破绽。那些看似孤立的疑点逐渐互相咬合，案发夜的轮廓开始浮现。",
    characterIds: [],
    clueIds: [],
    choices: [
      { label: "优先排除外围嫌疑", feedback: "提示：排除法会让范围变窄，但最后仍要解释每一个伪装过的现象。" },
      { label: "优先寻找叙述中的空白", feedback: "提示：空白不一定沉默，有时也藏在过于顺滑的讲述里。" }
    ]
  },
  {
    index: 11,
    label: "第11章",
    title: "所有线索归档",
    body: "所有外围嫌疑人全部排除，线索档案馆已全部解锁。你可以自由翻阅所有线索，然后进入最终推理。",
    characterIds: [],
    clueIds: []
  }
];

const ending = {
  culpritId: "sheppard",
  title: "真凶：詹姆斯·谢泼德医生",
  html: `
    <p><strong>真凶：</strong>詹姆斯·谢泼德医生。</p>
    <p>他就是长期勒索弗拉尔斯太太的人。案发当晚，他杀害罗杰·艾克罗伊德，并通过一系列布置让现场看似处于密室状态。</p>
    <p><strong>作案过程：</strong>谢泼德医生利用自己被信任的身份接近罗杰，在关键时刻行凶；随后伪造书房内仍有人交谈的假象，转移众人对死亡时间与现场状态的判断，并销毁信件中会指向自己的关键内容。</p>
    <p><strong>核心诡计：</strong>作品利用第一人称视角进行叙事欺骗。叙述者本身就是凶手，他在讲述中选择性省略、调整重点，让读者和玩家自然相信记录者处于观察者位置，而非作案者位置。</p>
    <p><strong>复盘重点：</strong>密室、对话人声、窗边人影与被毁信件都是围绕“隐藏真正行动者”搭建的误导。终局回看时，最危险的并不是最可疑的人，而是最被默认可信的人。</p>
  `
};

/* =========================================================
   状态管理：currentChapter 表示已推进到的章节序号
   ========================================================= */
const state = {
  currentChapter: -1,
  unlockedCharacters: new Set(),
  unlockedClues: new Set(),
  finalUnlocked: false,
  answerSubmitted: false
};

/* =========================================================
   DOM 工具
   ========================================================= */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function getCharacter(id) {
  return characters.find((character) => character.id === id);
}

function getClue(id) {
  return clues.find((clue) => clue.id === id);
}

function scrollToSection(id) {
  $(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   主线推进：严格按 chapters 数组线性展示
   ========================================================= */
function startGame() {
  if (state.currentChapter < 0) {
    state.currentChapter = 0;
    unlockChapter(chapters[0]);
    renderAll();
  }
  scrollToSection("#story");
}

function goNextChapter() {
  if (state.currentChapter < 0) {
    startGame();
    return;
  }

  if (state.currentChapter >= chapters.length - 1) {
    state.finalUnlocked = true;
    renderAll();
    scrollToSection("#deduction");
    return;
  }

  state.currentChapter += 1;
  unlockChapter(chapters[state.currentChapter]);
  renderAll();
  scrollToSection("#story");
}

function unlockChapter(chapter) {
  chapter.characterIds.forEach((id) => state.unlockedCharacters.add(id));
  chapter.clueIds.forEach((id) => state.unlockedClues.add(id));

  // 第 11 章要求线索档案馆全部解锁，确保玩家终局前可自由翻阅。
  if (chapter.index === 11) {
    clues.forEach((clue) => state.unlockedClues.add(clue.id));
  }
}

/* =========================================================
   渲染主线剧情
   ========================================================= */
function renderStory() {
  const chapter = chapters[state.currentChapter] || null;
  const nextButton = $("[data-next-chapter]");

  if (!chapter) {
    $("[data-chapter-index]").textContent = "未开始";
    $("[data-progress-text]").textContent = "0 / 12";
    $("[data-progress-bar]").style.width = "0%";
    $("[data-chapter-title]").textContent = "等待开幕";
    $("[data-chapter-body]").textContent = "点击开始游戏后，第一份病例记录将在这里展开。";
    $("[data-unlocked-characters]").textContent = "尚未解锁";
    $("[data-unlocked-clues]").textContent = "尚未解锁";
    $("[data-choice-panel]").hidden = true;
    nextButton.textContent = "开始第一幕";
    return;
  }

  const progress = Math.round(((chapter.index + 1) / chapters.length) * 100);
  $("[data-chapter-index]").textContent = chapter.label;
  $("[data-progress-text]").textContent = `${chapter.index + 1} / ${chapters.length}`;
  $("[data-progress-bar]").style.width = `${progress}%`;
  $("[data-chapter-title]").textContent = chapter.title;
  $("[data-chapter-body]").textContent = chapter.body;

  const unlockedNames = chapter.characterIds.map((id) => getCharacter(id)?.name).filter(Boolean);
  const unlockedClueNames = chapter.clueIds.map((id) => `线索${id}：${getClue(id)?.title}`).filter(Boolean);
  $("[data-unlocked-characters]").textContent = unlockedNames.length ? unlockedNames.join("、") : "本章无新增人物";
  $("[data-unlocked-clues]").textContent = unlockedClueNames.length ? unlockedClueNames.join("；") : chapter.index === 11 ? "线索档案馆全部解锁" : "本章无新增线索";

  renderChoices(chapter);
  nextButton.textContent = chapter.index === chapters.length - 1 ? "进入终局推理" : "下一幕";
}

function renderChoices(chapter) {
  const panel = $("[data-choice-panel]");
  const list = $("[data-choice-list]");
  const feedback = $("[data-choice-feedback]");
  list.innerHTML = "";
  feedback.textContent = "";

  if (!chapter.choices?.length) {
    panel.hidden = true;
    return;
  }

  panel.hidden = false;
  chapter.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => showChoiceFeedback(choice.feedback));
    list.append(button);
  });
}

function showChoiceFeedback(message) {
  $("[data-choice-feedback]").textContent = message;
  const toast = $("[data-toast]");
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("is-visible");
  window.clearTimeout(showChoiceFeedback.timer);
  showChoiceFeedback.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.hidden = true;
  }, 3200);
}

/* =========================================================
   渲染人物图鉴与详情弹窗
   ========================================================= */
function renderCharacters() {
  const grid = $("[data-character-grid]");
  grid.innerHTML = "";

  characters.forEach((character, index) => {
    const unlocked = state.unlockedCharacters.has(character.id);
    const button = document.createElement("button");
    button.className = `character-card reveal is-visible${unlocked ? "" : " is-locked"}`;
    button.type = "button";
    button.disabled = !unlocked;
    button.dataset.initial = unlocked ? character.name.slice(0, 1) : "锁";
    button.innerHTML = `
      <span class="avatar">${unlocked ? character.name.slice(0, 1) : "锁"}</span>
      <span class="character-order">No. ${String(index + 1).padStart(2, "0")}</span>
      <strong>${unlocked ? character.name : "未出场人物"}</strong>
      <span>${unlocked ? character.role : `将在第 ${character.unlockAt === 0 ? "序" : character.unlockAt} 章解锁`}</span>
    `;

    if (unlocked) {
      button.addEventListener("click", () => openCharacterModal(character));
    }

    grid.append(button);
  });
}

function openCharacterModal(character) {
  const modal = $("[data-modal]");
  $("[data-modal-role]").textContent = character.role;
  $("[data-modal-name]").textContent = character.name;
  $("[data-modal-detail]").textContent = character.publicDetail;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-open"));
}

function closeModal() {
  const modal = $("[data-modal]");
  modal.classList.remove("is-open");
  window.setTimeout(() => {
    modal.hidden = true;
  }, 180);
}

/* =========================================================
   渲染线索档案馆
   ========================================================= */
function renderClues() {
  const grid = $("[data-clue-grid]");
  grid.innerHTML = "";
  $("[data-archive-count]").textContent = `已解锁 ${state.unlockedClues.size} / ${clues.length} 条线索`;

  clues.forEach((clue) => {
    const unlocked = state.unlockedClues.has(clue.id);
    const card = document.createElement("article");
    card.className = `clue-card reveal is-visible${unlocked ? "" : " is-locked"}`;
    card.innerHTML = `
      <span class="clue-code">Clue ${String(clue.id).padStart(2, "0")}</span>
      <h3>${unlocked ? clue.title : "未解锁线索"}</h3>
      <p>${unlocked ? clue.content : "继续推进主线剧情后自动归档。"}</p>
    `;
    grid.append(card);
  });
}

/* =========================================================
   终局推理：完成全部章节后开放，提交后展示真相
   ========================================================= */
function renderDeduction() {
  const lock = $("[data-deduction-lock]");
  const form = $("[data-suspect-form]");
  const list = $("[data-suspect-list]");

  lock.hidden = state.finalUnlocked;
  form.hidden = !state.finalUnlocked || state.answerSubmitted;

  if (!state.finalUnlocked || list.childElementCount) return;

  const suspects = characters.filter((character) => character.id !== "ferrars");
  suspects.forEach((suspect) => {
    const label = document.createElement("label");
    label.className = "suspect-option";
    label.innerHTML = `
      <input type="radio" name="suspect" value="${suspect.id}" required>
      <span>
        <strong>${suspect.name}</strong>
        <small>${suspect.role}</small>
      </span>
    `;
    list.append(label);
  });
}

function submitAnswer(event) {
  event.preventDefault();
  const selected = new FormData(event.currentTarget).get("suspect");
  if (!selected) return;

  const chosen = getCharacter(selected);
  const correct = selected === ending.culpritId;
  state.answerSubmitted = true;

  $("[data-suspect-form]").hidden = true;
  const panel = $("[data-truth-panel]");
  const content = $("[data-truth-content]");
  content.innerHTML = `
    <div class="answer-result ${correct ? "is-correct" : "is-wrong"}">
      你的选择：${chosen.name}。${correct ? "推理正确。" : "推理未命中，但真相已经揭开。"}
    </div>
    <h4>${ending.title}</h4>
    ${ending.html}
  `;
  panel.hidden = false;
  requestAnimationFrame(() => panel.classList.add("is-visible"));
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   导航、滚动渐入与全局绑定
   ========================================================= */
function bindNavigation() {
  const menuButton = $("[data-menu-button]");
  const navLinks = $("[data-nav-links]");

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

function observeReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$(".reveal").forEach((item) => observer.observe(item));
}

function bindEvents() {
  $("[data-start-game]").addEventListener("click", startGame);
  $("[data-next-chapter]").addEventListener("click", goNextChapter);
  $("[data-scroll-story]").addEventListener("click", () => scrollToSection("#story"));
  $("[data-suspect-form]").addEventListener("submit", submitAnswer);
  $$("[data-close-modal]").forEach((item) => item.addEventListener("click", closeModal));

  // 关键控制使用事件委托兜底，便于后续重构按钮结构时保持交互稳定。
  document.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.matches("[data-start-game]")) startGame();
    if (target.matches("[data-next-chapter]")) goNextChapter();
    if (target.matches("[data-scroll-story]")) scrollToSection("#story");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("[data-modal]").hidden) closeModal();
  });
}

// 暴露少量调试入口，方便浏览器验收和二次开发时手动推进。
window.ackroydGameStart = startGame;
window.ackroydGameNext = goNextChapter;
window.ackroydGame = {
  startGame,
  goNextChapter,
  getState: () => ({
    currentChapter: state.currentChapter,
    unlockedCharacters: [...state.unlockedCharacters],
    unlockedClues: [...state.unlockedClues],
    finalUnlocked: state.finalUnlocked,
    answerSubmitted: state.answerSubmitted
  })
};

function renderAll() {
  renderStory();
  renderCharacters();
  renderClues();
  renderDeduction();
}

/* =========================================================
   初始化
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  bindNavigation();
  bindEvents();
  renderAll();
  observeReveal();
});
