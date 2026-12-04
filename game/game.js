const schoolData = `
1|開成中学校|東京|男子|72|2/1
2|麻布中学校|東京|男子|68|2/1
3|武蔵中学校|東京|男子|66|2/1
4|駒場東邦中学校|東京|男子|67|2/1
5|海城中学校|東京|男子|66|2/1;2/3
6|早稲田中学校|東京|男子|66|2/1;2/3
7|桜蔭中学校|東京|女子|70|2/1
8|女子学院中学校|東京|女子|68|2/1
9|雙葉中学校|東京|女子|66|2/1
10|豊島岡女子学園中学校|東京|女子|69|2/2;2/3;2/4
11|渋谷教育学園渋谷中学校|東京|共学|69|2/1;2/2;2/5
12|広尾学園中学校|東京|共学|66|2/1;2/1午後;2/2
13|筑波大学附属駒場中学校|東京|男子|75|2/3
14|慶應義塾中等部|東京|共学|70|2/3
15|早稲田実業学校中等部|東京|共学|67|2/1
16|渋谷教育学園幕張中学校|千葉|共学|72|1/22;2/2
17|市川中学校|千葉|共学|67|1/20;2/4
18|東邦大学付属東邦中学校|千葉|共学|65|1/21;2/3
19|昭和学院秀英中学校|千葉|共学|63|1/20;1/22
20|浦和明の星女子中学校|埼玉|女子|67|1/14;2/4
21|栄東中学校|埼玉|共学|66|1/10;1/11;1/12
22|開智中学校|埼玉|共学|62|1/10;1/11;1/12
23|慶應義塾普通部|神奈川|男子|68|2/1
24|聖光学院中学校|神奈川|男子|72|2/2;2/4
25|栄光学園中学校|神奈川|男子|68|2/2
26|浅野中学校|神奈川|男子|66|2/3
27|フェリス女学院中学校|神奈川|女子|67|2/1
28|洗足学園中学校|神奈川|女子|67|2/1;2/2;2/5
29|慶應義塾湘南藤沢中等部|神奈川|共学|68|2/2
30|サレジオ学院中学校|神奈川|男子|63|2/1;2/4
31|青山学院中等部|東京|共学|64|2/2
32|学習院中等科|東京|男子|60|2/2
33|学習院女子中等科|東京|女子|61|2/1
34|吉祥女子中学校|東京|女子|63|2/1;2/2;2/3
35|鷗友学園女子中学校|東京|女子|62|2/1;2/3
36|頌栄女子学院中学校|東京|女子|61|2/1;2/5
37|白百合学園中学校|東京|女子|62|2/2
38|東洋英和女学院中学部|東京|女子|61|2/1;2/3
39|大妻中学校|東京|女子|57|2/1;2/2;2/3
40|共立女子中学校|東京|女子|56|2/1;2/2;2/3
41|普連土学園中学校|東京|女子|57|2/1;2/2;2/4
42|香蘭女学校中等科|東京|女子|58|2/1;2/2
43|田園調布学園中等部|東京|女子|56|2/1;2/2;2/4
44|東京女学館中学校|東京|女子|55|2/1;2/2;2/3
45|三輪田学園中学校|東京|女子|53|2/1;2/2;2/3
46|芝中学校|東京|男子|64|2/1;2/4
47|本郷中学校|東京|男子|63|2/1;2/2;2/5
48|巣鴨中学校|東京|男子|60|2/1;2/2;2/4
49|攻玉社中学校|東京|男子|61|2/1;2/2;2/5
50|世田谷学園中学校|東京|男子|59|2/1;2/2;2/4
51|成城中学校|東京|男子|56|2/1;2/3
52|高輪中学校|東京|男子|56|2/1;2/2;2/4
53|都市大等々力中学校|東京|共学|60|2/1;2/2;2/4
54|東京都市大学付属中学校|東京|男子|61|2/1;2/2;2/4
55|芝浦工業大学附属中学校|東京|共学|56|2/1;2/2
56|広尾学園小石川中学校|東京|共学|63|2/1;2/2;2/3
57|三田国際科学学園中学校|東京|共学|62|2/1;2/2;2/4
58|かえつ有明中学校|東京|共学|54|2/1;2/2;2/3
59|安田学園中学校|東京|共学|52|2/1;2/2;2/4
60|順天中学校|東京|共学|53|2/1;2/2
61|成蹊中学校|東京|共学|57|2/1;2/2
62|明大明治中学校|東京|共学|62|2/2;2/3
63|中央大学附属中学校|東京|共学|60|2/1;2/4
64|法政大学中学校|東京|共学|59|2/1;2/3
65|筑波大学附属中学校|東京|共学|67|2/3
66|専修大学松戸中学校|千葉|共学|59|1/20;1/26;2/3
67|芝浦工業大学柏中学校|千葉|共学|58|1/23;1/27
68|麗澤中学校|千葉|共学|52|1/21;1/25
69|国府台女子学院中学部|千葉|女子|55|1/21;2/5
70|千葉日本大学第一中学校|千葉|共学|50|1/21;1/26
71|八千代松陰中学校|千葉|共学|48|1/20;1/26
72|昭和学院中学校|千葉|共学|47|1/20;1/24
73|二松学舎大学附属柏中学校|千葉|共学|47|1/20;1/25
74|光英VERITAS中学校|千葉|共学|48|1/20;1/25
75|千葉明徳中学校|千葉|共学|45|1/20;1/25
76|淑徳与野中学校|埼玉|女子|61|1/13;1/14;1/26
77|大宮開成中学校|埼玉|共学|58|1/10;1/12;1/14
78|開智所沢中等教育学校|埼玉|共学|58|1/10;1/12;1/15
79|立教新座中学校|埼玉|男子|61|1/25;2/3
80|青山学院大学系属浦和ルーテル学院中学校|埼玉|共学|51|1/10;1/12
81|埼玉栄中学校|埼玉|共学|49|1/10;1/11;1/12
82|城北埼玉中学校|埼玉|男子|52|1/10;1/12
83|西武学園文理中学校|埼玉|共学|51|1/10;1/12
84|昌平中学校|埼玉|共学|49|1/10;1/12
85|星野学園中学校|埼玉|共学|50|1/10;1/12
86|逗子開成中学校|神奈川|男子|62|2/1;2/3;2/5
87|鎌倉学園中学校|神奈川|男子|59|2/1;2/2;2/4
88|中央大学附属横浜中学校|神奈川|共学|61|2/1;2/2
89|法政大学第二中学校|神奈川|共学|61|2/2;2/4
90|日本大学中学校|神奈川|共学|53|2/1;2/2;2/4
91|神奈川大学附属中学校|神奈川|共学|58|2/1;2/2;2/4
92|山手学院中学校|神奈川|共学|56|2/1;2/2;2/4
93|鎌倉女学院中学校|神奈川|女子|57|2/1;2/2;2/3
94|横浜雙葉中学校|神奈川|女子|59|2/1;2/2
95|横浜共立学園中学校|神奈川|女子|58|2/1;2/3
96|湘南白百合学園中学校|神奈川|女子|55|2/1;2/2
97|公文国際学園中等部|神奈川|共学|57|2/1;2/3
98|森村学園中等部|神奈川|共学|55|2/1;2/2;2/4
99|桐蔭学園中等教育学校|神奈川|共学|54|2/1;2/2;2/4
100|関東学院中学校|神奈川|共学|51|2/1;2/2;2/4
`.trim();

const schools = schoolData.split("\n").map(line => {
  const [id, name, pref, type, level, dates] = line.trim().split("|");
  return { id: Number(id), name, pref, type, level: Number(level), dates: dates.split(";"), category: getSchoolCategory(name) };
});
const subjects = [
  { key: "math", name: "算数" },
  { key: "japanese", name: "国語" },
  { key: "science", name: "理科" },
  { key: "social", name: "社会" }
];
const hobbies = {
  none: { name: "なし", bonus: { motivation: 0, stamina: 2, mental: 0, confidence: 0 } },
  swimming: { name: "水泳", bonus: { motivation: 0, stamina: 5, mental: 0, confidence: 0 } },
  soccer: { name: "サッカー", bonus: { motivation: 1, stamina: 4, mental: 0, confidence: 1 } },
  piano: { name: "ピアノ", bonus: { motivation: 1, stamina: 0, mental: 4, confidence: 1 } },
  english: { name: "英会話", bonus: { motivation: 4, stamina: 0, mental: 1, confidence: 1 } },
  calligraphy: { name: "習字", bonus: { motivation: 0, stamina: 0, mental: 5, confidence: 1 } }
};
const eventTemplates = [
  {
    title: "朝勉か夜勉か",
    desc: "今月の勉強時間をどこに作るか、生活リズムを考えて選ぼう。",
    choices: [
      { label: "朝に少し早く起きて勉強", delta: { motivation: [-1, 1], stamina: [0, 3], mental: [-2, 1], confidence: [0, 2] } },
      { label: "夜に集中して勉強", delta: { motivation: [1, 4], stamina: [-3, 0], mental: [-4, -1], confidence: [0, 2] } }
    ]
  },
  {
    title: "土曜日の過ごし方",
    desc: "週末の予定を決めよう。選択によって休息と学習のバランスが変わる。",
    choices: [
      { label: "図書館で勉強", delta: { motivation: [1, 4], stamina: [-3, 0], mental: [-2, 1], confidence: [0, 3] } },
      { label: "公園で体を動かす", delta: { motivation: [0, 3], stamina: [2, 5], mental: [1, 4], confidence: [0, 2] } },
      { label: "家で勉強を進める", delta: { motivation: [1, 4], stamina: [-2, 1], mental: [-3, 0], confidence: [1, 3] } },
      { label: "テレビを見て休む", delta: { motivation: [-1, 2], stamina: [2, 5], mental: [1, 4], confidence: [-1, 1] } }
    ]
  },
  {
    title: "ライバルの頑張りを知る",
    desc: "同じクラスのライバルが新しい目標を立てたらしい。",
    choices: [
      { label: "負けたくない。自分の計画を立て直す", delta: { motivation: [2, 5], stamina: [-3, 0], mental: [-2, 1], confidence: [0, 3] } },
      { label: "気にしすぎず、自分のペースを守る", delta: { motivation: [-1, 2], stamina: [1, 3], mental: [2, 5], confidence: [0, 2] } }
    ]
  },
  {
    title: "模試の結果が思ったより低かった",
    desc: "結果を受け止めて、次の一歩を選ぼう。",
    choices: [
      { label: "落ち込む時間を決めて、気分転換する", delta: { motivation: [-2, 1], stamina: [1, 4], mental: [2, 5], confidence: [-2, 1] } },
      { label: "間違いを分析して、復習計画を作る", delta: { motivation: [1, 4], stamina: [-3, 0], mental: [-2, 1], confidence: [1, 4] } }
    ]
  },
  {
    title: "少しスランプかもしれない",
    desc: "同じ勉強を続けても手応えが薄い。どうやって切り替える？",
    choices: [
      { label: "好きなことをして気分転換する", delta: { motivation: [1, 4], stamina: [1, 4], mental: [2, 5], confidence: [-1, 2] } },
      { label: "勉強量を少し増やして巻き返す", delta: { motivation: [1, 4], stamina: [-4, -1], mental: [-3, 0], confidence: [0, 3] } }
    ]
  },
  {
    title: "苦手単元に向き合う",
    desc: "授業でつまずいた単元を見つけた。どう取り組むか選ぼう。",
    choices: [
      { label: "先生に質問して、解き直す", delta: { motivation: [1, 4], stamina: [-2, 0], mental: [-1, 2], confidence: [2, 5] } },
      { label: "いったん得意科目で自信を取り戻す", delta: { motivation: [1, 3], stamina: [0, 2], mental: [1, 3], confidence: [-1, 2] } }
    ]
  }
];

let state;
let chart = null;
let toastTimer = null;
const $ = id => document.getElementById(id);

function createJuku() {
  return {
    month: 0, className: "SA", belowCount: 0, motivation: 60, stamina: 70, mental: 65,
    confidence: 50, hobby: "none", skill: {}, focusSubject: null, focusBonus: 0,
    specialFocus: null, specialFocusBonus: 0, growthMultiplier: 1, history: [], mockHistory: []
  };
}

function createState() {
  return {
    phase: "setup", setupGenderChosen: false, name: "", gender: null, firstChoice: null, secondChoice: null, thirdChoice: null,
    nnCourse: false, juku: createJuku(), event: null, flow: [], monthSummary: [],
    route: [], examResults: [], examIndex: 0, applicationStage: "january", finished: false
  };
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getMonthLabel(index) {
  const grade = 4 + Math.floor(index / 12);
  const month = ((index + 3) % 12) + 1;
  return `小${grade}・${month}月`;
}

function genderCanAttend(school, gender = state.gender) {
  return school.type === "共学" || school.type === gender;
}

function schoolById(id) {
  return schools.find(school => school.id === Number(id));
}

function getSchoolCategory(name) {
  if (name.includes("筑波大学附属")) return "国立";
  if (/慶應|早稲田|青山学院|学習院|大学附属|大学付属|大学系属|明大明治|中央大学|法政大学|成蹊|立教新座|日本大学|専修大学|芝浦工業大学/.test(name)) {
    return "大学附属";
  }
  return "進学校";
}

function formatSession(date) {
  return date.includes("午後") || date.endsWith("PM")
    ? date.replace("午後", "").replace(/PM$/, "") + "PM"
    : date.replace(/AM$/, "") + "AM";
}

function sessionsForSchool(school) {
  return [...new Set(school.dates.map(formatSession))];
}

function sessionSortValue(session) {
  const match = session.match(/^(\d+)\/(\d+)(AM|PM)$/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  return Number(match[1]) * 10000 + Number(match[2]) * 100 + (match[3] === "PM" ? 1 : 0);
}

function startGame() {
  const message = $("setupMessage");
  if (!state.setupGenderChosen) {
    state.gender = Math.random() < 0.5 ? "男子" : "女子";
    state.setupGenderChosen = true;
    $("setupGenderMessage").textContent = `性別は「${state.gender}」に決まりました。受験できる学校から志望校を選んでください。`;
    $("setupGenderMessage").classList.remove("hide");
    $("setupTargetFields").classList.remove("hide");
    $("startGameButton").textContent = "志望校を確定してスタート";
    populateTargetChoices();
    message.textContent = "";
    return;
  }
  const school = schoolById($("setupFirstChoice").value);
  if (!school) {
    message.textContent = "第一志望校を選択してください。";
    return;
  }
  if (!genderCanAttend(school)) {
    populateTargetChoices();
    message.textContent = "受験可能な学校から第一志望校を選び直してください。";
    return;
  }

  message.textContent = "";
  state.name = $("playerName").value.trim() || "受験生";
  state.firstChoice = school.id;
  state.secondChoice = Number($("setupSecondChoice").value) || null;
  state.thirdChoice = Number($("setupThirdChoice").value) || null;
  if (new Set([state.firstChoice, state.secondChoice, state.thirdChoice].filter(Boolean)).size !==
    [state.firstChoice, state.secondChoice, state.thirdChoice].filter(Boolean).length) {
    message.textContent = "第一〜第三志望には異なる学校を選択してください。";
    return;
  }
  state.juku = createJuku();
  state.juku.hobby = $("setupHobby").value;
  state.juku.skill = generateSkills();
  state.startDeviation = Math.round(averageSkill() * 10) / 10;
  Object.entries(hobbies[state.juku.hobby].bonus).forEach(([key, value]) => {
    state.juku[key] = clamp(state.juku[key] + value);
  });
  state.phase = "study";
  state.event = null;
  state.flow = [];
  state.monthSummary = [];
  showPhase();
  updateStudyProfile();
  renderSchools("studySchoolList", "studySchoolSearch");
  beginMonth();
  toast(`ゲーム開始！ 性別は${state.gender}です。`);
}

function populateTargetChoices() {
  const selectedIds = [];
  ["setupFirstChoice", "setupSecondChoice", "setupThirdChoice"].forEach((id, index) => {
    const select = $(id);
    const current = Number(select.value);
    const optional = index > 0;
    const available = schools.filter(school => genderCanAttend(school) && !selectedIds.includes(school.id));
    select.innerHTML = `${optional ? '<option value="">設定しない</option>' : ""}${available.map(school =>
      `<option value="${school.id}">${escapeHtml(school.name)}（${school.pref}・偏差値${school.level}）</option>`
    ).join("")}`;
    if (available.some(school => school.id === current)) select.value = String(current);
    else select.value = optional ? "" : String(available[0]?.id ?? "");
    selectedIds.push(Number(select.value) || null);
  });
}

function showPhase() {
  ["setup", "study", "exam", "result"].forEach(phase => {
    $(`phase-${phase}`).classList.toggle("hide", state.phase !== phase);
    const step = $(`step-${phase}`);
    step.classList.toggle("active", state.phase === phase);
    step.classList.toggle("done", ["setup", "study", "exam", "result"].indexOf(phase) <
      ["setup", "study", "exam", "result"].indexOf(state.phase));
  });
  $("headerStatus").textContent = state.gender
    ? `${state.name} · ${state.gender} · ${state.phase === "study" ? getMonthLabel(state.juku.month) : phaseLabel(state.phase)}`
    : "プロフィールを設定してください";
}

function phaseLabel(phase) {
  return ({ setup: "プロフィール", study: "塾生活", exam: "受験本番", result: "結果発表" })[phase];
}

function updateStudyProfile() {
  $("studyProfile").innerHTML = `<span class="badge">${escapeHtml(state.name)}</span>　${state.gender}　習い事：${hobbies[state.juku.hobby].name}`;
  updateStudyTargets();
}

function generateSkills() {
  const base = rand(48, 58);
  let values;
  do {
    values = subjects.map(() => base + rand(-5, 5));
  } while (Math.max(...values) - Math.min(...values) > 15);
  return Object.fromEntries(subjects.map((subject, index) => [subject.key, values[index]]));
}

function averageSkill() {
  return subjects.reduce((total, subject) => total + state.juku.skill[subject.key], 0) / subjects.length;
}

function beginMonth() {
  if (state.juku.month >= 34) {
    enterFebruaryApplications();
    return;
  }
  const juku = state.juku;
  const grade = 4 + Math.floor(juku.month / 12);
  const monthlyDecay = grade === 6 ? 3 : 2;
  juku.motivation = clamp(juku.motivation - monthlyDecay);
  juku.mental = clamp(juku.mental - monthlyDecay);
  juku.growthMultiplier = 1;
  const monthOfYear = juku.month % 12;
  const winterMonth = monthOfYear === 9 || monthOfYear === 10;
  if (winterMonth && juku.stamina < 40 && Math.random() < 0.2) {
    state.event = createSpecialEvent("winterIllness");
  } else if (winterMonth && Math.random() < 0.2) {
    state.event = createSpecialEvent("snowDay");
  } else if (["SA", "SB"].includes(juku.className) && Math.random() < 0.1) {
    state.event = createSpecialEvent("friendPromotion");
  } else if (Math.random() < 0.1) {
    state.event = createSpecialEvent("schoolFriend");
  } else if (Math.random() < 0.1) {
    state.event = createSpecialEvent("studyMemo");
  } else if (Math.random() < (grade === 6 ? 0.5 : 0.4)) {
    state.event = eventTemplates[rand(0, eventTemplates.length - 1)];
  } else {
    state.event = {
      title: "今月は大きな出来事がなかった",
      desc: "自分のペースで学習を続けよう。今月の予定を確認します。",
      choices: [{ label: "今月の学習を続ける", delta: {}, skipOutcome: true }]
    };
  }
  state.monthSummary = [];
  $("monthSummary").innerHTML = "";
  $("jukuMonth").textContent = getMonthLabel(juku.month);
  $("monthProgress").textContent = `${juku.month + 1} / 34`;
  $("monthEvent").innerHTML = `<h3>${getMonthLabel(juku.month)}：${state.event.title}</h3><p>${state.event.desc}</p><p class="small">毎月の自然変動：やる気 −${monthlyDecay}、メンタル −${monthlyDecay}</p><div class="event-choice">${state.event.choices.map((choice, index) =>
    `<button onclick="chooseMonthlyOption(${index})">${escapeHtml(choice.label)}</button>`
  ).join("")}</div>`;
  $("monthEvent").focus?.();
  updateMeters();
  updateStudyInfo();
  showPhase();
}

function createSpecialEvent(type) {
  const events = {
    winterIllness: {
      title: "冬の体調不良",
      desc: "寒さで体調を崩し気味。無理をせず過ごし方を選ぼう。",
      choices: [
        { label: "しっかり休む", delta: { stamina: [4, 7], mental: [1, 3], motivation: [-1, 1], confidence: [0, 1] } },
        { label: "無理のない範囲で勉強する", delta: { stamina: [-2, 0], mental: [-2, 0], motivation: [1, 2], confidence: [0, 2] } }
      ],
      illness: true
    },
    snowDay: {
      title: "雪の日のお誘い",
      desc: "友達から「雪遊びしよう！」と誘われた。",
      choices: [
        { label: "一緒に遊ぶ", delta: { stamina: [2, 5], mental: [2, 5], motivation: [0, 2], confidence: [0, 1] } },
        { label: "少しだけ遊ぶ", delta: { stamina: [1, 3], mental: [1, 3], motivation: [0, 1], confidence: [0, 1] } },
        { label: "勉強する", delta: { stamina: [-2, 0], mental: [-2, 0], motivation: [1, 3], confidence: [1, 2] } }
      ]
    },
    friendPromotion: {
      title: "友達のクラスアップ",
      desc: "仲の良い友達が上のクラスへ昇格したらしい。自分の気持ちを大切にしよう。",
      choices: [
        { label: "自分も頑張ろうと決める", delta: { motivation: [2, 4], stamina: [-1, 0], mental: [-1, 1], confidence: [1, 3] } },
        { label: "焦らず自分のペースで進める", delta: { motivation: [0, 2], stamina: [1, 2], mental: [2, 4], confidence: [0, 2] } }
      ]
    },
    schoolFriend: {
      title: "学校の友達からのお誘い",
      desc: "学校の友達から「今度の日曜日、遊ばない？」と誘われた。",
      choices: [
        { label: "遊びに行く", delta: { motivation: [1, 3], stamina: [2, 5], mental: [2, 5], confidence: [0, 2] } },
        { label: "短時間だけ遊ぶ", delta: { motivation: [1, 2], stamina: [1, 3], mental: [1, 3], confidence: [0, 1] } },
        { label: "勉強する", delta: { motivation: [1, 3], stamina: [-2, 0], mental: [-2, 0], confidence: [1, 3] } }
      ]
    },
    studyMemo: {
      title: "学習メモ",
      desc: [
        "算数の速さの問題が難しかった。解説を読んでもまだ少しよく分からない。",
        "国語の読解問題が少しずつできるようになってきた気がする。",
        "理科の苦手単元を復習したら、前より理解が進んだ。"
      ][rand(0, 2)],
      choices: [
        { label: "苦手な問題をもう一度解く", delta: { motivation: [1, 3], stamina: [-2, 0], mental: [-1, 1], confidence: [1, 3] } },
        { label: "先生に質問して整理する", delta: { motivation: [1, 2], stamina: [0, 1], mental: [1, 3], confidence: [1, 3] } }
      ]
    }
  };
  return events[type];
}

function chooseMonthlyOption(choiceIndex) {
  if (!state.event || state.flow.length) return;
  const choice = state.event.choices[choiceIndex];
  if (!choice) return;
  const delta = {};
  Object.entries(choice.delta).forEach(([key, range]) => { delta[key] = rand(range[0], range[1]); });
  applyStats(delta);

  if (!choice.skipOutcome) {
    const success = Math.random() < 0.72;
    if (success) {
      applyStats({ motivation: 5, confidence: 3 });
      state.monthSummary.push("イベント成功：やる気 +5、自信 +3");
    } else {
      applyStats({ motivation: -2, stamina: -3 });
      state.monthSummary.push("イベント失敗：やる気 −2、体力 −3");
    }
  }
  if (state.event.illness) {
    state.juku.growthMultiplier *= state.juku.month === 33 ? 0.7 : 0.5;
    state.monthSummary.push(`体調不良による今月の学力成長補正：×${state.juku.growthMultiplier}`);
  }
  state.monthSummary.unshift(`${choice.label}：${formatDelta(delta)}`);
  growSkills();
  const month = state.juku.month;
  state.flow = [];
  if (month % 12 === 8) state.flow.push("interview");
  if (month % 12 === 11) state.flow.push("springCourse");
  if (month % 12 === 3) state.flow.push("summerCourse");
  if (month % 12 === 8) state.flow.push("winterCourse");
  if (month === 22) state.flow.push("reconsider");
  if ([29, 30].includes(month)) state.flow.push("careerConsultation");
  if (month === 29) state.flow.push("nnEnrollment");
  if (month <= 27) state.flow.push("groupTest");
  if ([24, 27, 29, 30, 31, 32].includes(month)) state.flow.push("mockTest");
  if ([31, 32].includes(month)) state.flow.push("nnMock");
  state.event = null;
  updateMeters();
  continueMonthlyFlow();
}

function growSkills() {
  const juku = state.juku;
  const growthRate = Math.max(0.1, 1 + (juku.motivation - 50) * 0.005 +
    (juku.stamina - 50) * 0.003 + (juku.mental - 50) * 0.002);
  subjects.forEach(subject => {
    const interviewBonus = juku.focusSubject === subject.key ? 0.04 : 0;
    const courseBonus = juku.specialFocus == null || juku.specialFocus === subject.key
      ? juku.specialFocusBonus * 0.02
      : 0;
    juku.skill[subject.key] = Math.min(80, juku.skill[subject.key] +
      (0.3 * growthRate + interviewBonus + courseBonus) * juku.growthMultiplier);
  });
}

function applyStats(delta) {
  ["motivation", "stamina", "mental", "confidence"].forEach(key => {
    if (Object.hasOwn(delta, key)) state.juku[key] = clamp(state.juku[key] + delta[key]);
  });
}

function formatDelta(delta) {
  return Object.entries(delta).map(([key, value]) =>
    `${({ motivation: "やる気", stamina: "体力", mental: "メンタル", confidence: "自信" })[key]} ${value >= 0 ? "+" : ""}${value}`
  ).join("・");
}

function continueMonthlyFlow() {
  if (!state.flow.length) {
    const month = state.juku.month;
    $("monthEvent").innerHTML = `<h3>${getMonthLabel(month)}の記録</h3><p>${state.monthSummary.map(escapeHtml).join("<br>")}</p>`;
    const finalMonth = month === 33;
    $("monthEvent").insertAdjacentHTML("beforeend",
      `<div class="event-choice"><button onclick="advanceMonth()">${finalMonth ? "受験シーズンへ進む" : "翌月へ進む"}</button></div>`);
    updateMeters();
    updateStudyInfo();
    return;
  }
  const task = state.flow.shift();
  if (task === "groupTest") {
    runGroupTest();
    continueMonthlyFlow();
    return;
  }
  if (task === "mockTest") {
    runMockTest();
    continueMonthlyFlow();
    return;
  }
  if (task === "nnMock") {
    if (state.nnCourse) runNnMock();
    continueMonthlyFlow();
    return;
  }
  renderMonthlyTask(task);
}

function renderMonthlyTask(task) {
  const subjectOptions = subjects.map(subject =>
    `<option value="${subject.key}">${subject.name}</option>`
  ).join("");
  const balancedOption = '<option value="balanced">バランス型</option>';
  const month = getMonthLabel(state.juku.month);
  const taskViews = {
    interview: `<h3>${month}　三者面談</h3><p>先生・保護者と相談して、これからの重点科目を決めます。選んだ科目の特性が4上がり、重点科目ボーナスが1.5加算されます。</p><div class="row"><div class="field"><label for="interviewSubject">重点科目</label><select id="interviewSubject">${subjectOptions}</select></div><button onclick="completeInterview()">面談を終える</button></div>`,
    springCourse: courseView("春期講習", 1.0, subjectOptions, balancedOption),
    summerCourse: courseView("夏期講習", 2.0, subjectOptions, balancedOption),
    winterCourse: courseView("冬期講習", 1.5, subjectOptions, balancedOption),
    reconsider: `<h3>${month}　志望校再検討面談</h3><p>第一〜第三志望を見直せます。男女別の受験制限に合う学校のみ選択できます。</p>${targetSelect("firstChoice","第一志望")}${targetSelect("secondChoice","第二志望",true)}${targetSelect("thirdChoice","第三志望",true)}<button onclick="saveTargetChoices()">志望校を確定</button>`,
    careerConsultation: careerConsultationView(),
    nnEnrollment: nnEnrollmentView()
  };
  $("monthEvent").innerHTML = `<div>${taskViews[task]}</div>`;
}

function careerConsultationView() {
  const deviation = getCurrentDeviation();
  const available = schools.filter(school => genderCanAttend(school));
  const recommendations = [
    ["挑戦校", available.filter(school => deviation - school.level <= -3)
      .sort((left, right) => Math.abs(deviation - left.level + 5) - Math.abs(deviation - right.level + 5))[0]],
    ["実力相応校", available.filter(school => Math.abs(deviation - school.level) <= 3)
      .sort((left, right) => Math.abs(deviation - left.level) - Math.abs(deviation - right.level))[0]],
    ["安全校", available.filter(school => deviation - school.level >= 3)
      .sort((left, right) => Math.abs(deviation - left.level - 5) - Math.abs(deviation - right.level - 5))[0]]
  ];
  return `<h3>${getMonthLabel(state.juku.month)}　小6進路相談</h3><p>先生からの提案です。偏差値はゲーム内の目安です。志望校を確認して学習を続けましょう。</p>${recommendations.map(([label, school]) =>
    `<div class="scoreline"><span>${label}</span><b>${school ? `${escapeHtml(school.name)}（偏差値 ${school.level}）` : "候補なし"}</b></div>`
  ).join("")}<button onclick="completeCareerConsultation()">提案を確認して続ける</button>`;
}

function completeCareerConsultation() {
  state.monthSummary.push("小6進路相談で挑戦校・実力相応校・安全校の提案を確認しました。");
  continueMonthlyFlow();
}

function courseView(name, bonus, subjectsHtml, balancedHtml) {
  return `<h3>${getMonthLabel(state.juku.month)}　${name}</h3><p>重点科目の偏差値が伸びやすくなります（重点科目ボーナス +${bonus.toFixed(1)}）。</p><div class="row"><div class="field"><label for="courseFocus">重点科目</label><select id="courseFocus">${subjectsHtml}${balancedHtml}</select></div><button onclick="completeCourse(${bonus})">講習を終える</button></div>`;
}

function targetSelect(key, label, optional = false) {
  const selected = state[key] == null ? "" : String(state[key]);
  const options = schools.filter(school => genderCanAttend(school)).map(school =>
    `<option value="${school.id}" ${String(school.id) === selected ? "selected" : ""}>${escapeHtml(school.name)}（${school.pref}・${school.level}）</option>`
  ).join("");
  return `<div class="field"><label for="target-${key}">${label}${optional ? "（任意）" : ""}</label><select id="target-${key}">${optional ? '<option value="">設定しない</option>' : ""}${options}</select></div>`;
}

function completeInterview() {
  const key = $("interviewSubject").value;
  const subject = subjects.find(item => item.key === key);
  if (!subject) return;
  state.juku.focusSubject = key;
  state.juku.focusBonus = Math.min(5, state.juku.focusBonus + 1.5);
  state.juku.skill[key] = Math.min(80, state.juku.skill[key] + 0.4);
  state.monthSummary.push(`三者面談：${subject.name}を重点科目に設定、重点科目ボーナス +1.5`);
  updateStudyInfo();
  continueMonthlyFlow();
}

function completeCourse(bonus) {
  const focus = $("courseFocus").value;
  if (focus !== "balanced" && !subjects.some(subject => subject.key === focus)) return;
  state.juku.specialFocus = focus === "balanced" ? null : focus;
  state.juku.specialFocusBonus = bonus;
  state.monthSummary.push(`講習：${focus === "balanced" ? "バランス型" : subjects.find(subject => subject.key === focus).name}に重点（+${bonus.toFixed(1)})`);
  continueMonthlyFlow();
}

function saveTargetChoices() {
  const values = ["firstChoice", "secondChoice", "thirdChoice"].map(key => $(`target-${key}`).value);
  const first = schoolById(values[0]);
  if (!first || !genderCanAttend(first)) {
    toast("受験可能な第一志望校を選択してください。");
    return;
  }
  const selectedIds = values.filter(Boolean).map(Number);
  if (new Set(selectedIds).size !== selectedIds.length ||
    selectedIds.some(id => !genderCanAttend(schoolById(id)))) {
    toast("志望校は重複せず、受験可能な学校を選んでください。");
    return;
  }
  state.firstChoice = first.id;
  state.secondChoice = values[1] ? Number(values[1]) : null;
  state.thirdChoice = values[2] ? Number(values[2]) : null;
  updateStudyProfile();
  state.monthSummary.push("志望校を再設定しました。");
  continueMonthlyFlow();
}

function nnEnrollmentView() {
  const first = schoolById(state.firstChoice);
  const target = first && isNnTarget(first);
  if (!target) {
    state.monthSummary.push("第一志望校はNN対象校ではないため、NNコースの対象外です。");
    return `<h3>小6・9月　NN志望校別コース</h3><p>第一志望校は対象校ではありません。通常の志望校対策を続けます。</p><button onclick="continueMonthlyFlow()">続ける</button>`;
  }
  return `<h3>小6・9月　NN志望校別コース</h3><p>${escapeHtml(first.name)}のNNコースを受講すると、対象校の合格判定に偏差値 +4 の補正が加わります。</p><div class="event-choice"><button onclick="setNnCourse(true)">NNコースを受講する</button><button class="secondary" onclick="setNnCourse(false)">受講しない</button></div>`;
}

function setNnCourse(accepted) {
  state.nnCourse = accepted;
  state.monthSummary.push(accepted ? "NN志望校別コースを受講します。" : "NN志望校別コースは受講しません。");
  continueMonthlyFlow();
}

function isNnTarget(school) {
  return /開成|麻布|武蔵|桜蔭|女子学院|雙葉|渋谷教育学園幕張|駒場東邦|慶應義塾普通部|早稲田中学校|早稲田大学高等学院|早稲田実業/.test(school.name);
}

function runGroupTest() {
  const juku = state.juku;
  const subjectDevs = {};
  subjects.forEach(subject => {
    const testPower = juku.skill[subject.key] + (juku.mental - 50) * 0.08 +
      (juku.confidence - 50) * 0.05 + rand(-30, 30) / 10;
    const focusBonus = juku.focusSubject === subject.key ? juku.focusBonus * 0.4 : 0;
    const courseBonus = juku.specialFocus == null || juku.specialFocus === subject.key
      ? juku.specialFocusBonus * 0.35
      : 0;
    subjectDevs[subject.key] = Math.round(clamp(testPower + focusBonus + courseBonus, 30, 80) * 10) / 10;
  });
  const overall = Math.round(subjects.reduce((sum, subject) => sum + subjectDevs[subject.key], 0) / 4 * 10) / 10;
  const twoSubject = Math.round((subjectDevs.math + subjectDevs.japanese) / 2 * 10) / 10;
  const previousClass = juku.className;
  const previous = juku.history.at(-1);
  if (overall >= 56) {
    juku.className = "SS";
    juku.belowCount = 0;
  } else if (previousClass === "SS") {
    juku.belowCount++;
    if (juku.belowCount >= 2) { juku.className = "SB"; juku.belowCount = 0; }
  } else if (overall >= 46) {
    juku.className = "SB";
    juku.belowCount = 0;
  } else if (previousClass === "SB") {
    juku.belowCount++;
    if (juku.belowCount >= 2) { juku.className = "SA"; juku.belowCount = 0; }
  }
  const changeMarker = previousClass === juku.className ? "" :
    juku.className === "SS" ? "★ SS昇格" : juku.className === "SB" ? "▲ SB昇格" : "▼ 降格";
  const changes = previous ? subjects.map(subject => {
    const difference = Math.round((subjectDevs[subject.key] - previous.subjectDevs[subject.key]) * 10) / 10;
    return { subject, difference };
  }) : [];
  const notable = changes.sort((left, right) => Math.abs(right.difference) - Math.abs(left.difference))[0];
  const analysis = notable && Math.abs(notable.difference) >= 0.1
    ? `${notable.subject.name}の偏差値が${Math.abs(notable.difference).toFixed(1)}${notable.difference > 0 ? "上がった" : "下がった"}。${notable.difference > 0 ? "最近の学習の成果が出てきているようだ。" : "苦手単元を復習してみよう。"}`
    : "各科目の結果を次の学習計画に生かそう。";
  const record = { month: juku.month, label: getMonthLabel(juku.month), overall, twoSubject, subjectDevs, className: juku.className, changeMarker, analysis };
  juku.history.push(record);
  juku.last = record;
  state.monthSummary.push(`${record.label} 組分けテスト：算数 ${subjectDevs.math}・国語 ${subjectDevs.japanese}・理科 ${subjectDevs.science}・社会 ${subjectDevs.social}・2科 ${twoSubject}・4科 ${overall}（${previousClass} → ${juku.className}）${changeMarker ? `・${changeMarker}` : ""}`);
  state.monthSummary.push(analysis);
  updateChart();
}

function getJudgement(delta) {
  if (delta <= -7) return "🔥 挑戦校";
  if (delta <= -3) return "⚔ やや挑戦";
  if (delta <= 3) return "✅ 実力相応";
  return "🛡 安全校";
}

function getCurrentDeviation() {
  return state.juku.last ? state.juku.last.overall : (state.startDeviation || averageSkill());
}

function runMockTest() {
  const month = state.juku.month;
  const scores = {};
  subjects.forEach(subject => {
    const juku = state.juku;
    const testPower = juku.skill[subject.key] + (juku.mental - 50) * 0.08 +
      (juku.confidence - 50) * 0.05 + rand(-30, 30) / 10;
    scores[subject.name] = Math.round(clamp(testPower, 30, 80) * 10) / 10;
  });
  const overall = Math.round(Object.values(scores).reduce((sum, value) => sum + value, 0) / 4 * 10) / 10;
  const first = schoolById(state.firstChoice);
  const delta = overall - first.level;
  const grade = getGradeJudgement(delta);
  const record = { month, label: getMonthLabel(month), scores, overall, grade, first: first.name };
  state.juku.mockHistory.push(record);
  state.juku.last = record;
  const subjectScores = subjects.map(subject => `${subject.name} ${scores[subject.name]}`).join("・");
  state.monthSummary.push(`${getMonthLabel(month)} 合不合判定テスト：${subjectScores}・4科 ${overall}・${first.name} 偏差値 ${first.level}（差 ${delta >= 0 ? "+" : ""}${Math.round(delta * 10) / 10}）・${grade}判定`);
  if (month === 29) $("studyNotes").dataset.strategy = "true";
}

function runNnMock() {
  const month = state.juku.month;
  const first = schoolById(state.firstChoice);
  const score = Math.round((averageSkill() + (state.juku.mental - 50) * 0.08 +
    (state.juku.confidence - 50) * 0.05 + rand(-30, 30) / 10) * 10) / 10;
  const delta = score - first.level;
  state.juku.mockHistory.push({ month, label: getMonthLabel(month), nn: true, first: first.name, overall: score, delta, grade: getJudgement(delta) });
  state.monthSummary.push(`${getMonthLabel(month)} NN志望校別模試：${first.name} 模試偏差値 ${score}・学校偏差値 ${first.level}・差 ${delta >= 0 ? "+" : ""}${delta}・${getJudgement(delta)}`);
}

function getGradeJudgement(delta) {
  return delta >= 5 ? "A" : delta >= 2 ? "B" : delta >= -2 ? "C" : delta >= -6 ? "D" : "E";
}

function advanceMonth() {
  if (state.juku.month === 32) {
    state.juku.month = 33;
    enterJanuaryApplications();
    return;
  }
  if (state.juku.month === 33) {
    state.juku.month = 34;
    enterFebruaryApplications();
    return;
  }
  state.juku.month++;
  beginMonth();
}

function updateMeters() {
  ["motivation", "stamina", "mental", "confidence"].forEach(key => {
    $(`${key}Value`).textContent = `${state.juku[key]} / 100`;
    $(`${key}Bar`).style.width = `${state.juku[key]}%`;
    $(`${key}Value`).closest(".meter").classList.toggle("low", state.juku[key] < 30);
  });
}

function updateStudyInfo() {
  const classColors = { SS: "#ffd700", SB: "#60a5fa", SA: "#34d399" };
  $("jukuClass").textContent = state.juku.className;
  $("jukuClass").style.color = classColors[state.juku.className];
  $("currentDeviation").textContent = getCurrentDeviation().toFixed(1);
  const latest = state.juku.history.at(-1);
  $("latestGroupTest").innerHTML = latest
    ? `<div class="subject-grid">${subjects.map(subject =>
      `<div class="subject-card"><b>${subject.name}偏差値</b><strong>${latest.subjectDevs[subject.key].toFixed(1)}</strong></div>`
    ).join("")}</div><div class="scoreline"><span>2科偏差値</span><b>${latest.twoSubject.toFixed(1)}</b></div><div class="scoreline"><span>4科偏差値</span><b>${latest.overall.toFixed(1)}</b></div><p>${escapeHtml(latest.analysis || latest.changeMarker || "各科目の結果を次の学習計画に生かそう。")}</p>${latest.changeMarker ? `<p class="badge">${latest.changeMarker}</p>` : ""}`
    : "組分けテストは小4・4月から小6・7月まで自動で実施されます。学力はプレイヤーには表示されません。";
  const focus = state.juku.specialFocus ? subjects.find(subject => subject.key === state.juku.specialFocus).name : "バランス";
  $("studyNotes").innerHTML = `講習重点：${focus}（+${state.juku.specialFocusBonus.toFixed(1)}）<br>合不合判定：小6・4/7/9/10/11/12月　NN模試：受講者のみ小6・11/12月`;
  updateStudyTargets();
  const history = state.juku.history;
  const records = [
    ...history.map(record => ({ ...record, kind: "group" })),
    ...state.juku.mockHistory.map(record => ({ ...record, kind: record.nn ? "nn" : "mock" }))
  ].sort((left, right) => left.month - right.month || (left.kind === "group" ? -1 : 1)).reverse();
  $("testHistory").innerHTML = records.length
    ? records.map(record => {
      if (record.kind === "group") {
        return `<div class="scoreline"><span>${record.label} 組分け　${record.className}${record.changeMarker ? ` · ${record.changeMarker}` : ""}</span><b>2科 ${record.twoSubject.toFixed(1)} / 4科 ${record.overall.toFixed(1)}</b></div>`;
      }
      if (record.kind === "nn") {
        return `<div class="scoreline"><span>${record.label} NN模試　${escapeHtml(record.first)} ${record.grade}</span><b>${record.overall.toFixed(1)}（${record.grade}）</b></div>`;
      }
      const subjectScores = subjects.map(subject => `${subject.name} ${record.scores[subject.name]}`).join("・");
      return `<div class="scoreline"><span>${record.label} 合不合　${subjectScores}　${escapeHtml(record.first)} ${record.grade}</span><b>4科 ${record.overall.toFixed(1)}（${record.grade}）</b></div>`;
    }).join("")
    : "組分けテストは小4・4月から小6・7月まで自動で実施されます。";
}

function updateStudyTargets() {
  const grade = 4 + Math.floor(state.juku.month / 12);
  const targets = [
    ["第一志望", state.firstChoice],
    ["第二志望", state.secondChoice],
    ["第三志望", state.thirdChoice]
  ].filter(([, id]) => id);
  $("studyTargets").innerHTML = grade < 6
    ? '<div class="target-item">小6から最新の合不合判定を表示します。</div>'
    : targets.map(([label, id]) => {
      const school = schoolById(id);
      if (!school) return "";
      const delta = getCurrentDeviation() - school.level;
      return `<div class="target-item"><b>${label}</b>${escapeHtml(school.name)}<br>${getGradeJudgement(delta)}判定</div>`;
    }).join("");
}

function updateChart() {
  const history = state.juku.history;
  if (!window.Chart) {
    if (!$("chartWarning")) {
      $("deviationChart").insertAdjacentHTML("afterend", '<p id="chartWarning" class="small">グラフを読み込めませんでした。組分けテストの履歴は下に表示しています。</p>');
    }
    return;
  }
  if (!chart) {
    const colors = {
      overall: "#ffffff",
      math: "#ef4444",
      japanese: "#60a5fa",
      science: "#4ade80",
      social: "#facc15"
    };
    chart = new Chart($("deviationChart"), {
      type: "line",
      data: { labels: [], datasets: [
        { key: "overall", label: "4科", data: [], borderColor: colors.overall, pointBackgroundColor: colors.overall, tension: 0.25 },
        ...subjects.map(subject => ({
          key: subject.key, label: subject.name, data: [], borderColor: colors[subject.key],
          pointBackgroundColor: colors[subject.key], tension: 0.25
        })),
        { key: "ssLine", label: "SSライン 56", data: [], borderColor: "#ffd700", borderDash: [6, 5], pointRadius: 0 },
        { key: "sbLine", label: "SBライン 46", data: [], borderColor: "#60a5fa", borderDash: [6, 5], pointRadius: 0 }
      ] },
      options: {
        responsive: true,
        scales: { y: { min: 30, max: 80, title: { display: true, text: "偏差値", color: "#b4bfd8" }, ticks: { color: "#b4bfd8" } }, x: { ticks: { color: "#b4bfd8", maxTicksLimit: 8 } } },
        plugins: { legend: { labels: { color: "#f4f7ff" } } }
      }
    });
  }
  chart.data.labels = history.map(record => record.label);
  chart.data.datasets.forEach(dataset => {
    dataset.data = history.map(record => {
      if (dataset.key === "overall") return record.overall;
      if (dataset.key === "ssLine") return 56;
      if (dataset.key === "sbLine") return 46;
      return record.subjectDevs[dataset.key];
    });
    if (dataset.key === "overall") {
      dataset.pointStyle = history.map(record => record.changeMarker ? "star" : "circle");
    }
  });
  chart.update();
  updateStudyInfo();
}

function enterJanuaryApplications() {
  state.phase = "exam";
  state.applicationStage = "january";
  state.route = [];
  state.examResults = [];
  state.examIndex = 0;
  $("examProfile").innerHTML = `<b>性別：</b>${state.gender}　<b>4科偏差値：</b>${getCurrentDeviation().toFixed(1)}　<b>第一志望：</b>${escapeHtml(schoolById(state.firstChoice).name)}　<b>NN：</b>${state.nnCourse ? "受講" : "未受講"}`;
  $("applicationInstructions").textContent = "1月校を出願してください。同じ入試回の重複は登録できません。実施される入試回のみ選べます。";
  $("examResult").innerHTML = "";
  $("examControls").innerHTML = "";
  showPhase();
  renderSchools("examSchoolList", "examSchoolSearch");
  renderExamRoute();
  toast("小6・12月の学習が完了しました。1月校を出願しましょう。");
}

function enterFebruaryApplications() {
  state.phase = "exam";
  state.applicationStage = "february";
  state.examResults = [];
  state.examIndex = 0;
  $("examProfile").innerHTML = `<b>性別：</b>${state.gender}　<b>4科偏差値：</b>${getCurrentDeviation().toFixed(1)}　<b>第一志望：</b>${escapeHtml(schoolById(state.firstChoice).name)}　<b>NN：</b>${state.nnCourse ? "受講" : "未受講"}`;
  $("applicationInstructions").textContent = "小6・1月の学習が完了しました。2月校を出願してください。1月校の出願は確定済みです。";
  $("examResult").innerHTML = "";
  $("examControls").innerHTML = "";
  showPhase();
  renderSchools("examSchoolList", "examSchoolSearch");
  renderExamRoute();
  toast("小6・1月の学習が完了しました。2月校を出願しましょう。");
}

function differenceColor(delta) {
  if (delta <= -7) return "#ff4d4d";
  if (delta <= -3) return "#ff9f43";
  if (delta <= 3) return "#ffd166";
  return "#86efac";
}

function renderSchools(listId, searchId) {
  const target = $(listId);
  if (!target || !state.gender) return;
  const search = $(searchId).value.trim().toLowerCase();
  const prefId = listId === "examSchoolList" ? "examPrefFilter" : "studyPrefFilter";
  const categoryId = listId === "examSchoolList" ? "examCategoryFilter" : "studyCategoryFilter";
  const pref = $(prefId).value;
  const category = $(categoryId).value;
  const available = schools.filter(school => genderCanAttend(school) &&
    (!search || school.name.toLowerCase().includes(search)) &&
    (pref === "all" || school.pref === pref) &&
    (category === "all" || school.category === category) &&
    (listId !== "examSchoolList" || sessionsForSchool(school).some(session =>
      session.startsWith(state.applicationStage === "january" ? "1/" : "2/"))));
  target.innerHTML = available.map(school => {
    const delta = Math.round((getCurrentDeviation() - school.level) * 10) / 10;
    const firstChoice = state.firstChoice === school.id;
    const action = listId === "examSchoolList"
      ? `<div class="school-actions"><select id="date-${school.id}" aria-label="${escapeHtml(school.name)}の受験回" ${state.examResults.length ? "disabled" : ""}>${sessionsForSchool(school).filter(session =>
        session.startsWith(state.applicationStage === "january" ? "1/" : "2/")
      ).map(session => `<option value="${session}">${session}</option>`).join("")}</select><button onclick="addExamSchool(${school.id})" ${state.examResults.length ? "disabled" : ""}>受験校に追加</button></div>`
      : `<div class="school-actions"><button class="${firstChoice ? "secondary" : ""}" onclick="setFirstChoice(${school.id})">${firstChoice ? "★ 第一志望" : "第一志望に設定"}</button></div>`;
    const schoolDates = sessionsForSchool(school).join("・");
    const achievementInfo = school.category === "大学附属"
      ? "主な進学先：未登録"
      : school.level >= 66 ? "東大・京大・医学部合格者数：未登録" : "";
    return `<article class="school"><div><h3>${escapeHtml(school.name)}</h3><p><span class="tag">${school.pref}</span><span class="tag">${school.type}</span><span class="tag">${school.category}</span><span class="tag gold">四谷大塚偏差値 ${school.level}</span><br>現在偏差値 <b>${getCurrentDeviation().toFixed(1)}</b>　差 <b style="color:${differenceColor(delta)}">${delta > 0 ? "+" : ""}${delta.toFixed(1)}</b>　${getJudgement(delta)}<br>受験日：${schoolDates}${achievementInfo ? `<br>${achievementInfo}` : ""}</p></div>${action}</article>`;
  }).join("") || '<div class="notice">条件に合う学校がありません。</div>';
}

function setFirstChoice(id) {
  const school = schoolById(id);
  if (!school || !genderCanAttend(school)) return;
  state.firstChoice = school.id;
  if (state.secondChoice === school.id) state.secondChoice = null;
  if (state.thirdChoice === school.id) state.thirdChoice = null;
  updateStudyProfile();
  renderSchools("studySchoolList", "studySchoolSearch");
  toast(`第一志望を${school.name}に設定しました。`);
}

function addExamSchool(id) {
  if (state.examResults.length) {
    toast("受験開始後は出願校を変更できません。");
    return;
  }
  const school = schoolById(id);
  const session = $(`date-${id}`)?.value;
  if (!school || !genderCanAttend(school)) return;
  if (!session || !sessionsForSchool(school).includes(session) ||
    !session.startsWith(state.applicationStage === "january" ? "1/" : "2/")) {
    toast("この段階で出願できる入試回を選択してください。");
    return;
  }
  if (state.route.length >= 10) {
    toast("出願校は最大10回まで登録できます。");
    return;
  }
  if (state.route.some(item => item.session === session)) {
    toast(`${session}はすでに登録されています。別の入試回を選んでください。`);
    return;
  }
  state.route.push({ schoolId: id, session });
  state.route.sort((left, right) => sessionSortValue(left.session) - sessionSortValue(right.session));
  renderExamRoute();
}

function removeExamSchool(index) {
  if (state.examResults.length) {
    toast("受験開始後は出願校を変更できません。");
    return;
  }
  state.route.splice(index, 1);
  renderExamRoute();
}

function renderExamRoute() {
  $("examRoute").innerHTML = state.route.length
    ? state.route.map((item, index) => {
      const school = schoolById(item.schoolId);
      return `<div class="route-item"><div class="route-num">${index + 1}</div><div><b>${escapeHtml(school.name)}</b><p>${item.session} · 偏差値 ${school.level}</p></div><button class="secondary" onclick="removeExamSchool(${index})" ${state.examResults.length ? "disabled" : ""}>外す</button></div>`;
    }).join("")
    : '<div class="notice">受験校はまだ登録されていません。第一志望を含め、受験する入試回を追加してください。</div>';
  if (state.examResults.length) {
    $("examControls").innerHTML = "";
    return;
  }
  if (state.applicationStage === "january") {
    $("examControls").innerHTML = '<button onclick="finalizeJanuaryApplications()">1月出願を確定して2月校出願へ</button>';
    return;
  }
  const firstChoiceApplied = state.route.some(item => item.schoolId === state.firstChoice);
  $("examControls").innerHTML = state.route.length && firstChoiceApplied
    ? '<button onclick="startExamRun()">出願を確定して受験を開始</button>'
    : '<button disabled>第一志望を含めて出願してください</button>';
}

function finalizeJanuaryApplications() {
  if (state.examResults.length) return;
  state.applicationStage = "studyJanuary";
  state.phase = "study";
  state.juku.month = 33;
  showPhase();
  beginMonth();
  toast("1月校の出願を確定しました。小6・1月の学習を始めます。");
}

function startExamRun() {
  if (state.applicationStage !== "february" || !state.route.length ||
    !state.route.some(item => item.schoolId === state.firstChoice)) return;
  state.applicationStage = "exam";
  state.examIndex = 0;
  state.examResults = [];
  runNextExam();
}

function runNextExam() {
  if (state.examIndex >= state.route.length) {
    showExamCompletion();
    return;
  }
  const entry = state.route[state.examIndex];
  const school = schoolById(entry.schoolId);
  const examPower = averageSkill() + (state.juku.mental - 50) * 0.12 +
    (state.juku.confidence - 50) * 0.15 + rand(-3, 3);
  let delta = examPower - school.level;
  if (state.nnCourse && state.firstChoice === school.id && isNnTarget(school)) delta += 4;
  const probability = 1 / (1 + Math.exp(-0.25 * delta));
  const pass = Math.random() < probability;
  state.examResults.push({ schoolId: school.id, name: school.name, session: entry.session, delta, probability, pass });
  $("examResult").innerHTML = `<div class="result"><h3>${entry.session}　${escapeHtml(school.name)}</h3><div class="big" style="font-size:24px;color:${pass ? "var(--green)" : "var(--red)"}">${pass ? "合格！" : "不合格"}</div><p>ゲーム内合格率 ${(probability * 100).toFixed(1)}%${state.nnCourse && state.firstChoice === school.id && isNnTarget(school) ? "（NN補正 +4）" : ""}</p></div>`;
  state.examIndex++;
  renderExamRoute();
  $("examControls").innerHTML = `<button onclick="runNextExam()">${state.examIndex < state.route.length ? "次の受験へ" : "結果発表へ"}</button>`;
}

function showExamCompletion() {
  state.phase = "result";
  const first = schoolById(state.firstChoice);
  const firstResult = state.examResults.find(result => result.schoolId === first.id && result.pass);
  const passed = state.examResults.filter(result => result.pass);
  const enrollment = firstResult || passed[0] || null;
  const title = firstResult ? "第一志望合格" : enrollment ? "合格への第一歩" : "不屈のチャレンジャー";
  $("finalResult").innerHTML = `<div class="badge">${escapeHtml(state.name)} · ${state.gender}</div><div class="result"><h3>第一志望</h3><div class="big">${escapeHtml(first.name)}</div><p>受験結果：${firstResult ? "合格" : state.examResults.some(result => result.schoolId === first.id) ? "不合格" : "未受験"}</p><h3>進学先</h3><div class="big">${enrollment ? escapeHtml(enrollment.name) : "合格校なし"}</div><p>合格 ${passed.length} / ${state.examResults.length} 回</p><span class="badge">称号：${title}</span></div><h3>受験結果</h3>${state.examResults.map(result => `<div class="scoreline"><span>${escapeHtml(result.session)}　${escapeHtml(result.name)}</span><b style="color:${result.pass ? "var(--green)" : "var(--red)"}">${result.pass ? "合格" : "不合格"} · ${(result.probability * 100).toFixed(0)}%</b></div>`).join("")}<p class="small">合否・進学先はゲーム内の架空の確率判定です。</p>`;
  $("examControls").innerHTML = "";
  showPhase();
  toast("受験結果が出ました。お疲れさまでした！");
}

function resetGame() {
  state = createState();
  chart?.destroy();
  chart = null;
  $("playerName").value = "";
  $("setupHobby").value = "none";
  $("setupMessage").textContent = "";
  $("setupGenderMessage").textContent = "";
  $("setupGenderMessage").classList.add("hide");
  $("setupTargetFields").classList.add("hide");
  $("startGameButton").textContent = "ゲーム開始・性別を決定";
  ["setupFirstChoice", "setupSecondChoice", "setupThirdChoice"].forEach(id => { $(id).innerHTML = ""; });
  $("studySchoolSearch").value = "";
  $("examSchoolSearch").value = "";
  $("studyPrefFilter").value = "all";
  $("examPrefFilter").value = "all";
  $("studyCategoryFilter").value = "all";
  $("examCategoryFilter").value = "all";
  $("monthSummary").innerHTML = "";
  $("monthEvent").innerHTML = "";
  $("examResult").innerHTML = "";
  $("finalResult").innerHTML = "";
  $("studyTargets").innerHTML = "";
  $("latestGroupTest").textContent = "学力は表示されません。組分けテストの結果をここに表示します。";
  showPhase();
}

function toast(message) {
  const element = $("toast");
  element.textContent = message;
  element.classList.remove("hide");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.add("hide"), 2500);
}

state = createState();
showPhase();
