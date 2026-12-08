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

let schools = schoolData.split("\n").map(line => {
  const [id, name, pref, type, level, dates] = line.trim().split("|");
  const schoolType = /筑波大学附属/.test(name) ? "national" :
    /都立|県立|市立|区立|公立/.test(name) ? "public_integrated" : "private";
  const prefecture = ({ 東京: "東京都", 神奈川: "神奈川県", 千葉: "千葉県", 埼玉: "埼玉県" })[pref] || pref;
  const school = {
    id: Number(id), name, pref: prefecture, type, level: Number(level), dates: dates.split(";"),
    category: getSchoolCategory(name), schoolType, eligibility: { type: "none", verified: true }
  };
  school.examSessions = school.dates.map((date, index) => {
    const match = date.match(/^(\d+)\/(\d+)(午前|午後|AM|PM)?$/);
    const periodCode = match?.[3] === "午後" || match?.[3] === "PM" ? "pm" : "am";
    const sessionId = match
      ? `${school.id}_${String(Number(match[1])).padStart(2, "0")}${String(Number(match[2])).padStart(2, "0")}_${match[3] === "午後" || match[3] === "PM" ? "pm" : match[3] === "午前" || match[3] === "AM" ? "am" : "unspecified"}`
      : `${school.id}_session_${index + 1}`;
    return {
      id: sessionId,
      date: match ? `${Number(match[1])}/${Number(match[2])}` : date,
      period: periodCode === "pm" ? "午後" : "午前",
      periodSource: match?.[3] ? "confirmed" : "defaulted",
      examName: null,
      examType: null,
      subjects: null,
      yotsuya50: null,
      yotsuya80: null,
      dataYear: null,
      source: null,
      verified: false
    };
  });
  return school;
});
const kudanSchool = {
  id: 101,
  name: "東京都立九段中等教育学校",
  pref: "東京都",
  type: "共学",
  level: null,
  dates: [],
  category: "公立中高一貫",
  schoolType: "public_integrated",
  eligibility: { type: "custom", verified: true },
  examSessions: [
    { id: "101_kudan_a", date: null, period: null, periodSource: null, examName: "A区分", examType: null, subjects: null, yotsuya50: null, yotsuya80: null, dataYear: null, source: null, verified: false, eligibilityRule: "kudan_a" },
    { id: "101_kudan_b", date: null, period: null, periodSource: null, examName: "B区分", examType: null, subjects: null, yotsuya50: null, yotsuya80: null, dataYear: null, source: null, verified: false, eligibilityRule: "kudan_b" }
  ]
};
const JANUARY_EXAM_LIMIT = 4;
const FEBRUARY_EXAM_LIMIT = 6;
const SAVE_KEY = "jukenkquest-save-v3";
const MUNICIPALITIES_URL = "data/municipalities.json";
const COMMUTE_TIMES_URL = "data/commute-times.json";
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
let municipalityData = [];
let commuteTimes = {};
let schoolEligibilityRules = [];
let areaMappings = [];
let legacySchoolRecords = [];
let csvNormalRecords = [];
let csvAptitudeRecords = [];
let csvAreaCount = 0;
let csvLoadWarnings = [];
let staticDataError = null;
let staticDataLoaded = false;
const AREA_ADJACENCY = {
  tokyo: {
    center: ["east", "west", "tama-north", "tama-south"],
    east: ["center", "tama-north"],
    west: ["center", "tama-north", "tama-south"],
    "tama-north": ["center", "east", "west"],
    "tama-south": ["center", "west"]
  },
  kanagawa: { east: ["west"], west: ["east"] },
  saitama: { north: ["south"], south: ["north"] },
  chiba: { east: ["west", "south"], west: ["east", "south"], south: ["east", "west"] }
};
const CROSS_PREFECTURE_AREA_ADJACENCY = {
  tokyo: {
    east: { kanagawa: ["east"], saitama: ["south"], chiba: ["west"] },
    center: { kanagawa: ["east"], saitama: ["south"] },
    west: { kanagawa: ["east"], saitama: ["south"] },
    "tama-north": { saitama: ["south"] },
    "tama-south": { kanagawa: ["west"], saitama: ["south"] }
  },
  kanagawa: {
    east: { tokyo: ["west", "center", "east"] },
    west: { tokyo: ["tama-south"] }
  },
  saitama: {
    south: { tokyo: ["west", "center", "east", "tama-north", "tama-south"] }
  },
  chiba: { west: { tokyo: ["east"] } }
};
const THINKING_EVENTS = {
  aptitudeLesson: 5,
  puzzle: 3,
  writing: 4,
  dataAnalysis: 4,
  regularClass: 1
};
const $ = id => document.getElementById(id);

function createJuku() {
  return {
    month: 0, className: "SA", belowCount: 0, motivation: 60, stamina: 70, mental: 65,
    confidence: 50, hobby: "none", skill: {}, focusSubject: null, focusBonus: 0,
    specialFocus: null, specialFocusBonus: 0, growthMultiplier: 1, history: [], mockHistory: [],
    thinkingAbility: 50, learningEfficiency: 1
  };
}

function createState() {
  return {
    phase: "setup", setupGenderChosen: false, name: "", gender: null, firstChoice: null, secondChoice: null, thirdChoice: null,
    firstChoiceSessionId: null, secondChoiceSessionId: null, thirdChoiceSessionId: null,
    birthplace: null, recommendationEvents: { grade4April: false, grade5April: false, grade6April: false },
    setupStep: 1,
    migrationNeedsReview: false, legacyUnassignedExamEntries: [],
    nnCourse: false, juku: createJuku(), event: null, flow: [], currentTask: null, monthSummary: [],
    route: [], examResults: [], examIndex: 0, applicationStage: "january", finished: false,
    version: 3, admissionProgress: {
      stage: "january_selection", januarySelectionCompleted: false, januaryResultsCompleted: false,
      februarySelectionCompleted: false, februaryResultsCompleted: false
    }, examEntries: [], selectedFebruarySlot: null,
    finalSchoolId: null, finalExamSessionId: null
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

function canAttendSchool(school, gender = state.gender) {
  return Boolean(school && genderCanAttend(school, gender));
}

function splitCsvValues(value) {
  return String(value || "").split(/[;|,、]/).map(item => item.trim()).filter(Boolean);
}

function normalizeSchoolName(value) {
  return String(value || "").replace(/[\s・（）()]/g, "")
    .replace(/東京都立|神奈川県立|千葉県立|埼玉県立|都立|県立|市立|区立/g, "")
    .replace(/中等教育学校$|中等教育$|中学校$|高等学校$|小学校$/g, "");
}

function normalizeExamType(value) {
  const normalized = String(value || "").replace(/[\s（）()]/g, "").toLowerCase();
  if (normalized.includes("a") && normalized.includes("区分")) return "a";
  if (normalized.includes("b") && normalized.includes("区分")) return "b";
  return normalized;
}

function normalizePrefecture(value) {
  const names = {
    tokyo: "東京都", tokyo_pref: "東京都", "東京都": "東京都",
    kanagawa: "神奈川県", "神奈川県": "神奈川県",
    saitama: "埼玉県", "埼玉県": "埼玉県",
    chiba: "千葉県", "千葉県": "千葉県"
  };
  return names[String(value || "").trim()] || String(value || "").trim();
}

function parseCsvText(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"' ) {
      if (quoted && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some(value => value.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (quoted) throw new Error("unterminated quoted field");
  row.push(field);
  if (row.some(value => value.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const knownHeaders = [
    "school", "type", "date", "PM", "math", "jpn", "sci", "soc", "border80", "border50",
    "pref", "area", "gender", "aptitude1", "aptitude2", "aptitude3", "aptitude1_jpn_main",
    "eligibility_type", "eligible_pref", "eligible_municipalities", "eligible_areas", "notes",
    "municipality", "area_jp"
  ];
  const headers = rows.shift().map(header => {
    const normalized = header.replace(/^\ufeff/, "").trim();
    return knownHeaders.find(name => name.toLowerCase() === normalized.toLowerCase()) || normalized;
  });
  return rows.map(values => Object.fromEntries(headers.map((header, index) => [header, (values[index] || "").trim()])));
}

function staticDataLoadError(stage, error) {
  const details = error instanceof Error ? error.message : String(error);
  const wrapped = new Error(`${stage}: ${details}`);
  wrapped.name = "StaticDataLoadError";
  wrapped.cause = error;
  return wrapped;
}

async function fetchStaticResponse(path) {
  let response;
  try {
    response = await fetch(path, { cache: "no-cache" });
  } catch (error) {
    throw staticDataLoadError(`fetch ${path}`, error);
  }
  if (!response.ok) {
    throw new Error(`fetch ${path}: HTTP ${response.status} ${response.statusText} (${response.url})`);
  }
  return response;
}

async function parseStaticJson(response, path) {
  try {
    return await response.json();
  } catch (error) {
    throw staticDataLoadError(`parse JSON ${path}`, error);
  }
}

async function parseStaticCsv(response, path, requiredHeaders) {
  let text;
  try {
    text = await response.text();
  } catch (error) {
    throw staticDataLoadError(`read CSV ${path}`, error);
  }
  let records;
  try {
    records = parseCsvText(text);
  } catch (error) {
    throw staticDataLoadError(`parse CSV ${path}`, error);
  }
  if (!records.length) throw new Error(`parse CSV ${path}: no data records found`);
  const headers = Object.keys(records[0]);
  const missing = requiredHeaders.filter(header => !headers.includes(header));
  if (missing.length) {
    throw new Error(`validate CSV ${path}: missing columns ${missing.join(", ")}; received ${headers.join(", ")}`);
  }
  return records;
}

function decodeCsvDate(value) {
  if (!value) return null;
  if (/^\d{3}$/.test(value)) {
    return `${Number(value.slice(0, 1))}/${Number(value.slice(1))}`;
  }
  if (/^\d{4}$/.test(value)) {
    return `${Number(value.slice(0, 2))}/${Number(value.slice(2))}`;
  }
  return value;
}

function sessionMatchesCsvTypeAndDate(record, school, session) {
  if (normalizeSchoolName(record.school) !== normalizeSchoolName(school.name)) return false;
  const recordType = String(record.type || "").trim();
  const recordDate = decodeCsvDate(record.date);
  if (recordType && ![session.examName, session.examType].some(value =>
    value && (String(value).includes(recordType) || recordType.includes(String(value)))
  )) {
    if (!recordDate || recordDate !== session.date) return false;
  }
  if (recordDate && session.date && recordDate !== session.date) return false;
  return true;
}

function getSessionEligibilityRule(school, session) {
  if (!school || !session) return null;
  const exact = schoolEligibilityRules.find(record =>
    normalizeSchoolName(record.school) === normalizeSchoolName(school.name) &&
    (!record.type || normalizeExamType(record.type) === normalizeExamType(session.examName || session.examType)) &&
    (!record.date || decodeCsvDate(record.date) === session.date)
  );
  if (exact) return exact;
  return schoolEligibilityRules.find(record =>
    normalizeSchoolName(record.school) === normalizeSchoolName(school.name) &&
    (!record.type && (!record.date || decodeCsvDate(record.date) === session.date))
  ) || null;
}

function getBirthplaceArea(prefecture, municipality) {
  if (!prefecture || !municipality) return null;
  const mapping = areaMappings.find(record =>
    normalizePrefecture(record.pref) === prefecture &&
    (municipality === record.municipality || municipality.includes(record.municipality) || record.municipality.includes(municipality))
  );
  return mapping ? { prefCode: recordPrefCode(mapping.pref), prefName: normalizePrefecture(mapping.pref), area: mapping.area } : null;
}

function recordPrefCode(value) {
  const names = { "東京都": "tokyo", "神奈川県": "kanagawa", "埼玉県": "saitama", "千葉県": "chiba" };
  return names[normalizePrefecture(value)] || String(value || "");
}

function matchesBirthplaceAndSchoolArea(school, session) {
  const birthplaceArea = getBirthplaceArea(state.birthplace?.prefecture, state.birthplace?.municipality);
  const record = session?.schoolArea && session?.schoolPref
    ? { area: session.schoolArea, pref: session.schoolPref }
    : legacySchoolRecords.find(item =>
      normalizeSchoolName(item.school) === normalizeSchoolName(school.name) &&
      (!item.type || String(item.type).trim() === String(session?.examName || session?.examType || "").trim()) &&
      (!item.date || decodeCsvDate(item.date) === session?.date)
    );
  if (!birthplaceArea || !record?.area || !record?.pref) return false;
  const schoolPrefCode = recordPrefCode(record.pref);
  if (schoolPrefCode === "tokyo" && birthplaceArea.prefCode === "tokyo") {
    if (birthplaceArea.area === record.area) return true;
    return AREA_ADJACENCY.tokyo[birthplaceArea.area]?.includes(record.area) || false;
  }
  if (birthplaceArea.prefCode !== schoolPrefCode) {
    return CROSS_PREFECTURE_AREA_ADJACENCY[birthplaceArea.prefCode]?.[birthplaceArea.area]?.[schoolPrefCode]
      ?.includes(record.area) || false;
  }
  if (birthplaceArea.area === record.area) return true;
  return AREA_ADJACENCY[birthplaceArea.prefCode]?.[birthplaceArea.area]?.includes(record.area) || false;
}

function matchesSchoolEligibility(rule, birthplace, school, session) {
  if (!birthplace) return false;
  if (!rule) return true;
  const type = String(rule.eligibility_type || "").trim();
  if (!type || type === "unrestricted") return true;
  const prefValues = splitCsvValues(rule.eligible_pref).map(normalizePrefecture);
  const municipalityValues = splitCsvValues(rule.eligible_municipalities);
  const areaValues = splitCsvValues(rule.eligible_areas);
  if (type === "prefecture") {
    return prefValues.length > 0 && prefValues.includes(birthplace.prefecture);
  }
  if (type === "municipality") {
    return municipalityValues.length > 0 && municipalityValues.some(value =>
      value !== "!" && (value === "*" || value === birthplace.municipality || birthplace.municipality?.startsWith(value))
    );
  }
  if (type === "area") {
    const birthplaceArea = getBirthplaceArea(birthplace.prefecture, birthplace.municipality);
    return areaValues.length > 0 && birthplaceArea && areaValues.includes(birthplaceArea.area);
  }
  if (type === "custom") {
    const prefMatch = !prefValues.length || prefValues.includes(birthplace.prefecture);
    const excludedMunicipalities = municipalityValues.filter(value => value.startsWith("!")).map(value => value.slice(1));
    const includedMunicipalities = municipalityValues.filter(value => !value.startsWith("!"));
    const municipalityMatch = (!excludedMunicipalities.length || !excludedMunicipalities.some(value =>
      value === birthplace.municipality || birthplace.municipality?.startsWith(value)
    )) && (!includedMunicipalities.length || includedMunicipalities.some(value =>
      value === "*" || value === birthplace.municipality || birthplace.municipality?.startsWith(value)
    ));
    const birthplaceArea = getBirthplaceArea(birthplace.prefecture, birthplace.municipality);
    const areaMatch = !areaValues.length || (birthplaceArea && areaValues.includes(birthplaceArea.area));
    return prefMatch && municipalityMatch && areaMatch;
  }
  return false;
}

function formatEligibilitySummary(school, session) {
  const rule = getSessionEligibilityRule(school, session);
  if (!rule) return "出願資格を確認できません";
  const typeLabels = { unrestricted: "居住地による独自制限なし", prefecture: "指定都県内居住", municipality: "指定市区町村内居住", area: "指定エリア内居住", custom: "複合条件" };
  const parts = [typeLabels[rule.eligibility_type] || "出願資格を確認できません"];
  if (rule.eligible_pref) parts.push(`都県：${rule.eligible_pref}`);
  if (rule.eligible_municipalities) parts.push(`市区町村：${rule.eligible_municipalities}`);
  if (rule.eligible_areas) parts.push(`エリア：${rule.eligible_areas}`);
  if (rule.notes) parts.push(rule.notes);
  return `出願資格：${parts.join(" / ")}`;
}

function canAttendExamSession(school, session) {
  if (session?.supersededByCsv) return false;
  if (!canAttendSchool(school)) return false;
  if (!state.birthplace) return false;
  const rule = getSessionEligibilityRule(school, session);
  if (!matchesSchoolEligibility(rule, state.birthplace, school, session)) return false;
  if (!matchesBirthplaceAndSchoolArea(school, session)) return false;
  if (session?.eligibilityRule === "kudan_a") {
    return state.birthplace?.prefecture === "東京都" && state.birthplace.municipalityId === "tokyo_chiyoda";
  }
  if (session?.eligibilityRule === "kudan_b") {
    return state.birthplace?.prefecture === "東京都" && state.birthplace.municipalityId !== "tokyo_chiyoda";
  }
  return true;
}

function csvPrefecture(code) {
  return ({ tokyo: "東京都", kanagawa: "神奈川県", saitama: "埼玉県", chiba: "千葉県" })[code] ||
    normalizePrefecture(code);
}

function csvGender(value) {
  return value === "男子校" ? "男子" : value === "女子校" ? "女子" : "共学";
}

function getCsvSchoolCategory(name) {
  if (/^筑波大学附属/.test(name)) return "national";
  if (/九段中等教育/.test(name) ||
    /^(東京都立|神奈川県立|千葉県立|埼玉県立|都立|県立|市立|区立|横浜市立|川崎市立)/.test(name)) {
    return "public_integrated";
  }
  return "private";
}

function createCsvExamSession(record, schoolId, index, kind) {
  const date = decodeCsvDate(record.date);
  const period = String(record.PM).toUpperCase() === "TRUE" ? "午後" : "午前";
  const recordType = String(record.type || "").trim();
  const yotsuya50 = Number(record.border50);
  const yotsuya80 = Number(record.border80);
  const sessionId = `${schoolId}_csv_${kind}_${String(index + 1).padStart(3, "0")}`;
  const session = {
    id: sessionId,
    schoolId,
    date,
    period,
    periodSource: "confirmed",
    examName: recordType || null,
    examType: recordType || null,
    subjects: null,
    yotsuya50: Number.isFinite(yotsuya50) && yotsuya50 > 0 ? yotsuya50 : null,
    yotsuya80: Number.isFinite(yotsuya80) && yotsuya80 > 0 ? yotsuya80 : null,
    dataYear: null,
    source: "shutoken CSV",
    verified: true,
    schoolArea: record.area || null,
    schoolPref: record.pref || null,
    examKind: kind
  };
  if (/九段中等教育/.test(record.school)) {
    const type = normalizeExamType(recordType);
    if (type === "a") session.eligibilityRule = "kudan_a";
    if (type === "b") session.eligibilityRule = "kudan_b";
  }
  if (kind === "normal") {
    session.subjectPoints = {
      math: Number(record.math) || 0,
      japanese: Number(record.jpn) || 0,
      science: Number(record.sci) || 0,
      social: Number(record.soc) || 0
    };
    session.subjects = Object.entries(session.subjectPoints)
      .filter(([, points]) => points > 0).map(([key]) => key);
  } else {
    session.aptitudePoints = {
      aptitude1: Number(record.aptitude1) || 0,
      aptitude2: Number(record.aptitude2) || 0,
      aptitude3: Number(record.aptitude3) || 0
    };
    session.aptitude1JapaneseMain = String(record.aptitude1_jpn_main).toUpperCase() === "TRUE";
  }
  return session;
}

function mergeSessionData(target, source) {
  const protectedKeys = new Set(["id", "schoolId"]);
  Object.entries(source).forEach(([key, value]) => {
    if (protectedKeys.has(key) || value == null || value === "") return;
    if (target[key] == null || target[key] === "" ||
      (Array.isArray(target[key]) && !target[key].length)) {
      target[key] = value;
      return;
    }
    if (JSON.stringify(target[key]) !== JSON.stringify(value) &&
      ["yotsuya50", "yotsuya80", "examType", "subjects", "subjectPoints", "aptitudePoints"].includes(key)) {
      console.warn("学校データの不整合を検出しました。", {
        school: target.schoolName || target.schoolId,
        date: target.date,
        period: target.period,
        key,
        existing: target[key],
        incoming: value,
        sources: [target.source || "schools.json", source.source || "CSV"]
      });
    }
  });
}

function sessionTypeKey(session) {
  return String(session.examName || session.examType || "").trim().toLowerCase();
}

function sessionSubjectsKey(session) {
  return JSON.stringify(session.subjectPoints || session.aptitudePoints || session.subjects || []);
}

function mergeAndDeduplicateExamSessions() {
  schools.forEach(school => {
    let sessions = school.examSessions;
    const csvByKey = new Map();
    sessions.filter(session => session.examKind).forEach(session => {
      const key = [
        session.date || "",
        session.period || "",
        session.examKind,
        sessionTypeKey(session),
        sessionSubjectsKey(session)
      ].join("|");
      const existing = csvByKey.get(key);
      if (existing) {
        mergeSessionData(existing, session);
        console.info("CSV内の同一入試回を統合しました。", {
          school: school.name,
          date: session.date,
          period: session.period,
          sources: ["shutoken CSV", "shutoken CSV"],
          type: session.examType || session.examName || session.examKind,
          subjects: sessionSubjectsKey(session),
          result: "統合"
        });
      } else {
        csvByKey.set(key, session);
      }
    });
    const csvSessions = [...csvByKey.values()];
    sessions = [...sessions.filter(session => !session.examKind), ...csvSessions];
    const legacySessions = sessions.filter(session => !session.examKind);
    const genericLegacySessions = legacySessions.filter(legacy =>
      !sessionTypeKey(legacy) && !legacy.subjects?.length &&
      !legacy.subjectPoints && !legacy.aptitudePoints
    );
    const csvCandidatesForLegacy = legacy => {
      const onDate = csvSessions.filter(csvSession => csvSession.date === legacy.date);
      if (legacy.periodSource === "defaulted") {
        return onDate.length === 1 ? onDate : [];
      }
      return onDate.filter(csvSession => csvSession.period === legacy.period);
    };
    genericLegacySessions.forEach(legacy => {
      const onDate = csvSessions.filter(csvSession => csvSession.date === legacy.date);
      const samePeriod = onDate.filter(csvSession => csvSession.period === legacy.period);
      const candidates = csvCandidatesForLegacy(legacy);
      const candidate = candidates.length === 1 ? candidates[0] : null;
      const matchingLegacy = candidate
        ? genericLegacySessions.filter(item => csvCandidatesForLegacy(item).includes(candidate))
        : [];
      if (candidate && matchingLegacy.length === 1) {
        mergeSessionData(legacy, candidate);
        legacy.yotsuya50 = candidate.yotsuya50;
        legacy.yotsuya80 = candidate.yotsuya80;
        legacy.verified = candidate.verified;
        legacy.source = candidate.source;
        legacy.examKind = candidate.examKind;
        legacy.schoolName = school.name;
        if (legacy.periodSource === "defaulted") {
          legacy.period = candidate.period;
          legacy.periodSource = "confirmed";
        }
        candidate._mergedInto = legacy.id;
      } else if (
        (legacy.periodSource === "defaulted" && onDate.length > 0) ||
        (legacy.periodSource !== "defaulted" && samePeriod.length > 1) ||
        (candidate && matchingLegacy.length > 1)
      ) {
        legacy.supersededByCsv = true;
      }
    });
    const merged = sessions.filter(session => !session._mergedInto);
    const unique = [];
    const keyed = new Map();
    merged.forEach(session => {
      const key = [
        session.date || "",
        session.period || "",
        session.examKind || "unknown",
        sessionTypeKey(session),
        sessionSubjectsKey(session)
      ].join("|");
      const duplicate = keyed.get(key);
      if (!duplicate) {
        session.schoolName = school.name;
        keyed.set(key, session);
        unique.push(session);
        return;
      }
      mergeSessionData(duplicate, session);
      console.info("同一入試回の重複データを統合しました。", {
        school: school.name,
        date: session.date,
        period: session.period,
        sources: [duplicate.source || "schools.json", session.source || "CSV"],
        type: session.examType || session.examName || session.examKind,
        subjects: sessionSubjectsKey(session),
        result: "統合"
      });
    });
    school.examSessions = unique;
  });
}

function integrateCsvSchools() {
  let normalIndex = 0;
  csvNormalRecords.forEach(record => {
    const name = record.school.trim();
    let school = schools.find(item => normalizeSchoolName(item.name) === normalizeSchoolName(name));
    if (!school) {
      school = {
        id: 10000 + normalIndex,
        name,
        pref: csvPrefecture(record.pref),
        type: csvGender(record.gender),
        level: null,
        category: "進学校",
        schoolType: getCsvSchoolCategory(name),
        eligibility: { type: "none", verified: true },
        examSessions: []
      };
      schools.push(school);
    }
    school.examSessions.push(createCsvExamSession(record, school.id, normalIndex, "normal"));
    normalIndex += 1;
  });
  let aptitudeIndex = 0;
  csvAptitudeRecords.forEach(record => {
    const name = record.school.trim();
    let school = schools.find(item => normalizeSchoolName(item.name) === normalizeSchoolName(name));
    if (!school) {
      school = {
        id: 20000 + aptitudeIndex,
        name,
        pref: csvPrefecture(record.pref),
        type: csvGender(record.gender),
        level: null,
        category: "公立中高一貫",
        schoolType: "public_integrated",
        eligibility: { type: "none", verified: true },
        examSessions: []
      };
      schools.push(school);
    }
    school.examSessions.push(createCsvExamSession(record, school.id, aptitudeIndex, "aptitude"));
    aptitudeIndex += 1;
  });
  mergeAndDeduplicateExamSessions();
  return { normal: normalIndex, aptitude: aptitudeIndex };
}

async function loadStaticData() {
  staticDataError = null;
  const [
    municipalityResponse,
    commuteResponse,
    schoolResponse,
    eligibilityResponse,
    areaResponse,
    school100Response,
    tekiseiResponse
  ] = await Promise.all([
    fetchStaticResponse(MUNICIPALITIES_URL),
    fetchStaticResponse(COMMUTE_TIMES_URL),
    fetchStaticResponse("data/schools.json"),
    fetchStaticResponse("shutoken_school_eligibility.csv"),
    fetchStaticResponse("shutoken_area_mapping.csv"),
    fetchStaticResponse("shutoken_100_schools-v5.csv"),
    fetchStaticResponse("shutoken_tekisei_schools-v4.csv")
  ]);
  const municipalityDocument = await parseStaticJson(municipalityResponse, MUNICIPALITIES_URL);
  const commuteData = await parseStaticJson(commuteResponse, COMMUTE_TIMES_URL);
  const schoolDocument = await parseStaticJson(schoolResponse, "data/schools.json");
  schoolEligibilityRules = await parseStaticCsv(eligibilityResponse, "shutoken_school_eligibility.csv", [
    "school", "type", "date", "eligibility_type", "eligible_pref", "eligible_municipalities", "eligible_areas", "notes"
  ]);
  areaMappings = await parseStaticCsv(areaResponse, "shutoken_area_mapping.csv", [
    "pref", "municipality", "area", "area_jp"
  ]);
  csvNormalRecords = (await parseStaticCsv(school100Response, "shutoken_100_schools-v5.csv", [
    "school", "type", "date", "PM", "math", "jpn", "sci", "soc", "border80", "border50", "pref", "area", "gender"
  ])).filter(record => record.school);
  csvAptitudeRecords = (await parseStaticCsv(tekiseiResponse, "shutoken_tekisei_schools-v4.csv", [
    "school", "type", "date", "PM", "aptitude1", "aptitude2", "aptitude3", "border80", "border50",
    "pref", "area", "gender", "aptitude1_jpn_main"
  ])).filter(record => record.school);
  legacySchoolRecords = [...csvNormalRecords, ...csvAptitudeRecords];
  csvAreaCount = areaMappings.filter(record => record.pref && record.municipality && record.area).length;
  if (!municipalityDocument || !municipalityDocument.prefectures ||
    typeof municipalityDocument.prefectures !== "object" || Array.isArray(municipalityDocument.prefectures)) {
    throw new Error(`validate ${MUNICIPALITIES_URL}: expected a prefectures object`);
  }
  if (!commuteData || typeof commuteData !== "object" || Array.isArray(commuteData)) {
    throw new Error(`validate ${COMMUTE_TIMES_URL}: expected an object`);
  }
  if (!schoolDocument || !Array.isArray(schoolDocument.schools)) {
    throw new Error("validate data/schools.json: expected a schools array");
  }
  const invalidSchool = schoolDocument.schools.find(record =>
    !record || !Number.isFinite(Number(record.id)) || !record.name || !record.prefecture ||
    !Array.isArray(record.examSessions)
  );
  if (invalidSchool) {
    throw new Error(`validate data/schools.json: invalid school record (id=${invalidSchool.id ?? "missing"})`);
  }
  const municipalityPrefixes = {
    "東京都": "tokyo", "神奈川県": "kanagawa", "埼玉県": "saitama", "千葉県": "chiba"
  };
  municipalityData = Object.entries(municipalityDocument.prefectures).flatMap(([prefecture, names]) => {
    if (!Array.isArray(names) || !municipalityPrefixes[prefecture]) {
      throw new Error(`validate ${MUNICIPALITIES_URL}: invalid prefecture data (${prefecture})`);
    }
    return names.map((municipality, index) => ({
      id: prefecture === "東京都" && municipality === "千代田区"
        ? "tokyo_chiyoda"
        : `${municipalityPrefixes[prefecture]}_${String(index + 1).padStart(3, "0")}`,
      prefecture,
      municipality,
      representativeStation: null,
      latitude: null,
      longitude: null,
      stationLatitude: null,
      stationLongitude: null,
      stationSource: null,
      verified: false
    }));
  });
  commuteTimes = commuteData;
  try {
    schools = schoolDocument.schools.map(record => ({
      id: Number(record.id),
      name: record.name,
      pref: record.prefecture,
      type: record.gender,
      level: record.legacyLevel,
      category: getSchoolCategory(record.name),
      schoolType: record.schoolType,
      eligibility: record.eligibility || { type: "custom", verified: false },
      examSessions: record.examSessions.map(session => ({
        ...session,
        schoolId: Number(record.id),
        source: session.source || session.sourceTest || null
      }))
    }));
  } catch (error) {
    throw staticDataLoadError("normalize data/schools.json records", error);
  }
  let csvCounts;
  try {
    csvCounts = integrateCsvSchools();
  } catch (error) {
    throw staticDataLoadError("integrate school CSV records", error);
  }
  csvLoadWarnings = [];
  if (csvCounts.normal !== 354) csvLoadWarnings.push(`通常入試件数が仕様期待値354件と異なります：${csvCounts.normal}件`);
  if (csvCounts.aptitude !== 61) csvLoadWarnings.push(`適性検査型件数が仕様期待値61件と異なります：${csvCounts.aptitude}件`);
  if (csvAreaCount !== 191) csvLoadWarnings.push(`出生地対応件数が仕様期待値191件と異なります：${csvAreaCount}件`);
  const importedCsvSessions = schools.flatMap(school => school.examSessions)
    .filter(session => session.examKind && session.source === "shutoken CSV");
  const csvSessionsMissingVerifiedCutoff = importedCsvSessions.filter(session =>
    !session.verified || !Number.isFinite(session.yotsuya50) || session.yotsuya50 <= 0
  );
  if (csvSessionsMissingVerifiedCutoff.length) {
    csvLoadWarnings.push(`CSV入試回の50％偏差値を確認できないデータがあります：${csvSessionsMissingVerifiedCutoff.length}件`);
  }
  csvLoadWarnings.forEach(warning => console.warn(warning));
  if (!schools.some(school =>
    normalizeSchoolName(school.name) === normalizeSchoolName(kudanSchool.name)
  )) {
    schools.push(kudanSchool);
  }
  staticDataLoaded = true;
  console.info("学校情報を読み込みました。", {
    normalExamCount: csvNormalRecords.length,
    aptitudeExamCount: csvAptitudeRecords.length,
    linkedCsvSessionCount: importedCsvSessions.length,
    csvSessionsWithVerifiedCutoff: importedCsvSessions.length - csvSessionsMissingVerifiedCutoff.length,
    birthplaceAreaCount: csvAreaCount,
    schoolCount: schools.length,
    examSessionCount: schools.reduce((total, school) => total + school.examSessions.length, 0)
  });
}

function populateMunicipalityChoices() {
  const prefecture = $("birthplacePref").value;
  const search = $("birthplaceSearch").value.trim().toLowerCase();
  const select = $("birthplaceMunicipality");
  const matches = municipalityData.filter(item => item.prefecture === prefecture &&
    (!search || item.municipality.toLowerCase().includes(search))
  );
  select.innerHTML = `<option value="">市区町村を選択</option>${matches.map(item =>
    `<option value="${escapeHtml(item.id)}">${escapeHtml(item.municipality)}</option>`
  ).join("")}`;
  if (state.birthplace?.prefecture === prefecture && matches.some(item => item.id === state.birthplace.municipalityId)) {
    select.value = state.birthplace.municipalityId;
  }
  saveBirthplaceSelection();
}

function saveBirthplaceSelection() {
  const item = municipalityData.find(municipality => municipality.id === $("birthplaceMunicipality").value);
  if (!item) {
    if ($("birthplaceStation")) $("birthplaceStation").textContent = "代表駅が未確認の場合は通学時間を表示しません。";
    state.birthplace = null;
    return;
  }
  state.birthplace = {
    prefecture: item.prefecture,
    municipality: item.municipality,
    municipalityId: item.id,
    representativeStation: item.representativeStation || null
  };
  $("birthplaceStation").textContent = item.representativeStation
    ? `代表駅：${item.representativeStation}${item.verified ? "" : "（未確認）"}`
    : "通学時間を確認できません。";
  if (state.gender) renderSchools("setupSchoolList", "setupSchoolSearch");
  saveGameState();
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

function sessionSortValue(session) {
  const examSession = typeof session === "string" ? getExamSessionById(session) : session;
  if (!examSession) return Number.MAX_SAFE_INTEGER;
  const match = examSession.date?.match(/^(\d+)\/(\d+)$/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const periodOrder = examSession.period === "午前" ? 0 : examSession.period === "午後" ? 2 : 1;
  return Number(match[1]) * 10000 + Number(match[2]) * 100 + periodOrder;
}

function getExamSessionById(sessionId) {
  for (const school of schools) {
    const session = school.examSessions.find(item => item.id === sessionId);
    if (session) return { ...session, schoolId: school.id, school };
  }
  return null;
}

function getExamSession(schoolId, sessionId) {
  const school = schoolById(schoolId);
  if (!school) return null;
  const session = school.examSessions.find(item => item.id === sessionId);
  return session ? { ...session, schoolId: school.id, school } : null;
}

function getDefaultExamSession(school) {
  return school?.examSessions.filter(session => !session.supersededByCsv)
    .slice().sort((left, right) => sessionSortValue(left.id) - sessionSortValue(right.id))[0] || null;
}

function getApplicationSlots(month) {
  const grouped = new Map();
  schools.forEach(school => {
    school.examSessions.filter(session => !session.supersededByCsv && session.date &&
      Number(session.date.split("/")[0]) === month).forEach(session => {
      const key = `${session.date}_${session.period === "午後" ? "pm" : "am"}`;
      if (!grouped.has(key)) grouped.set(key, { key, date: session.date, period: session.period, sessions: [] });
      grouped.get(key).sessions.push({ school, session });
    });
  });
  return [...grouped.values()].sort((left, right) => {
    const dateOrder = sessionSortValue(left.sessions[0].session.id) - sessionSortValue(right.sessions[0].session.id);
    return dateOrder;
  });
}

function getExamLimit(month) {
  return month === 1 ? JANUARY_EXAM_LIMIT : FEBRUARY_EXAM_LIMIT;
}

function renderSelectionSlot() {
  const element = $("examSlotControls");
  const menu = $("examDateMenu");
  if (!element || !["january", "february"].includes(state.applicationStage)) {
    if (element) element.innerHTML = "";
    if (menu) menu.innerHTML = "";
    return;
  }
  const month = state.applicationStage === "january" ? 1 : 2;
  const slots = getApplicationSlots(month);
  const selectedCount = state.route.filter(entry =>
    Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === month
  ).length;
  element.innerHTML = `<b>${month}月入試：選択済み ${selectedCount}校 / ${getExamLimit(month)}校</b><p>${month === 1
    ? "1月の入試回一覧から最大4回まで選択できます。"
    : "日程メニューから受験枠を切り替えて選択できます。同じ日程枠は1回までです。"} 出生地・性別の受験資格を満たす入試回のみ選択できます。</p>`;
  if (month === 1) {
    menu.innerHTML = "";
    return;
  }
  const selectedSlots = new Set(state.route
    .map(entry => getExamSessionById(entry.sessionId))
    .filter(session => Number(session?.date.split("/")[0]) === 2)
    .map(session => `${session.date}_${session.period === "午後" ? "pm" : "am"}`));
  if (!slots.some(slot => slot.key === state.selectedFebruarySlot)) {
    state.selectedFebruarySlot = slots[0]?.key || null;
  }
  menu.innerHTML = slots.map(slot => {
    const active = slot.key === state.selectedFebruarySlot;
    const selected = selectedSlots.has(slot.key);
    return `<button type="button" class="${active ? "active " : ""}${selected ? "selected" : ""} secondary" aria-pressed="${active}" onclick="selectFebruarySlot('${escapeHtml(slot.key)}')">${escapeHtml(slot.date)} ${slot.period === "午後" ? "PM" : "AM"}</button>`;
  }).join("") || '<span class="small">2月の日程データがありません。</span>';
}

function selectFebruarySlot(slotKey) {
  if (!getApplicationSlots(2).some(slot => slot.key === slotKey)) {
    toast("登録されていない2月の日程です。");
    return;
  }
  state.selectedFebruarySlot = slotKey;
  renderSelectionSlot();
  renderSchools("examSchoolList", "examSchoolSearch");
  saveGameState();
}

function calculatePassProbability(currentDeviation, hensachi50, hensachi80) {
  if (![currentDeviation, hensachi50, hensachi80].every(Number.isFinite) || hensachi80 <= hensachi50) return null;
  const k = Math.log(4) / (hensachi80 - hensachi50);
  return 100 / (1 + Math.exp(-k * (currentDeviation - hensachi50)));
}

function calculatePrivatePassProbability(currentDeviation, session) {
  return ["private", "national"].includes(session?.schoolType || session?.school?.schoolType)
    ? calculatePassProbability(currentDeviation, session.yotsuya50, session.yotsuya80)
    : null;
}

function calculatePublicPassProbability(currentDeviation, session) {
  return session?.schoolType === "public_integrated" || session?.school?.schoolType === "public_integrated"
    ? calculatePassProbability(currentDeviation, session.yotsuya50, session.yotsuya80)
    : null;
}

function verifiedSessionValue(session, key) {
  const inconsistent = Number.isFinite(session?.yotsuya50) && Number.isFinite(session?.yotsuya80) &&
    session.yotsuya80 <= session.yotsuya50;
  const source = session?.source || session?.sourceTest;
  const csvVerified = source === "shutoken CSV" && Number.isFinite(session?.[key]);
  return !inconsistent && session?.verified === true && (csvVerified || (Number.isInteger(session.dataYear) && Boolean(source))) &&
    Number.isFinite(session[key]) ? session[key] : null;
}

function passProbabilityForSession(currentDeviation, session) {
  return assessSession(session, currentDeviation).probability;
}

function assessSession(session, currentDeviation) {
  const school = session?.school || schoolById(session?.schoolId);
  const score = Number.isFinite(currentDeviation) ? currentDeviation : getCurrentDeviation();
  const hensachi50 = verifiedSessionValue(session, "yotsuya50");
  const hensachi80 = verifiedSessionValue(session, "yotsuya80");
  if (hensachi50 != null && hensachi80 != null) {
    const probability = calculatePassProbability(score, hensachi50, hensachi80);
    if (Number.isFinite(probability)) {
      return {
        probability,
        grade: getMockExamRank(probability),
        provisional: false,
        source: "exam_cutoffs",
        reason: "50％・80％偏差値と入試科目に対応する現在の成績を使用"
      };
    }
  }
  if (Number.isFinite(session?.yotsuya50) && Number.isFinite(session?.yotsuya80) &&
    session.yotsuya80 > session.yotsuya50) {
    const probability = calculatePassProbability(score, session.yotsuya50, session.yotsuya80);
    if (Number.isFinite(probability)) {
      return {
        probability,
        grade: getMockExamRank(probability),
        provisional: true,
        source: "available_cutoffs",
        reason: "入手できた偏差値情報を用いた暫定判定"
      };
    }
  }
  const difficulty = Number.isFinite(school?.level) ? school.level :
    Number.isFinite(school?.legacyLevel) ? school.legacyLevel : null;
  const probability = difficulty == null
    ? 50
    : 100 / (1 + Math.exp(-0.15 * (score - difficulty)));
  return {
    probability,
    grade: getMockExamRank(probability),
    provisional: true,
    source: difficulty == null ? "neutral_default" : "game_difficulty",
    reason: difficulty == null
      ? "利用可能な成績・難易度情報がないため中立値を使用"
      : "ゲーム内の難易度と現在の成績を比較"
  };
}

function validateSchoolExamSessions() {
  schools.forEach(school => school.examSessions.forEach(session => {
    if (Number.isFinite(session.yotsuya50) && Number.isFinite(session.yotsuya80) &&
      session.yotsuya80 <= session.yotsuya50) {
      console.warn(`入試回「${session.id}」の偏差値データが不整合のため、合格可能性の計算対象から除外しました。`);
    }
  }));
  csvNormalRecords.forEach(record => {
    if (!record.school || !record.pref || !record.area) console.warn("通常入試CSVに学校名・都県・エリアが欠けています。");
    if (![record.border50, record.border80].every(value => Number.isFinite(Number(value)))) {
      console.warn(`通常入試CSVの偏差値が数値ではありません：${record.school} ${record.type}`);
    }
  });
  csvAptitudeRecords.forEach(record => {
    if (!record.school || !record.pref || !record.area) console.warn("適性検査型CSVに学校名・都県・エリアが欠けています。");
    if (![record.border50, record.border80, record.aptitude1, record.aptitude2, record.aptitude3]
      .every(value => Number.isFinite(Number(value)))) {
      console.warn(`適性検査型CSVに数値以外のデータがあります：${record.school} ${record.type}`);
    }
  });
}

function getMockExamRank(probability) {
  if (!Number.isFinite(probability)) return "C";
  if (probability >= 80) return "A";
  if (probability >= 60) return "B";
  if (probability >= 40) return "C";
  if (probability >= 20) return "D";
  return "E";
}

function getMockExamRankRange(probability) {
  const rank = getMockExamRank(probability);
  return ({
    A: "80％以上", B: "60～79％", C: "40～59％", D: "20～39％", E: "20％未満"
  })[rank] || "40～59％";
}

function getProbabilityBand(probability) {
  if (!Number.isFinite(probability)) return "狙い目";
  if (probability >= 80) return "滑り止め";
  if (probability >= 40) return "狙い目";
  return "難しい";
}

function weightedAptitudeScore(scoreGetter, weights) {
  let weighted = 0;
  let total = 0;
  Object.entries(weights).forEach(([key, weight]) => {
    const score = scoreGetter(key);
    if (weight > 0 && Number.isFinite(score)) {
      weighted += score * weight;
      total += weight;
    }
  });
  return total > 0 ? weighted / total : null;
}

function aptitudeDeviationForSession(session, scoreGetter) {
  if (!session?.aptitudePoints) return null;
  const japaneseMain = session.aptitude1JapaneseMain === true;
  const aptitude1Weights = japaneseMain
    ? { japanese: 1 }
    : { math: 0.4, science: 0.4, social: 0.2 };
  const aptitude2Weights = japaneseMain
    ? { math: 0.4, science: 0.4, social: 0.2 }
    : { japanese: 1 };
  const aptitudeValues = [];
  const points = session.aptitudePoints;
  if (points.aptitude1 > 0) {
    const score = weightedAptitudeScore(scoreGetter, aptitude1Weights);
    if (Number.isFinite(score)) aptitudeValues.push({ score, points: points.aptitude1 });
  }
  if (points.aptitude2 > 0) {
    const score = weightedAptitudeScore(scoreGetter, aptitude2Weights);
    if (Number.isFinite(score)) aptitudeValues.push({ score, points: points.aptitude2 });
  }
  if (points.aptitude3 > 0) {
    const score = weightedAptitudeScore(scoreGetter, { math: 0.8, science: 0.2 });
    if (Number.isFinite(score)) aptitudeValues.push({ score, points: points.aptitude3 });
  }
  if (!aptitudeValues.length) return null;
  const totalPoints = aptitudeValues.reduce((sum, value) => sum + value.points, 0);
  const aptitudeScore = aptitudeValues.reduce((sum, value) => sum + value.score * value.points, 0) / totalPoints;
  const thinking = Number.isFinite(state.juku.thinkingAbility) ? state.juku.thinkingAbility : 50;
  return Math.round((aptitudeScore + (thinking - 50) / 10) * 10) / 10;
}

function currentDeviationForSession(session) {
  const getScore = key => {
    const name = subjects.find(subject => subject.key === key)?.name;
    return state.juku.last?.subjectDevs?.[key] ?? state.juku.last?.scores?.[name] ?? null;
  };
  if (session?.examKind === "aptitude") {
    return aptitudeDeviationForSession(session, getScore);
  }
  if (session?.examKind === "normal" && session.subjectPoints) {
    let weighted = 0;
    let total = 0;
    Object.entries(session.subjectPoints).forEach(([key, points]) => {
      const score = getScore(key);
      if (points > 0 && Number.isFinite(score)) {
        weighted += score * points;
        total += points;
      }
    });
    return total > 0 ? Math.round(weighted / total * 10) / 10 : null;
  }
  if (!session?.subjects?.length) return null;
  const keys = getExamSubjectKeys(session);
  if (!keys) return null;
  const values = keys.map(key => getScore(key));
  return values.length === session.subjects.length && values.every(Number.isFinite)
    ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10) / 10
    : null;
}

function deviationFromMockScores(session, scores, overall) {
  if (session?.examKind === "aptitude") {
    const getter = key => scores[subjects.find(subject => subject.key === key)?.name];
    return aptitudeDeviationForSession(session, getter);
  }
  if (session?.examKind === "normal" && session.subjectPoints) {
    let weighted = 0;
    let total = 0;
    Object.entries(session.subjectPoints).forEach(([key, points]) => {
      const score = scores[subjects.find(subject => subject.key === key)?.name];
      if (points > 0 && Number.isFinite(score)) {
        weighted += score * points;
        total += points;
      }
    });
    return total > 0 ? Math.round(weighted / total * 10) / 10 : null;
  }
  if (!session?.subjects?.length) return null;
  const keys = getExamSubjectKeys(session);
  if (!keys) return null;
  const values = keys.map(key => scores[subjects.find(subject => subject.key === key)?.name]);
  return values.every(Number.isFinite)
    ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10) / 10
    : null;
}

function formatSessionLabel(session) {
  if (!session) return "入試回不明";
  if (!session.date) return `日程未確認${session.examName ? `・${session.examName}` : ""}`;
  const period = session.period === "午後" ? "午後" : "午前";
  const periodNote = session.periodSource === "defaulted" ? "（午前扱い）" : "";
  return `${session.date} ${period}${periodNote}${session.examType ? `・${session.examType}` : ""}`;
}

function migrateState(saved) {
  if (!saved || typeof saved !== "object") return null;
  const migrated = { ...createState(), ...saved, version: 3 };
  migrated.juku = { ...createJuku(), ...(saved.juku || {}) };
  migrated.juku.thinkingAbility = clamp(Number.isFinite(Number(migrated.juku.thinkingAbility))
    ? Number(migrated.juku.thinkingAbility) : 50, 0, 100);
  migrated.juku.learningEfficiency = Number.isFinite(Number(migrated.juku.learningEfficiency))
    ? Number(migrated.juku.learningEfficiency) : 1;
  migrated.setupStep = [1, 2, 3].includes(saved.setupStep) ? saved.setupStep : 1;
  migrated.juku.history = Array.isArray(saved.juku?.history) ? saved.juku.history : [];
  migrated.juku.mockHistory = Array.isArray(saved.juku?.mockHistory) ? saved.juku.mockHistory : [];
  const originalRoute = Array.isArray(saved.route) ? saved.route : [];
  migrated.route = originalRoute.map(entry => {
    const school = schoolById(entry.schoolId);
    const legacySession = String(entry.session || "").match(/^(\d+\/\d+)(AM|PM)?$/);
    const candidates = school?.examSessions.filter(session => legacySession && session.date === legacySession[1]) || [];
    const matchedSession = candidates.find(session =>
      session.date === legacySession[1] &&
      (!legacySession[2] || session.period === (legacySession[2] === "PM" ? "午後" : "午前"))
    ) || (candidates.length === 1 ? candidates[0] : null);
    return {
      ...entry,
      sessionId: entry.sessionId || matchedSession?.id || null,
      session: matchedSession ? formatSessionLabel(matchedSession) : entry.session || "入試回不明"
    };
  });
  const knownEntries = migrated.route.filter(entry => entry.sessionId && getExamSessionById(entry.sessionId));
  const unresolvedEntries = migrated.route.filter(entry => !entry.sessionId || !getExamSessionById(entry.sessionId));
  const savedExamEntries = Array.isArray(saved.examEntries) ? saved.examEntries : [];
  const unresolvedExamEntries = savedExamEntries.filter(entry =>
    !entry.examSessionId || !getExamSessionById(entry.examSessionId)
  );
  migrated.legacyUnassignedExamEntries = [
    ...(Array.isArray(saved.legacyUnassignedExamEntries) ? saved.legacyUnassignedExamEntries : []),
    ...unresolvedEntries,
    ...unresolvedExamEntries
  ];
  migrated.migrationNeedsReview = Boolean(saved.migrationNeedsReview || unresolvedEntries.length || unresolvedExamEntries.length);
  migrated.route = knownEntries;
  migrated.examResults = Array.isArray(saved.examResults) ? saved.examResults.map(result => {
    const { hensachi50, hensachi80, ...savedResult } = result;
    const legacySession = String(result.session || "").match(/^(\d+\/\d+)(AM|PM)?$/);
    const routeEntry = migrated.route.find(entry => {
      if (entry.schoolId !== result.schoolId) return false;
      if (result.sessionId && entry.sessionId === result.sessionId) return true;
      const session = getExamSession(entry.schoolId, entry.sessionId);
      return legacySession && session?.date === legacySession[1] &&
        (!legacySession[2] || session.period === (legacySession[2] === "PM" ? "午後" : "午前"));
    });
    const session = getExamSession(result.schoolId, routeEntry?.sessionId);
    const month = Number(session?.date.split("/")[0]);
    return {
      ...savedResult,
      sessionId: result.sessionId || routeEntry?.sessionId || null,
      session: session ? formatSessionLabel(session) : result.session,
      stage: result.stage || (month === 1 ? "january" : month === 2 ? "february" : null)
    };
  }) : [];
  migrated.examEntries = savedExamEntries.length ? savedExamEntries.filter(entry =>
    entry.examSessionId && getExamSessionById(entry.examSessionId)
  ) : migrated.route.map((entry, index) => ({
    examEntryId: `legacy-entry-${index + 1}`,
    schoolId: entry.schoolId,
    examSessionId: entry.sessionId,
    month: Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]),
    result: migrated.examResults.find(result => result.schoolId === entry.schoolId && result.session === entry.session)?.pass ?? null,
    procedureStatus: "not_started"
  }));
  migrated.admissionProgress = { ...createState().admissionProgress, ...(saved.admissionProgress || {}) };
  migrated.firstChoiceSessionId ||= getDefaultExamSession(schoolById(migrated.firstChoice))?.id || null;
  migrated.secondChoiceSessionId ||= getDefaultExamSession(schoolById(migrated.secondChoice))?.id || null;
  migrated.thirdChoiceSessionId ||= getDefaultExamSession(schoolById(migrated.thirdChoice))?.id || null;
  migrated.recommendationEvents = { ...createState().recommendationEvents, ...(saved.recommendationEvents || {}) };
  migrated.selectedFebruarySlot = saved.selectedFebruarySlot || null;
  if (!migrated.birthplace && saved.birthplace?.municipalityId) {
    migrated.birthplace = saved.birthplace;
    migrated.birthplace.municipality = saved.birthplace.municipality || municipalityData.find(item =>
      item.id === saved.birthplace.municipalityId
    )?.municipality || null;
  }
  if (migrated.birthplace && saved.pendingResumePhase) {
    migrated.phase = saved.pendingResumePhase;
    delete migrated.pendingResumePhase;
  }
  return migrated;
}

function saveGameState() {
  try {
    state.version = 3;
    state.januaryExamEntries = state.route.filter(entry =>
      Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 1
    );
    state.februaryExamEntries = state.route.filter(entry =>
      Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 2
    );
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("ゲームデータを保存できませんでした。", error);
    toast("ゲームデータを保存できませんでした。ブラウザーの保存領域を確認してください。");
  }
}

function updateSetupStepUI() {
  const step = state.setupStep || 1;
  [1, 2, 3].forEach(number => {
    $(`setupStep${number}`)?.classList.toggle("hide", number !== step);
    $(`setupStepBadge${number}`)?.classList.toggle("active", number === step);
  });
  if (step === 3) {
    $("setupDataStatus").textContent = staticDataError
      ? `学校データ読み込みエラー：${staticDataError}`
      : csvLoadWarnings.length
      ? "学校情報の一部を確認できません。条件を変えるか、少し時間をおいて再度お試しください。"
      : "受験条件に合う入試回を選んでください。";
  }
  updateStartGameButton();
}

function updateStartGameButton() {
  const button = $("startGameButton");
  if (button) button.disabled = !state.firstChoice || !state.firstChoiceSessionId;
}

function randomizeSetupProfile() {
  if (state.setupGenderChosen && state.gender && state.birthplace) return;
  if (!state.setupGenderChosen || !state.gender) {
    state.gender = Math.random() < 0.5 ? "男子" : "女子";
  }
  state.setupGenderChosen = true;
  if (!state.birthplace) {
    const candidates = areaMappings.filter(record => record.pref && record.municipality && record.area);
    const mapping = candidates[rand(0, candidates.length - 1)];
    if (mapping) {
      const prefecture = normalizePrefecture(mapping.pref);
      const municipality = municipalityData.find(item =>
        item.prefecture === prefecture &&
        (item.municipality === mapping.municipality ||
          item.municipality.includes(mapping.municipality) ||
          mapping.municipality.includes(item.municipality))
      );
      if (municipality) {
        state.birthplace = {
          prefecture,
          municipality: municipality.municipality,
          municipalityId: municipality.id,
          area: mapping.area,
          areaName: mapping.area_jp || mapping.area,
          representativeStation: null
        };
      } else {
        state.birthplace = {
          prefecture,
          municipality: mapping.municipality,
          municipalityId: `${recordPrefCode(mapping.pref)}_${mapping.municipality}`,
          area: mapping.area,
          areaName: mapping.area_jp || mapping.area,
          representativeStation: null
        };
      }
    }
  }
  $("setupGenderMessage").innerHTML =
    `<b>性別：</b>${escapeHtml(state.gender)}<br><b>出生地：</b>${escapeHtml(state.birthplace?.prefecture || "未決定")} ${escapeHtml(state.birthplace?.municipality || "")}`;
  $("setupGenderMessage").classList.remove("hide");
  saveGameState();
}

function goSetupStep(step) {
  if (step === 2) {
    if (!($("playerName").value.trim()) && state.name) $("playerName").value = state.name;
    state.name = $("playerName").value.trim() || "受験生";
    randomizeSetupProfile();
  }
  state.setupStep = step;
  updateSetupStepUI();
  if (step === 3) renderSchools("setupSchoolList", "setupSchoolSearch");
  saveGameState();
}

function startGame() {
  const message = $("setupMessage");
  if (!staticDataLoaded) {
    message.textContent = "学校情報を確認できないため、ゲームを開始できません。ページを再読み込みしてください。";
    return;
  }
  if (!state.birthplace) {
    message.textContent = "出生地が決定していません。「戻る」から出生地を再確認してください。";
    return;
  }
  if (!state.gender) {
    message.textContent = "性別が決定していません。";
    return;
  }
  const school = schoolById(state.firstChoice);
  if (!school) {
    message.textContent = "第一志望校を選択してください。";
    return;
  }
  if (!canAttendExamSession(school, getExamSession(school.id, state.firstChoiceSessionId))) {
    message.textContent = "受験可能な学校から第一志望校を選び直してください。";
    return;
  }
  message.textContent = "";
  state.name = $("playerName").value.trim() || "受験生";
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
  saveGameState();
  toast(`ゲーム開始！ 性別は${state.gender}です。`);
}

function targetChoice(rank) {
  const keys = {
    first: ["firstChoice", "firstChoiceSessionId"],
    second: ["secondChoice", "secondChoiceSessionId"],
    third: ["thirdChoice", "thirdChoiceSessionId"]
  };
  return keys[rank] || null;
}

function setTargetChoice(rank, schoolId, sessionId) {
  const keys = targetChoice(rank);
  const school = schoolById(schoolId);
  const session = getExamSession(schoolId, sessionId);
  if (!keys || !school || !session || !canAttendExamSession(school, session)) {
    toast("性別・出生地の受験資格を満たす入試回を選択してください。");
    return;
  }
  const otherRanks = ["first", "second", "third"].filter(item => item !== rank);
  if (otherRanks.some(item => state[targetChoice(item)[0]] === school.id)) {
    toast("同じ学校を複数の志望順位に登録できません。");
    return;
  }
  [state[keys[0]], state[keys[1]]] = [school.id, session.id];
  if (rank === "first" && $("setupMessage")) $("setupMessage").textContent = "";
  updateStudyProfile();
  renderSchools("setupSchoolList", "setupSchoolSearch");
  renderSchools("studySchoolList", "studySchoolSearch");
  updateStartGameButton();
  saveGameState();
  toast(`${rank === "first" ? "第一" : rank === "second" ? "第二" : "第三"}志望を${school.name}に設定しました。`);
}

function clearTargetChoice(rank) {
  const keys = targetChoice(rank);
  if (!keys || rank === "first") return;
  state[keys[0]] = null;
  state[keys[1]] = null;
  updateStudyProfile();
  renderSchools("setupSchoolList", "setupSchoolSearch");
  renderSchools("studySchoolList", "studySchoolSearch");
  saveGameState();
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
  updateAdmissionProgress();
}

function updateAdmissionProgress() {
  const element = $("admissionProgress");
  if (!element) return;
  const stages = [
    ["january_selection", "1月受験校決定"], ["january_results", "1月合格発表"],
    ["february_selection", "2月受験校決定"], ["february_results", "2月合格発表"], ["completed", "進学先決定"]
  ];
  const current = state.admissionProgress?.stage || "january_selection";
  element.innerHTML = stages.map(([key, label]) =>
    `<span class="${current === key ? "active" : ""}">${label}</span>`
  ).join("");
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

function getExpandedMonthlyEvents() {
  const month = state.juku.month;
  const grade = 4 + Math.floor(month / 12);
  const monthOfYear = ((month + 3) % 12) + 1;
  const events = [
    { genre: "勉強・学習", title: "塾の特別講習", desc: "集中して取り組む講習に参加できる。", choices: [
      { label: "全力で受講する", delta: { motivation: [1, 3], stamina: [-2, 0], math: [1, 3], learningEfficiency: [0.05, 0.05] } },
      { label: "苦手科目を重点的に選ぶ", delta: { confidence: [1, 3], japanese: [0, 2], math: [0, 2] } },
      { label: "無理のない範囲で受講する", delta: { stamina: [1, 2], mental: [1, 2] } }
    ] },
    { genre: "勉強・学習", title: "適性検査対策講座", desc: "資料や文章から必要な情報を読み取り、答えを組み立てる練習をする。", choices: [
      { label: "受講する", delta: { thinkingAbility: [THINKING_EVENTS.aptitudeLesson, THINKING_EVENTS.aptitudeLesson], mental: [1, 2] }, naturalOutcome: "資料や文章を整理する力が身についた。" },
      { label: "復習問題だけ解く", delta: { thinkingAbility: [2, 2], stamina: [-1, 0] } },
      { label: "別の科目を優先する", delta: { motivation: [0, 2], confidence: [0, 1] } }
    ] },
    { genre: "勉強・学習", title: "難問チャレンジ", desc: "いつもの問題より一段難しい課題に挑戦する。", choices: [
      { label: "最後まで解き切る", delta: { thinkingAbility: [2, 2], confidence: [1, 3], stamina: [-2, 0] } },
      { label: "ヒントを使って解く", delta: { thinkingAbility: [1, 1], mental: [1, 2] } },
      { label: "得意科目に切り替える", delta: { motivation: [1, 2], confidence: [1, 2] } }
    ] },
    { genre: "勉強・学習", title: "記述問題の特訓", desc: "根拠を整理して、自分の言葉で答えをまとめる練習をする。", choices: [
      { label: "取り組む", delta: { thinkingAbility: [THINKING_EVENTS.writing, THINKING_EVENTS.writing], japanese: [1, 2] }, naturalOutcome: "複雑な問題でも落ち着いて根拠を考えられるようになった。" },
      { label: "模範解答を分析する", delta: { thinkingAbility: [2, 2], mental: [1, 2] } },
      { label: "短時間だけ練習する", delta: { thinkingAbility: [1, 1], stamina: [0, 1] } }
    ] },
    { genre: "勉強・学習", title: "資料分析の練習", desc: "表やグラフから事実を読み取り、比較する練習をする。", choices: [
      { label: "取り組む", delta: { thinkingAbility: [THINKING_EVENTS.dataAnalysis, THINKING_EVENTS.dataAnalysis], social: [1, 2] }, naturalOutcome: "さまざまな資料を読み解き、複雑な問題にも落ち着いて取り組めるようになった。" },
      { label: "家で復習する", delta: { thinkingAbility: [2, 2], science: [0, 1] } },
      { label: "友達と確認する", delta: { thinkingAbility: [1, 1], mental: [1, 2] } }
    ] },
    { genre: "勉強・学習", title: "読書週間", desc: "読みたい本を選び、学習につながる時間を作る。", choices: [
      { label: "新しいジャンルを読む", delta: { thinkingAbility: [1, 1], japanese: [1, 2] } },
      { label: "受験向けの読み物を読む", delta: { japanese: [1, 3], thinkingAbility: [1, 1] } },
      { label: "読むことを休みにする", delta: { mental: [2, 4], stamina: [1, 2] } }
    ] },
    { genre: "学校生活", title: "運動会の練習", desc: "学校行事の練習が始まった。", choices: [
      { label: "積極的に練習する", delta: { stamina: [3, 5], mental: [1, 2], thinkingAbility: [0, 1] } },
      { label: "役割を中心に協力する", delta: { mental: [2, 4], motivation: [1, 2] } },
      { label: "勉強時間も確保する", delta: { stamina: [-1, 0], math: [1, 2] } }
    ] },
    { genre: "学校生活", title: "文化祭の準備", desc: "クラス発表の準備をどう進めるか決める。", choices: [
      { label: "発表資料を作る", delta: { thinkingAbility: [1, 2], confidence: [1, 3] } },
      { label: "進行役を引き受ける", delta: { confidence: [2, 4], mental: [1, 2] } },
      { label: "裏方に集中する", delta: { mental: [1, 3], stamina: [1, 2] } }
    ] },
    { genre: "学校生活", title: "学校の自由研究", desc: "身近なテーマを調べてまとめる。", choices: [
      { label: "実験を進める", delta: { science: [2, 3], thinkingAbility: [2, 2] } },
      { label: "資料を調べる", delta: { social: [1, 2], thinkingAbility: [1, 1] } },
      { label: "発表の工夫をする", delta: { confidence: [1, 3], japanese: [1, 2] } }
    ] },
    { genre: "友人関係", title: "友人から勉強を教えてもらう", desc: "友達が分からない問題を一緒に解いてくれる。", choices: [
      { label: "一緒に解く", delta: { thinkingAbility: [1, 1], confidence: [1, 3], mental: [1, 2] } },
      { label: "説明方法を聞く", delta: { learningEfficiency: [0.05, 0.05], math: [1, 2] } },
      { label: "その場で復習する", delta: { motivation: [1, 2], stamina: [-1, 0] } }
    ] },
    { genre: "友人関係", title: "友人に勉強を教える", desc: "友達から問題の説明を頼まれた。", choices: [
      { label: "わかるように説明する", delta: { thinkingAbility: [1, 2], confidence: [2, 3] } },
      { label: "一緒に考える", delta: { thinkingAbility: [1, 1], mental: [1, 2] } },
      { label: "時間を作って教える", delta: { motivation: [1, 2], stamina: [-1, 0] } }
    ] },
    { genre: "友人関係", title: "友人と図書館に行く", desc: "静かな場所で一緒に勉強する約束をする。", choices: [
      { label: "集中して勉強する", delta: { learningEfficiency: [0.05, 0.05], confidence: [1, 2] } },
      { label: "休憩を挟む", delta: { mental: [2, 3], stamina: [1, 2] } },
      { label: "互いの進捗を確認する", delta: { motivation: [1, 3], thinkingAbility: [1, 1] } }
    ] },
    { genre: "家庭生活", title: "家族と博物館に行く", desc: "展示を見ながら学びにつながる話題を見つける。", choices: [
      { label: "メモを取る", delta: { social: [1, 2], science: [1, 2], thinkingAbility: [1, 1] } },
      { label: "気になる展示を深掘りする", delta: { thinkingAbility: [1, 2], mental: [1, 2] } },
      { label: "ゆっくり楽しむ", delta: { mental: [2, 4], stamina: [1, 2] } }
    ] },
    { genre: "家庭生活", title: "保護者から参考書を買ってもらう", desc: "次に使う教材を一緒に選ぶ。", choices: [
      { label: "苦手科目の教材を選ぶ", delta: { motivation: [1, 3], learningEfficiency: [0.05, 0.05] } },
      { label: "問題集を選ぶ", delta: { math: [1, 2], japanese: [0, 1] } },
      { label: "読み物を選ぶ", delta: { japanese: [1, 2], mental: [1, 2] } }
    ] },
    { genre: "家庭生活", title: "家族と進路について話す", desc: "志望校や学習の進め方を話し合う。", choices: [
      { label: "現状を整理する", delta: { motivation: [1, 3], confidence: [1, 2] } },
      { label: "目標を具体化する", delta: { learningEfficiency: [0.05, 0.05], thinkingAbility: [1, 1] } },
      { label: "相談して安心する", delta: { mental: [2, 4], confidence: [1, 2] } }
    ] },
    { genre: "模試・受験", title: "初めての模試", desc: "現在の学力をもとに模試に挑む。", choices: [
      { label: "時間配分を練習する", delta: { thinkingAbility: [1, 1], confidence: [1, 2] } },
      { label: "得意科目から解く", delta: { confidence: [2, 3], motivation: [1, 2] } },
      { label: "見直しを重視する", delta: { thinkingAbility: [1, 2], mental: [1, 2] } }
    ] },
    { genre: "模試・受験", title: "模試で好成績", desc: "伸びた結果を次につなげる方法を考える。", choices: [
      { label: "苦手をそのまま残さない", delta: { motivation: [2, 4], learningEfficiency: [0.05, 0.05] } },
      { label: "得意科目をさらに伸ばす", delta: { confidence: [2, 4], math: [1, 2] } },
      { label: "気持ちを落ち着かせる", delta: { mental: [2, 4], stamina: [1, 2] } }
    ] },
    { genre: "模試・受験", title: "志望校の文化祭", desc: "志望校を訪れて雰囲気を確認する。", choices: [
      { label: "部活動を見て回る", delta: { motivation: [2, 4], mental: [1, 2] } },
      { label: "授業体験をする", delta: { thinkingAbility: [1, 2], confidence: [1, 2] } },
      { label: "帰宅して復習する", delta: { learningEfficiency: [0.05, 0.05], stamina: [-1, 0] } }
    ] },
    { genre: "季節・特別", title: "春休みの過ごし方", desc: "次の学年に向けて春休みを使う。", choices: [
      { label: "計画的に復習する", delta: { learningEfficiency: [0.05, 0.05], motivation: [1, 2] } },
      { label: "得意科目を伸ばす", delta: { math: [1, 2], japanese: [1, 2] } },
      { label: "休息も取り入れる", delta: { stamina: [2, 4], mental: [2, 3] } }
    ], seasonal: [2, 3] },
    { genre: "季節・特別", title: "夏期講習", desc: "夏休みの学習計画を選ぶ。", choices: [
      { label: "講習を受講する", delta: { learningEfficiency: [0.05, 0.05], thinkingAbility: [1, 2], stamina: [-1, 0] } },
      { label: "自由研究をする", delta: { science: [1, 3], thinkingAbility: [1, 2] } },
      { label: "休息と学習を両立する", delta: { stamina: [1, 3], mental: [1, 3] } }
    ], seasonal: [6, 7] },
    { genre: "季節・特別", title: "秋の読書週間", desc: "読書を通して考える力を育てる。", choices: [
      { label: "長編を読み切る", delta: { thinkingAbility: [1, 2], japanese: [1, 2] } },
      { label: "新聞記事を読む", delta: { thinkingAbility: [1, 1], social: [1, 2] } },
      { label: "友達と感想を共有する", delta: { mental: [1, 3], confidence: [1, 2] } }
    ], seasonal: [9] },
    { genre: "季節・特別", title: "年末年始の過ごし方", desc: "受験準備と休息のバランスを考える。", choices: [
      { label: "過去問を解く", delta: { thinkingAbility: [1, 2], learningEfficiency: [0.05, 0.05] } },
      { label: "苦手科目を復習する", delta: { math: [1, 2], science: [1, 2] } },
      { label: "家族とゆっくり過ごす", delta: { mental: [3, 5], stamina: [2, 4] } }
    ], seasonal: [11, 12] },
    { genre: "模試・受験", title: "小6の入試直前イベント", desc: "直前期の過ごし方を選ぶ。", choices: [
      { label: "確認問題を解く", delta: { learningEfficiency: [0.05, 0.05], confidence: [1, 2] } },
      { label: "苦手だけを見直す", delta: { thinkingAbility: [1, 1], mental: [1, 2] } },
      { label: "十分に休む", delta: { stamina: [3, 5], mental: [2, 4] } }
    ], examOnly: true }
  ];
  return events.filter(event => {
    if (event.seasonal && !event.seasonal.includes(monthOfYear)) return false;
    if (event.examOnly && grade !== 6) return false;
    return true;
  });
}

function beginMonth() {
  if (state.juku.month >= 34) {
    enterFebruaryApplications();
    return;
  }
  const juku = state.juku;
  const grade = 4 + Math.floor(juku.month / 12);
  juku.growthMultiplier = 1;
  const monthOfYear = juku.month % 12;
  const winterMonth = monthOfYear === 9 || monthOfYear === 10;
  const recommendationKey = ({ 4: "grade4April", 5: "grade5April", 6: "grade6April" })[grade];
  const recommendationMonth = [0, 12, 24].includes(juku.month);
  if (recommendationMonth && recommendationKey && !state.recommendationEvents[recommendationKey]) {
    state.recommendationEvents[recommendationKey] = true;
    state.recommendationCandidates = getTeacherRecommendations();
    state.recommendationGrade = grade;
    state.currentTask = "teacherRecommendation";
    state.event = null;
  } else if (winterMonth && juku.stamina < 40 && Math.random() < 0.2) {
    state.event = createSpecialEvent("winterIllness");
  } else if (winterMonth && Math.random() < 0.2) {
    state.event = createSpecialEvent("snowDay");
  } else if (["SA", "SB"].includes(juku.className) && Math.random() < 0.1) {
    state.event = createSpecialEvent("friendPromotion");
  } else if (Math.random() < 0.1) {
    state.event = createSpecialEvent("schoolFriend");
  } else if (Math.random() < 0.1) {
    state.event = createSpecialEvent("studyMemo");
  } else if (Math.random() < 0.4) {
    const candidates = getExpandedMonthlyEvents();
    const examPriority = grade === 6 && [33, 34].includes(juku.month);
    const preferred = examPriority
      ? candidates.filter(event => event.genre === "模試・受験")
      : candidates;
    const usable = (preferred.length ? preferred : candidates).filter(event =>
      event.title !== state.lastEventTitle
    );
    state.event = (usable.length ? usable : preferred.length ? preferred : candidates)[
      rand(0, (usable.length ? usable : preferred.length ? preferred : candidates).length - 1)
    ] || eventTemplates[0];
    state.lastEventTitle = state.event.title;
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
  if (state.currentTask === "teacherRecommendation") {
    renderMonthlyTask("teacherRecommendation");
  } else {
    $("monthEvent").innerHTML = `<h3>${getMonthLabel(juku.month)}：${state.event.title}</h3><p>${state.event.desc}</p>${state.event.genre ? `<p class="small">${escapeHtml(state.event.genre)}</p>` : ""}<div class="event-choice">${state.event.choices.map((choice, index) =>
      `<button onclick="chooseMonthlyOption(${index})">${escapeHtml(choice.label)}</button>`
    ).join("")}</div>`;
  }
  $("monthEvent").focus?.();
  updateMeters();
  updateStudyInfo();
  showPhase();
  saveGameState();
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
  if (choice.naturalOutcome) state.monthSummary.push(choice.naturalOutcome);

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
  const growthRate = Math.max(0.65, Math.min(1.35, 1 + (juku.motivation - 50) * 0.004 +
    (juku.confidence - 50) * 0.004 + (juku.mental - 50) * 0.004 +
    (juku.stamina - 50) * 0.0015));
  subjects.forEach(subject => {
    const interviewBonus = juku.focusSubject === subject.key ? 0.04 : 0;
    const courseBonus = juku.specialFocus == null || juku.specialFocus === subject.key
      ? juku.specialFocusBonus * 0.02
      : 0;
    juku.skill[subject.key] = Math.min(80, juku.skill[subject.key] +
      (0.25 * growthRate + interviewBonus + courseBonus) * juku.growthMultiplier * juku.learningEfficiency);
  });
}

function applyStats(delta) {
  ["motivation", "stamina", "mental", "confidence"].forEach(key => {
    if (Object.hasOwn(delta, key)) state.juku[key] = clamp(state.juku[key] + delta[key]);
  });
  if (Object.hasOwn(delta, "thinkingAbility")) {
    state.juku.thinkingAbility = clamp(state.juku.thinkingAbility + delta.thinkingAbility, 0, 100);
  }
  if (Object.hasOwn(delta, "learningEfficiency")) {
    state.juku.learningEfficiency = Math.max(0.5, Math.min(2, state.juku.learningEfficiency + delta.learningEfficiency));
  }
  subjects.forEach(subject => {
    if (Object.hasOwn(delta, subject.key)) {
      state.juku.skill[subject.key] = Math.min(80, state.juku.skill[subject.key] + delta[subject.key]);
    }
  });
}

function formatDelta(delta) {
  const labels = { motivation: "やる気", stamina: "体力", mental: "メンタル", confidence: "自信", math: "算数", japanese: "国語", science: "理科", social: "社会" };
  return Object.entries(delta).filter(([key]) => labels[key]).map(([key, value]) =>
    `${labels[key]} ${value >= 0 ? "+" : ""}${value}`
  ).join("・");
}

function continueMonthlyFlow() {
  state.currentTask = null;
  if (!state.flow.length) {
    const month = state.juku.month;
    $("monthEvent").innerHTML = `<h3>${getMonthLabel(month)}の記録</h3><p>${state.monthSummary.map(escapeHtml).join("<br>")}</p>`;
    const finalMonth = month === 33;
    $("monthEvent").insertAdjacentHTML("beforeend",
      `<div class="event-choice"><button onclick="advanceMonth()">${finalMonth ? "受験シーズンへ進む" : "翌月へ進む"}</button></div>`);
    updateMeters();
    updateStudyInfo();
    saveGameState();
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
  state.currentTask = task;
  renderMonthlyTask(task);
  saveGameState();
}

function renderMonthlyTask(task) {
  const subjectOptions = subjects.map(subject =>
    `<option value="${subject.key}">${subject.name}</option>`
  ).join("");
  const balancedOption = '<option value="balanced">バランス型</option>';
  const month = getMonthLabel(state.juku.month);
  const taskViews = {
    teacherRecommendation: renderTeacherRecommendationEvent(),
    interview: `<h3>${month}　三者面談</h3><p>先生・保護者と相談して、これからの重点科目を決めます。選んだ科目の特性が4上がり、重点科目ボーナスが1.5加算されます。</p><div class="row"><div class="field"><label for="interviewSubject">重点科目</label><select id="interviewSubject">${subjectOptions}</select></div><button onclick="completeInterview()">面談を終える</button></div>`,
    springCourse: courseView("春期講習", 1.0, subjectOptions, balancedOption),
    summerCourse: courseView("夏期講習", 2.0, subjectOptions, balancedOption),
    winterCourse: courseView("冬期講習", 1.5, subjectOptions, balancedOption),
    reconsider: `<h3>${month}　志望校再検討面談</h3><p>下の「志望校の確認」一覧で共通の絞り込みを使い、入試回カードから第一〜第三志望を変更してください。性別・出生地の受験資格に合う学校のみ選択できます。</p>${targetSelect("firstChoice","第一志望")}${targetSelect("secondChoice","第二志望",true)}${targetSelect("thirdChoice","第三志望",true)}<button onclick="saveTargetChoices()">志望校を確定</button>`,
    careerConsultation: careerConsultationView(),
    nnEnrollment: nnEnrollmentView()
  };
  $("monthEvent").innerHTML = `<div>${taskViews[task]}</div>`;
}

function getTeacherRecommendations() {
  const candidates = schools.filter(school => canAttendSchool(school)).flatMap(school =>
    school.examSessions.filter(session => canAttendExamSession(school, session)).map(session => {
      const commute = getCommuteInfo(school);
      const sessionDeviation = currentDeviationForSession(session);
      const deviation = Number.isFinite(sessionDeviation) ? sessionDeviation : getCurrentDeviation();
      const probability = passProbabilityForSession(deviation, {
        ...session, schoolType: school.schoolType, school
      });
      return { school, session, commute, probability };
    }).filter(candidate => Number.isFinite(candidate.probability))
  );
  const nearbyCandidates = candidates.filter(candidate =>
    candidate.commute && candidate.commute.minutes <= 60
  );
  return (nearbyCandidates.length ? nearbyCandidates : candidates).sort((left, right) =>
    Math.abs(left.probability - 60) - Math.abs(right.probability - 60) ||
    (left.commute?.minutes ?? Infinity) - (right.commute?.minutes ?? Infinity)
  ).slice(0, 5);
}

function renderTeacherRecommendationEvent() {
  const grade = state.recommendationGrade;
  const candidates = state.recommendationCandidates || [];
  const cards = candidates.map(({ school, session, commute, probability }) =>
    `<article class="school"><div><h3>${escapeHtml(school.name)}</h3><p>${escapeHtml(school.pref)}・${escapeHtml(formatSessionLabel(session))}・${formatExamMethod(session)}</p><p class="small">合格可能性 ${probability.toFixed(1)}%・通学時間 ${commute ? `${commute.minutes}分（${commute.quality}）` : "未確認"}</p></div><div class="target-choice">${["first", "second", "third"].map(rank =>
      `<button type="button" class="secondary" onclick="setTargetChoice('${rank}',${school.id},'${escapeHtml(session.id)}')">${rank === "first" ? "第一" : rank === "second" ? "第二" : "第三"}志望候補に追加</button>`
    ).join("")}</div></article>`
  ).join("");
  const hasNearbyCandidates = candidates.some(candidate =>
    candidate.commute && candidate.commute.minutes <= 60
  );
  const guidance = !candidates.length
    ? ""
    : hasNearbyCandidates
    ? "通学時間が確認できる候補を優先しています。"
    : "通学時間が確認できる候補がないため、距離未確認・60分超の候補を参考表示します。通学時間をご確認ください。";
  return `<h3>小${grade}・4月　先生からの志望校推薦</h3><p>出生地・性別・受験資格・入試方式・学力に合う候補です。${guidance}推薦校は選択した場合のみ志望校候補になり、受験校には登録されません。</p>${candidates.length
    ? `<div class="school-list">${cards}</div>`
    : '<div class="notice">受験資格・入試方式・偏差値を確認できる推薦候補がありません。志望校一覧から条件に合う入試回をご確認ください。</div>'}<button type="button" onclick="completeTeacherRecommendation()">推薦内容を確認して続ける</button>`;
}

function completeTeacherRecommendation() {
  state.monthSummary.push(`小${state.recommendationGrade}・4月の先生による志望校推薦を確認しました。`);
  continueMonthlyFlow();
}

function careerConsultationView() {
  const deviation = getCurrentDeviation();
  const available = schools.filter(school => canAttendSchool(school));
  const candidates = available.flatMap(school => school.examSessions
    .filter(session => canAttendExamSession(school, session))
    .map(session => ({
      school,
      session,
      probability: passProbabilityForSession(deviation, { ...session, schoolType: school.schoolType })
    }))).filter(candidate => Number.isFinite(candidate.probability));
  const recommendations = [
    ["挑戦校", candidates.filter(item => item.probability < 40).sort((a, b) => b.probability - a.probability)[0]],
    ["実力相応校", candidates.filter(item => item.probability >= 40 && item.probability < 80)
      .sort((a, b) => Math.abs(a.probability - 60) - Math.abs(b.probability - 60))[0]],
    ["安全校", candidates.filter(item => item.probability >= 80).sort((a, b) => a.probability - b.probability)[0]]
  ];
  return `<h3>${getMonthLabel(state.juku.month)}　小6進路相談</h3><p>入試回ごとの成績を参考にした提案です。</p>${recommendations.map(([label, candidate]) =>
    `<div class="scoreline"><span>${label}</span><b>${candidate ? `${escapeHtml(candidate.school.name)}（${escapeHtml(formatSessionLabel(candidate.session))}・${candidate.probability.toFixed(1)}%）` : "候補なし（情報を確認できません）"}</b></div>`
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
  const school = schoolById(state[key]);
  const selected = school ? `${school.name}（${formatSessionLabel(getExamSession(school.id, state[`${key}SessionId`]))}）` : "未設定";
  return `<div class="scoreline"><span>${escapeHtml(label)}${optional ? "（任意）" : ""}</span><b>${escapeHtml(selected)}</b>${optional ? `<button type="button" class="secondary" onclick="clearTargetChoice('${key.replace("Choice", "").toLowerCase()}')">解除</button>` : ""}</div>`;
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
  const first = schoolById(state.firstChoice);
  if (!first || !canAttendExamSession(first, getExamSession(first.id, state.firstChoiceSessionId))) {
    toast("受験可能な第一志望校を選択してください。");
    return;
  }
  const selections = [
    [state.firstChoice, state.firstChoiceSessionId],
    [state.secondChoice, state.secondChoiceSessionId],
    [state.thirdChoice, state.thirdChoiceSessionId]
  ].filter(([id]) => id);
  const selectedIds = selections.map(([id]) => id);
  if (new Set(selectedIds).size !== selectedIds.length ||
    selections.some(([id, sessionId]) => !canAttendExamSession(
      schoolById(id),
      getExamSession(id, sessionId)
    ))) {
    toast("志望校は重複せず、受験可能な学校を選んでください。");
    return;
  }
  updateStudyProfile();
  state.monthSummary.push("志望校を再設定しました。");
  continueMonthlyFlow();
  saveGameState();
}

function nnEnrollmentView() {
  const first = schoolById(state.firstChoice);
  const target = first && isNnTarget(first);
  if (!target) {
    state.monthSummary.push("第一志望校は日曜特訓の対象校ではないため、通常の志望校対策を続けます。");
    return `<h3>小6・9月　日曜特訓</h3><p>第一志望校は対象校ではありません。通常の志望校対策を続けます。</p><button onclick="continueMonthlyFlow()">続ける</button>`;
  }
  return `<h3>小6・9月　日曜特訓</h3><p>${escapeHtml(first.name)}の日曜特訓を受講すると、対象校の判定に偏差値 +4 の補正が加わります。</p><div class="event-choice"><button onclick="setNnCourse(true)">受講する</button><button class="secondary" onclick="setNnCourse(false)">受講しない</button></div>`;
}

function setNnCourse(accepted) {
  state.nnCourse = accepted;
  state.monthSummary.push(accepted ? "日曜特訓を受講します。" : "日曜特訓は受講しません。");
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
  updateChart();
}

function getCurrentDeviation() {
  if (Number.isFinite(state.juku.last?.overall)) return state.juku.last.overall;
  if (Number.isFinite(state.startDeviation)) return state.startDeviation;
  const skills = subjects.map(subject => state.juku.skill?.[subject.key]).filter(Number.isFinite);
  return skills.length ? skills.reduce((sum, value) => sum + value, 0) / skills.length : 50;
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
  const targetResults = [state.firstChoice, state.secondChoice, state.thirdChoice]
    .filter(Boolean)
    .flatMap(schoolId => {
      const school = schoolById(schoolId);
      return school ? school.examSessions.filter(session => canAttendExamSession(school, session)).map(session => {
        const currentDeviation = deviationFromMockScores(session, scores, overall);
        const probability = passProbabilityForSession(currentDeviation, { ...session, schoolType: school.schoolType });
        return {
          schoolId: school.id, schoolName: school.name, sessionId: session.id,
          sessionLabel: formatSessionLabel(session), currentDeviation,
          probability, grade: getMockExamRank(probability)
        };
      }) : [];
    });
  const record = {
    month, label: getMonthLabel(month), scores, overall, grade: getMockExamRank(targetResults[0]?.probability),
    first: first?.name || "未設定", targetResults
  };
  state.juku.mockHistory.push(record);
  state.juku.last = record;
  state.monthSummary.push(`${getMonthLabel(month)} 合不合判定テストを実施。志望校別の結果は成績記録で確認できます。`);
  if (month === 29) $("studyNotes").dataset.strategy = "true";
}

function runNnMock() {
  const month = state.juku.month;
  const first = schoolById(state.firstChoice);
  const scores = Object.fromEntries(subjects.map(subject => [subject.name,
    Math.round((state.juku.skill[subject.key] + (state.juku.mental - 50) * 0.08 +
      (state.juku.confidence - 50) * 0.05 + rand(-30, 30) / 10) * 10) / 10
  ]));
  const score = Math.round(Object.values(scores).reduce((sum, value) => sum + value, 0) / subjects.length * 10) / 10;
  const defaultSession = getDefaultExamSession(first);
  const session = getExamSession(first?.id, state.firstChoiceSessionId) || (defaultSession ? { ...defaultSession, schoolType: first.schoolType } : null);
  const sessionScore = deviationFromMockScores(session, scores, score);
  const probability = passProbabilityForSession(sessionScore, session);
  const grade = getMockExamRank(probability);
  const targetResult = session ? {
    sessionLabel: formatSessionLabel(session), currentDeviation: sessionScore,
    probability, grade
  } : null;
  state.juku.mockHistory.push({ month, label: getMonthLabel(month), nn: true, first: first?.name || "未設定", overall: score, grade, targetResult });
  state.monthSummary.push(`${getMonthLabel(month)} 日曜特訓模試を実施。志望校の判定は成績記録で確認できます。`);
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
  $("currentDeviation").textContent = Number(getCurrentDeviation()).toFixed(1);
  const latest = state.juku.history.at(-1);
  $("latestGroupTest").innerHTML = latest
    ? `<div class="latest-subject-grid">${subjects.map(subject =>
      `<div class="latest-subject"><span>${subject.name}</span><strong>${Number.isFinite(latest.subjectDevs?.[subject.key]) ? latest.subjectDevs[subject.key].toFixed(1) : "未確認"}</strong></div>`
    ).join("")}</div><div class="latest-group-summary"><span>2科 <b>${Number.isFinite(latest.twoSubject) ? latest.twoSubject.toFixed(1) : "未確認"}</b></span><span>4科 <b>${Number.isFinite(latest.overall) ? latest.overall.toFixed(1) : "未確認"}</b></span></div>`
    : "組分けテスト後に各科目の結果を表示します。";
  const focus = state.juku.specialFocus ? subjects.find(subject => subject.key === state.juku.specialFocus).name : "バランス";
  $("studyNotes").innerHTML = `学力の伸びは、やる気・自信・メンタルの状態で大きく変わります。<br>講習重点：${focus}（+${state.juku.specialFocusBonus.toFixed(1)}）<br>志望校判定テスト：小6・4/7/9/10/11/12月　日曜特訓模試：受講者のみ小6・11/12月`;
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
        return `<div class="scoreline"><span>${record.label} 日曜特訓模試　${escapeHtml(record.first)} ${escapeHtml(record.targetResult?.sessionLabel || "入試回なし")}<br>判定 ${record.targetResult?.grade || "C"}</span><b>${record.overall.toFixed(1)}（${record.grade || "C"}）</b></div>`;
      }
      const targetRows = (record.targetResults || []).map(result => {
        return `<div class="small">${escapeHtml(result.schoolName)}・${escapeHtml(result.sessionLabel)}　判定 ${result.grade || "C"}</div>`;
      }).join("");
      return `<div class="scoreline"><span>${record.label} 志望校判定　${escapeHtml(record.first)}<br>${targetRows || "判定を確認できる入試回がありません。"}</span><b>4科 ${record.overall.toFixed(1)}</b></div>`;
    }).join("")
    : "組分けテストは小4・4月から小6・7月まで自動で実施されます。";
}

function updateStudyTargets() {
  const grade = 4 + Math.floor(state.juku.month / 12);
  const first = schoolById(state.firstChoice);
  const defaultSession = getDefaultExamSession(first);
  const firstSession = getExamSession(first?.id, state.firstChoiceSessionId) ||
    (defaultSession ? { ...defaultSession, schoolType: first.schoolType } : null);
  const firstDeviation = currentDeviationForSession(firstSession);
  const probability = passProbabilityForSession(firstDeviation, firstSession);
  $("studyGradeMonth").textContent = getMonthLabel(Math.min(state.juku.month, 33));
  const monthsRemaining = Math.max(0, 34 - state.juku.month);
  $("studyRemaining").textContent = `　受験まで${monthsRemaining}か月`;
  $("studyProgressBar").style.width = `${Math.min(100, state.juku.month / 34 * 100)}%`;
  const header = $("headerTarget");
  if (!first) {
    header.innerHTML = "<small>第一志望</small><strong>志望校未設定</strong>";
  } else if (grade < 6) {
    header.innerHTML = `<small>${escapeHtml(first.name)}・50％偏差値</small><strong>${verifiedSessionValue(firstSession, "yotsuya50") ?? "未確認"}</strong>`;
  } else {
    header.innerHTML = `<small>${escapeHtml(first.name)}・合格判定</small><strong>${getMockExamRank(probability)}${Number.isFinite(probability) ? `（${getMockExamRankRange(probability)}）` : ""}</strong>`;
  }
  const targets = [
    ["第一志望", state.firstChoice],
    ["第二志望", state.secondChoice],
    ["第三志望", state.thirdChoice]
  ].filter(([, id]) => id);
  $("studyTargets").innerHTML = grade < 6
    ? `<div class="target-item"><b>第一志望</b>${first ? escapeHtml(first.name) : "志望校未設定"}<br>50％偏差値：${verifiedSessionValue(firstSession, "yotsuya50") ?? "未確認"}</div>`
    : targets.map(([label, id]) => {
      const school = schoolById(id);
      if (!school) return "";
      const session = getExamSession(school.id, school.id === first?.id ? state.firstChoiceSessionId : getDefaultExamSession(school)?.id);
      const chance = passProbabilityForSession(currentDeviationForSession(session), session);
      return `<div class="target-item"><b>${label}</b>${escapeHtml(school.name)}<br>${escapeHtml(formatSessionLabel(session))}<br>${getMockExamRank(chance)}${Number.isFinite(chance) ? `・${chance.toFixed(0)}%` : ""}</div>`;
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
        maintainAspectRatio: false,
        scales: { y: { min: 30, max: 80, title: { display: true, text: "偏差値", color: "#b4bfd8" }, ticks: { color: "#b4bfd8" } }, x: { ticks: { color: "#b4bfd8", maxTicksLimit: 8 } } },
        plugins: { legend: { position: window.innerWidth <= 760 ? "bottom" : "top", labels: { color: "#f4f7ff", boxWidth: 12, font: { size: window.innerWidth <= 760 ? 10 : 12 } } } }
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

function openDeviationChart() {
  const dialog = $("deviationChartDialog");
  if (!dialog.open) dialog.showModal();
  updateChart();
  requestAnimationFrame(() => {
    chart?.resize();
    $("closeDeviationChartButton").focus();
  });
}

function closeDeviationChart() {
  const dialog = $("deviationChartDialog");
  if (dialog.open) dialog.close();
  $("openDeviationChartButton").focus();
}

$("deviationChartDialog").addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeDeviationChart();
  }
});

function enterJanuaryApplications() {
  state.phase = "exam";
  state.applicationStage = "january";
  state.route = state.route.filter(entry => Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) !== 1);
  state.examResults = [];
  state.examIndex = 0;
  state.admissionProgress.stage = "january_selection";
  $("examProfile").innerHTML = `<b>性別：</b>${state.gender}　<b>4科偏差値：</b>${getCurrentDeviation().toFixed(1)}　<b>第一志望：</b>${escapeHtml(schoolById(state.firstChoice).name)}　<b>日曜特訓：</b>${state.nnCourse ? "受講" : "未受講"}`;
  $("applicationInstructions").textContent = "1月の入試回一覧から最大4回まで選択してください。1月と2月の上限は別々です。";
  $("examResult").innerHTML = "";
  $("examControls").innerHTML = "";
  showPhase();
  renderSchools("examSchoolList", "examSchoolSearch");
  renderExamRoute();
  saveGameState();
  toast("小6・12月の学習が完了しました。1月校を出願しましょう。");
}

function enterFebruaryApplications() {
  state.phase = "exam";
  state.applicationStage = "february";
  state.examIndex = 0;
  state.admissionProgress.stage = "february_selection";
  state.selectedFebruarySlot = getApplicationSlots(2)[0]?.key || null;
  $("examProfile").innerHTML = `<b>性別：</b>${state.gender}　<b>4科偏差値：</b>${getCurrentDeviation().toFixed(1)}　<b>第一志望：</b>${escapeHtml(schoolById(state.firstChoice).name)}　<b>日曜特訓：</b>${state.nnCourse ? "受講" : "未受講"}`;
  const januaryResults = state.examResults.filter(result => result.stage === "january");
  $("applicationInstructions").textContent = `2月の日程メニューから最大6回まで選択してください。1月は${januaryResults.length}回受験し、合格${januaryResults.filter(result => result.pass === true).length}回・結果未確定${januaryResults.filter(result => result.pass == null).length}回です。1月の合格があっても2月を受験できます。`;
  $("examResult").innerHTML = "";
  $("examControls").innerHTML = "";
  showPhase();
  renderSchools("examSchoolList", "examSchoolSearch");
  renderExamRoute();
  saveGameState();
  toast("小6・1月の学習が完了しました。2月校を出願しましょう。");
}

function renderSchools(listId, searchId) {
  const target = $(listId);
  if (!target || !state.gender) return;
  const prefix = listId === "examSchoolList" ? "exam" : listId === "studySchoolList" ? "study" : "setup";
  const search = ($(searchId)?.value || "").trim().toLowerCase();
  const pref = $(`${prefix}PrefFilter`)?.value || "all";
  const schoolType = $(`${prefix}TypeFilter`)?.value || "all";
  const probabilityFilter = $(`${prefix}ProbabilityFilter`)?.value || "all";
  const methodFilter = $(`${prefix}MethodFilter`)?.value || "all";
  const distanceFilter = $(`${prefix}DistanceFilter`)?.value || "all";
  const scoreMin = Number($(`${prefix}ScoreMin`)?.value) || null;
  const scoreMax = Number($(`${prefix}ScoreMax`)?.value) || null;
  const examKindFilter = $(`${prefix}ExamKindFilter`)?.value || "all";
  let dateFilter = $(`${prefix}DateFilter`)?.value || "all";
  const month = state.applicationStage === "january" ? 1 : state.applicationStage === "february" ? 2 : null;
  const allRows = schools.flatMap(school => school.examSessions.map(session => ({ school, session })));
  const searchedSchools = schools.filter(school =>
    (!search || school.name.toLowerCase().includes(search)) &&
    (pref === "all" || school.pref === pref) &&
    (schoolType === "all" || school.schoolType === schoolType ||
      (schoolType === "public" && school.schoolType === "public_integrated"))
  );
  const birthplaceAreaRows = allRows.filter(({ school, session }) =>
    matchesBirthplaceAndSchoolArea(school, session)
  );
  const eligibilityRows = birthplaceAreaRows.filter(({ school, session }) =>
    matchesSchoolEligibility(getSessionEligibilityRule(school, session), state.birthplace, school, session)
  );
  const genderRows = eligibilityRows.filter(({ school }) => genderCanAttend(school));
  const kindRows = genderRows.filter(({ session }) => examKindFilter === "all" || session.examKind === examKindFilter);
  const dateSelect = $(`${prefix}DateFilter`);
  if (dateSelect) {
    const availableDates = [...new Set(kindRows.map(({ session }) => session.date)
      .filter(date => date && (prefix !== "exam" || !month || Number(date.split("/")[0]) === month)))]
      .sort((left, right) =>
        sessionSortValue({ date: left, period: "午前" }) - sessionSortValue({ date: right, period: "午前" })
      );
    const currentDate = availableDates.includes(dateFilter) ? dateFilter : "all";
    dateFilter = currentDate;
    dateSelect.innerHTML = `<option value="all">すべて</option>${availableDates.map(date =>
      `<option value="${escapeHtml(date)}">${escapeHtml(date)}</option>`
    ).join("")}`;
    dateSelect.value = currentDate;
  }
  const targetEntries = searchedSchools.filter(school => canAttendSchool(school)
  ).flatMap(school => school.examSessions
    .filter(session => {
      if (!canAttendExamSession(school, session)) return false;
      if (examKindFilter !== "all" && session.examKind !== examKindFilter) return false;
      if (dateFilter !== "all" && session.date !== dateFilter) return false;
      if (prefix !== "exam") return true;
      if (!session.date || !month || Number(session.date.split("/")[0]) !== month) return false;
      if (month === 1) return true;
      const currentSlot = state.selectedFebruarySlot || getApplicationSlots(2)[0]?.key;
      return !currentSlot || `${session.date}_${session.period === "午後" ? "pm" : "am"}` === currentSlot;
    })
    .map(session => ({ school, session: { ...session, schoolType: school.schoolType, school } }))
  ).filter(({ school, session }) => sessionMatchesFilters(
    session, probabilityFilter, methodFilter, distanceFilter, schoolType, scoreMin, scoreMax, school, examKindFilter
  ))
    .sort((left, right) => sessionSortValue(left.session.id) - sessionSortValue(right.session.id) ||
      left.school.name.localeCompare(right.school.name, "ja"));
  if (prefix === "setup") {
    console.info("学校一覧の絞り込み状況", {
      originalRecords: allRows.length,
      searchAndUserFilters: searchedSchools.reduce((total, school) => total + school.examSessions.length, 0),
      birthplaceAreaPassed: birthplaceAreaRows.length,
      eligibilityPassed: eligibilityRows.length,
      genderPassed: genderRows.length,
      examKindPassed: kindRows.length,
      displayed: targetEntries.length
    });
  }
  updateStartGameButton();
  target.innerHTML = targetEntries.map(({ school, session }) => {
    const sessionDeviation = currentDeviationForSession(session);
    const assessment = assessSession({ ...session, schoolType: school.schoolType, school }, sessionDeviation);
    const probability = assessment.probability;
    const grade = assessment.grade;
    const methodLabel = formatExamMethod(session);
    const commute = getCommuteInfo(school);
    const selectedEntryIndex = state.route.findIndex(entry => entry.sessionId === session.id);
    const used = selectedEntryIndex >= 0;
    let action;
    if (prefix === "exam") {
      const count = state.route.filter(entry => Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === month).length;
      const selectedSlot = state.route.some(entry => {
        const selectedSession = getExamSessionById(entry.sessionId);
        return selectedSession && selectedSession.date === session.date && selectedSession.period === session.period;
      });
      const hasResults = state.examResults.some(result => result.stage === state.applicationStage);
      action = used
        ? `<button type="button" class="secondary" onclick="removeExamSchool(${selectedEntryIndex})" ${hasResults ? "disabled" : ""}>選択を取り消す</button>`
        : `<button type="button" onclick="addExamSchool(${school.id}, '${escapeHtml(session.id)}')" ${hasResults || count >= getExamLimit(month) || selectedSlot ? "disabled" : ""}>${count >= getExamLimit(month) ? "上限に到達" : selectedSlot ? "同じ日程枠は選択済み" : "この入試回を選択"}</button>`;
    } else {
      const choices = [
        ["first", "第一志望"], ["second", "第二志望"], ["third", "第三志望"]
      ];
      action = `<div class="target-choice">${choices.map(([rank, label]) => {
        const keys = targetChoice(rank);
        const chosen = state[keys[0]] === school.id && state[keys[1]] === session.id;
        const unavailable = !chosen && ["first", "second", "third"].some(other =>
          other !== rank && state[targetChoice(other)[0]] === school.id
        );
        return `<button type="button" class="${chosen ? "secondary" : ""}" onclick="setTargetChoice('${rank}',${school.id},'${escapeHtml(session.id)}')" ${unavailable ? "disabled" : ""}>${chosen ? `★ ${label}` : label}</button>`;
      }).join("")}</div>`;
    }
    const hensachi50 = verifiedSessionValue(session, "yotsuya50");
    const eligibilityRule = getSessionEligibilityRule(school, session);
    const eligibilityNote = eligibilityRule?.notes ? `<span>${escapeHtml(eligibilityRule.notes)}</span>` : "";
    const commuteNote = commute ? `<span>通学 ${commute.minutes}分</span>` : "";
    const examName = session.examName && session.examName !== methodLabel ? `・${escapeHtml(session.examName)}` : "";
    return `<article class="school" data-school-id="${escapeHtml(String(school.id))}" data-session-id="${escapeHtml(String(session.id))}">
      <div class="school-main">
        <div class="school-primary">
          <h3>${escapeHtml(school.name)}</h3>
          <div class="school-assessment" aria-label="50％偏差値 ${hensachi50 ?? "未確認"}、判定 ${grade}">
            <strong class="school-cutoff">${hensachi50 ?? "未確認"}</strong>
            <span class="grade-badge grade-${grade.toLowerCase()}">${grade}</span>
          </div>
        </div>
        <p class="school-points">${escapeHtml(formatExamSubjects(session))}</p>
        <p class="school-meta"><span>${escapeHtml(school.pref)}</span><span>${schoolTypeLabel(school.schoolType)}</span><span>${escapeHtml(formatSessionLabel(session))}${examName}</span><span>${escapeHtml(methodLabel)}</span>${commuteNote}${eligibilityNote}</p>
      </div>
      <div class="session-actions">${action}</div></article>`;
  }).join("") || `<div class="notice">条件に合う入試回が見つかりません。検索や絞り込みを変更してください。<br><button type="button" class="secondary" onclick="resetExamFilters('${prefix}')">条件をリセット</button></div>`;
}

function schoolTypeLabel(type) {
  return ({ national: "国立", private: "私立", public_integrated: "公立" })[type] || "区分不明";
}

function classifyExamMethod(session) {
  if (session?.examKind === "aptitude") return "other";
  if (!Array.isArray(session?.subjects) || !session.subjects.length) return "unknown";
  const subjects = getExamSubjectKeys(session);
  if (!subjects) return "other";
  const values = [...subjects].sort().join(",");
  if (values === ["japanese", "math", "science", "social"].sort().join(",")) return "four";
  if (values === ["japanese", "math"].sort().join(",")) return "japanese_math";
  if (values === ["math", "science"].sort().join(",")) return "math_science";
  return "other";
}

function getExamSubjectKeys(session) {
  const aliases = {
    "国語": "japanese", "算数": "math", "理科": "science", "社会": "social",
    japanese: "japanese", math: "math", science: "science", social: "social"
  };
  if (!Array.isArray(session?.subjects) || !session.subjects.length) return null;
  const normalized = session.subjects.map(subject => aliases[subject]);
  return normalized.every(Boolean) && new Set(normalized).size === normalized.length ? normalized : null;
}

function formatExamMethod(session) {
  if (session?.examKind === "aptitude") return "適性検査型";
  if (session?.examKind === "normal") return "通常入試";
  if (session?.examType) return session.examType;
  const category = classifyExamMethod(session);
  return category === "unknown" ? "方式不明" : category === "four" ? "4科" :
    category === "japanese_math" ? "2科（国算）" : category === "math_science" ? "2科（算理）" : "その他";
}

function formatExamSubjects(session) {
  if (session?.examKind === "aptitude") {
    const points = session.aptitudePoints || {};
    const parts = [];
    if (points.aptitude1 > 0) parts.push(`適性検査1 ${points.aptitude1}点（${session.aptitude1JapaneseMain ? "国語" : "算数・理科・社会"}）`);
    if (points.aptitude2 > 0) parts.push(`適性検査2 ${points.aptitude2}点（${session.aptitude1JapaneseMain ? "算数・理科・社会" : "国語"}）`);
    if (points.aptitude3 > 0) parts.push(`適性検査3 ${points.aptitude3}点（算数・理科）`);
    return parts.length ? parts.join(" / ") : "配点情報なし";
  }
  if (session?.subjectPoints) {
    const labels = { japanese: "国語", math: "算数", science: "理科", social: "社会" };
    const parts = Object.entries(session.subjectPoints).filter(([, points]) => points > 0)
      .map(([key, points]) => `${labels[key]} ${points}点`);
    return parts.length ? parts.join(" / ") : "配点情報なし";
  }
  if (!Array.isArray(session?.subjects) || !session.subjects.length) return "配点情報なし";
  const keys = getExamSubjectKeys(session);
  return keys
    ? `${keys.map(key => subjects.find(subject => subject.key === key)?.name || key).join("・")}（配点情報なし）`
    : "配点情報なし";
}

function getCommuteInfo(school) {
  const municipalityId = state.birthplace?.municipalityId;
  if (!school || !municipalityId) return null;
  const record = commuteTimes[`${municipalityId}_${school.id}`];
  if (!record || record.verified !== true || !Number.isFinite(record.roundedMinutes)) return null;
  const minutes = record.roundedMinutes;
  return {
    minutes,
    rawMinutes: Number.isFinite(record.rawMinutes) ? record.rawMinutes : null,
    quality: minutes <= 30 ? "近い" : minutes <= 60 ? "やや近い" : "遠い"
  };
}

function sessionMatchesFilters(session, probabilityFilter, methodFilter, distanceFilter,
  schoolTypeFilter = "all", scoreMin = null, scoreMax = null, school = session?.school, examKindFilter = "all") {
  if (examKindFilter !== "all" && session.examKind !== examKindFilter) return false;
  const probability = passProbabilityForSession(currentDeviationForSession(session), session);
  if (probabilityFilter !== "all") {
    const category = getProbabilityBand(probability);
    const expected = { difficult: "難しい", target: "狙い目", safety: "滑り止め" }[probabilityFilter];
    if (probabilityFilter === "provisional" && !assessSession(session, currentDeviationForSession(session)).provisional) return false;
    if (probabilityFilter !== "provisional" && category !== expected) return false;
  }
  if (methodFilter !== "all" && classifyExamMethod(session) !== methodFilter) return false;
  if (schoolTypeFilter !== "all" && school?.schoolType !== schoolTypeFilter &&
    !(schoolTypeFilter === "public" && school?.schoolType === "public_integrated")) return false;
  const hensachi50 = verifiedSessionValue(session, "yotsuya50");
  if ((scoreMin != null || scoreMax != null) && !Number.isFinite(hensachi50)) return false;
  if (scoreMin != null && hensachi50 < scoreMin) return false;
  if (scoreMax != null && hensachi50 > scoreMax) return false;
  if (distanceFilter !== "all") {
    const commute = getCommuteInfo(school);
    if (distanceFilter === "unknown") return !commute;
    if (!commute) return false;
    const category = commute.minutes <= 30 ? "near" : commute.minutes <= 60 ? "medium" : "far";
    if (category !== distanceFilter) return false;
  }
  return true;
}

function resetExamFilters(prefix) {
  const searchId = `${prefix}SchoolSearch`;
  if ($(searchId)) $(searchId).value = "";
  [`${prefix}ProbabilityFilter`, `${prefix}MethodFilter`, `${prefix}DistanceFilter`,
    `${prefix}PrefFilter`, `${prefix}TypeFilter`, `${prefix}ExamKindFilter`, `${prefix}DateFilter`].forEach(id => {
    if ($(id)) $(id).value = "all";
  });
  [`${prefix}ScoreMin`, `${prefix}ScoreMax`].forEach(id => {
    if ($(id)) $(id).value = "";
  });
  const key = prefix === "exam" ? "exam" : prefix === "setup" ? "setup" : "study";
  renderSchools(`${key}SchoolList`, `${key}SchoolSearch`);
}

function setFirstChoice(id, sessionId) {
  setTargetChoice("first", id, sessionId);
}

function addExamSchool(id, sessionId) {
  if (state.examResults.some(result => result.stage === state.applicationStage)) {
    toast("受験開始後は出願校を変更できません。");
    return;
  }
  const school = schoolById(id);
  const session = getExamSession(id, sessionId);
  if (!school || !session || !canAttendExamSession(school, session)) {
    toast("性別・出生地の受験資格を満たす入試回を選択してください。");
    return;
  }
  const expectedMonth = state.applicationStage === "january" ? 1 : 2;
  if (Number(session.date.split("/")[0]) !== expectedMonth) {
    toast("この段階で出願できる入試回を選択してください。");
    return;
  }
  const monthEntries = state.route.filter(entry =>
    Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === expectedMonth
  );
  if (monthEntries.length >= getExamLimit(expectedMonth)) {
    toast(`${expectedMonth}月の選択上限は${getExamLimit(expectedMonth)}回です。`);
    return;
  }
  if (state.route.some(item => item.sessionId === sessionId)) {
    toast("この入試回はすでに登録されています。");
    return;
  }
  if (expectedMonth === 2 && state.route.some(item => {
    const selected = getExamSessionById(item.sessionId);
    return selected && selected.date === session.date && selected.period === session.period;
  })) {
    toast("同じ2月の日程枠には複数の入試回を登録できません。");
    return;
  }
  state.route.push({ schoolId: id, sessionId, session: formatSessionLabel(session) });
  state.route.sort((left, right) => sessionSortValue(left.sessionId) - sessionSortValue(right.sessionId));
  renderSelectionSlot();
  renderExamRoute();
  renderSchools("examSchoolList", "examSchoolSearch");
  saveGameState();
}

function removeExamSchool(index) {
  const entry = state.route[index];
  if (!entry || state.examResults.some(result => result.sessionId === entry.sessionId)) {
    toast("受験開始後は出願校を変更できません。");
    return;
  }
  state.route.splice(index, 1);
  renderExamRoute();
  renderSelectionSlot();
  renderSchools("examSchoolList", "examSchoolSearch");
  saveGameState();
}

function renderExamRoute() {
  const migrationNotice = $("migrationNotice");
  if (migrationNotice) {
    const unresolvedCount = state.legacyUnassignedExamEntries?.length || 0;
    migrationNotice.classList.toggle("hide", !state.migrationNeedsReview);
    migrationNotice.innerHTML = state.migrationNeedsReview
      ? `<b>旧セーブデータの確認が必要です</b><p>日程を特定できない受験記録 ${unresolvedCount} 件は1月・2月に振り分けず、未分類のまま保存しています。</p><button type="button" class="secondary" onclick="confirmLegacyExamMigration()">未分類データを保持したまま続ける</button>`
      : "";
  }
  const rows = state.route.map((item, routeIndex) => {
    const school = schoolById(item.schoolId);
    const session = getExamSession(item.schoolId, item.sessionId);
    const assessment = assessSession({ ...session, schoolType: school?.schoolType, school },
      currentDeviationForSession(session));
    const result = state.examResults.find(candidate => candidate.sessionId === item.sessionId);
    const detail = `${formatSessionLabel(session)}・${formatExamMethod(session)}・判定 ${result?.grade || assessment.grade}${result ? `・${result.pass === true ? "合格" : result.pass === false ? "不合格" : "結果未確定"}` : ""}`;
    const month = Number(session?.date.split("/")[0]);
    const canRemove = !result && state.applicationStage === (month === 1 ? "january" : "february");
    return {
      sort: sessionSortValue(item.sessionId),
      render: index => `<div class="route-item"><div class="route-num">${index + 1}</div><div><b>${escapeHtml(school?.name || "学校情報を確認できません")}</b><p>${escapeHtml(detail)}</p></div><button class="secondary" onclick="removeExamSchool(${routeIndex})" ${canRemove ? "" : "disabled"}>外す</button></div>`
    };
  });
  rows.sort((left, right) => left.sort - right.sort);
  $("examRoute").innerHTML = rows.length
    ? rows.map((row, index) => row.render(index)).join("")
    : '<div class="notice">受験回はまだ登録されていません。受験しない場合は選択せずに次へ進めます。</div>';
  updateAdmissionProgress();
  renderSelectionSlot();
  if (state.applicationStage === "january") {
    $("examControls").innerHTML = state.admissionProgress.januarySelectionCompleted
      ? '<button onclick="proceedToJanuaryStudy()">1月合格発表を確認して小6・1月の学習へ</button>'
      : '<button onclick="finalizeJanuaryApplications()">1月の選択を確定して合格発表へ</button>';
    return;
  }
  if (state.applicationStage === "januaryResults") {
    $("examControls").innerHTML = `<button onclick="proceedToJanuaryStudy()">1月の結果を確認して小6・1月の学習へ</button>`;
    return;
  }
  if (state.applicationStage === "february") {
    $("examControls").innerHTML = state.admissionProgress.februarySelectionCompleted
      ? '<button onclick="startExamRun()">2月の合格発表へ進む</button>'
      : '<button onclick="startExamRun()">2月の選択を確定して合格発表へ</button>';
    return;
  }
  $("examControls").innerHTML = "";
}

function confirmLegacyExamMigration() {
  if (!state.migrationNeedsReview) return;
  state.migrationNeedsReview = false;
  renderExamRoute();
  saveGameState();
  toast("未分類の旧受験記録は削除せず、現行の受験枠にも加えずに保持しました。");
}

function finalizeJanuaryApplications() {
  if (state.admissionProgress.januarySelectionCompleted) return;
  if (state.migrationNeedsReview) {
    toast("旧受験データの振り分けを確認してから進んでください。");
    return;
  }
  const januaryEntries = state.route.filter(entry =>
    Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 1
  );
  if (januaryEntries.length > JANUARY_EXAM_LIMIT) {
    toast(`1月は最大${JANUARY_EXAM_LIMIT}校まで選択できます。`);
    return;
  }
  state.admissionProgress.januarySelectionCompleted = true;
  state.admissionProgress.stage = "january_results";
  state.examEntries = januaryEntries.map(entry => ({
    examEntryId: `entry-${entry.sessionId}`,
    schoolId: entry.schoolId,
    examSessionId: entry.sessionId,
    month: 1,
    result: null,
    procedureStatus: "not_started"
  }));
  for (const entry of state.examEntries) {
    const result = calculateExamResult(entry, "january");
    state.examResults.push(result);
  }
  state.applicationStage = "januaryResults";
  $("applicationInstructions").textContent = "1月に受験した入試回ごとの結果です。";
  $("examResult").innerHTML = renderStageResults("january");
  renderExamRoute();
  saveGameState();
}

function calculateExamResult(entry, stage) {
  const school = schoolById(entry.schoolId);
  const session = getExamSession(entry.schoolId, entry.examSessionId);
  const nnBonus = state.nnCourse && state.firstChoice === entry.schoolId && school && isNnTarget(school) ? 4 : 0;
  const examAdjustment = (state.juku.mental - 50) * 0.12 +
    (state.juku.confidence - 50) * 0.15 + rand(-3, 3);
  const baseDeviation = currentDeviationForSession(session);
  const currentDeviation = (Number.isFinite(baseDeviation) ? baseDeviation : getCurrentDeviation()) +
    examAdjustment + nnBonus;
  const assessment = assessSession({ ...session, schoolType: school?.schoolType, school }, currentDeviation);
  const probability = assessment.probability;
  const pass = Math.random() * 100 < probability;
  entry.result = pass;
  return {
    schoolId: entry.schoolId, sessionId: entry.examSessionId, name: school?.name || "学校情報を確認できません",
    session: formatSessionLabel(session), stage, currentDeviation, probability, pass,
    grade: assessment.grade,
    assessment: {
      provisional: assessment.provisional,
      source: assessment.source,
      reason: assessment.reason,
      unavailableData: [
        verifiedSessionValue(session, "yotsuya50") == null ? "50%基準" : null,
        verifiedSessionValue(session, "yotsuya80") == null ? "80%基準" : null
      ].filter(Boolean)
    },
    examType: session?.examType || formatExamMethod(session), examSubjects: formatExamSubjects(session)
  };
}

function renderStageResults(stage) {
  const results = state.examResults.filter(result => result.stage === stage);
  const cards = results.map(result => {
    const entry = state.examEntries.find(item => item.examSessionId === result.sessionId);
    const procedure = entry?.procedureStatus === "completed" ? "手続き済み" : "";
    const procedureButton = result.pass === true && entry?.procedureStatus !== "completed"
      ? `<button class="secondary" onclick="completeAdmissionProcedure('${escapeHtml(result.sessionId)}')">入学手続きを完了</button>`
      : "";
    const grade = result.grade || "C";
    return `<div class="scoreline"><span>${escapeHtml(result.session)}　${escapeHtml(result.name)}<br>${escapeHtml(result.examType || "入試方式を確認できません")}・${escapeHtml(result.examSubjects || "配点情報なし")} ${procedure}</span><b><span class="grade-badge grade-${grade.toLowerCase()}">${grade}</span><br><span style="color:${result.pass === true ? "var(--green)" : result.pass === false ? "var(--red)" : "var(--muted)"}">${result.pass === true ? "合格" : result.pass === false ? "不合格" : "結果未確定"}</span></b>${procedureButton}</div>`;
  });
  return `<div class="result"><h3>${stage === "january" ? "1月合格発表" : "2月合格発表"}</h3>${results.length
    ? cards.join("")
    : '<p>この月の受験はありませんでした。</p>'}</div>`;
}

function completeAdmissionProcedure(sessionId) {
  const entry = state.examEntries.find(item => item.examSessionId === sessionId);
  const result = state.examResults.find(item => item.sessionId === sessionId);
  if (!entry || result?.pass !== true) {
    toast("合格した入試回のみ、入学手続きを記録できます。");
    return;
  }
  entry.procedureStatus = "completed";
  if (state.phase === "result") showExamCompletion();
  else $("examResult").innerHTML = renderStageResults(result.stage);
  saveGameState();
  toast("入学手続きを記録しました。");
}

function proceedToJanuaryStudy() {
  state.admissionProgress.januaryResultsCompleted = true;
  state.admissionProgress.stage = "january_results";
  state.applicationStage = "studyJanuary";
  state.phase = "study";
  state.juku.month = 33;
  showPhase();
  beginMonth();
  saveGameState();
  toast("1月校の出願を確定しました。小6・1月の学習を始めます。");
}

function startExamRun() {
  if (state.applicationStage !== "february") return;
  if (state.migrationNeedsReview) {
    toast("旧受験データの振り分けを確認してから進んでください。");
    return;
  }
  const februaryEntries = state.route.filter(entry =>
    Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 2
  );
  if (februaryEntries.length > FEBRUARY_EXAM_LIMIT) {
    toast(`2月は最大${FEBRUARY_EXAM_LIMIT}校まで選択できます。`);
    return;
  }
  if (state.admissionProgress.februarySelectionCompleted) {
    state.applicationStage = "februaryResults";
    state.phase = "exam";
    state.admissionProgress.stage = "february_results";
    state.examIndex = 0;
    state.examEntries = state.route
      .filter(entry => Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 2)
      .map(entry => ({
        examEntryId: `entry-${entry.sessionId}`, schoolId: entry.schoolId,
        examSessionId: entry.sessionId, month: 2, result: null, procedureStatus: "not_started"
      }));
    runNextExam();
    return;
  }
  state.admissionProgress.februarySelectionCompleted = true;
  state.admissionProgress.stage = "february_results";
  state.applicationStage = "februaryResults";
  state.phase = "exam";
  state.examIndex = 0;
  state.examEntries = state.examEntries.filter(entry => entry.month === 1).concat(
    state.route.filter(entry => Number(getExamSessionById(entry.sessionId)?.date.split("/")[0]) === 2)
      .map(entry => ({
        examEntryId: `entry-${entry.sessionId}`, schoolId: entry.schoolId,
        examSessionId: entry.sessionId, month: 2, result: null, procedureStatus: "not_started"
      }))
  );
  state.admissionProgress.stage = "february_results";
  runNextExam();
}

function runNextExam() {
  const entries = state.examEntries.filter(entry => entry.month === 2);
  if (state.examIndex >= entries.length) {
    showExamCompletion();
    return;
  }
  const entry = entries[state.examIndex];
  const result = calculateExamResult(entry, "february");
  state.examResults.push(result);
  state.examIndex++;
  const grade = result.grade || "C";
  $("examResult").innerHTML = `<div class="result"><h3>${escapeHtml(result.session)}　${escapeHtml(result.name)}</h3><div class="big" style="font-size:24px;color:${result.pass ? "var(--green)" : "var(--red)"}">${result.pass ? "合格！" : "不合格"}</div><p>${escapeHtml(result.examType)}・${escapeHtml(result.examSubjects)}</p><span class="grade-badge grade-${grade.toLowerCase()}">${grade}</span></div>`;
  renderExamRoute();
  $("examControls").innerHTML = `<button onclick="runNextExam()">${state.examIndex < entries.length ? "次の受験へ" : "合格発表を確認する"}</button>`;
  saveGameState();
}

function showExamCompletion() {
  state.phase = "result";
  const first = schoolById(state.firstChoice);
  const passed = state.examResults.filter(result => result.pass);
  const passedOptions = passed.map(result =>
    `<option value="${result.sessionId}">${escapeHtml(result.session)}・${escapeHtml(result.name)}</option>`
  ).join("");
  const firstResult = state.examResults.find(result => result.schoolId === first?.id);
  const resultsHtml = state.examResults.map(result => {
    const entry = state.examEntries.find(item => item.examSessionId === result.sessionId);
    const procedure = entry?.procedureStatus === "completed" ? "・手続き済み" : "";
    const procedureButton = result.pass === true && entry?.procedureStatus !== "completed"
      ? `<button class="secondary" onclick="completeAdmissionProcedure('${escapeHtml(result.sessionId)}')">入学手続きを完了</button>`
      : "";
    const grade = result.grade || "C";
    return `<div class="scoreline"><span>${escapeHtml(result.session)}　${escapeHtml(result.name)}<br>${escapeHtml(result.examType || "入試方式を確認できません")}・${escapeHtml(result.examSubjects || "配点情報なし")}${procedure}</span><b><span class="grade-badge grade-${grade.toLowerCase()}">${grade}</span><br><span style="color:${result.pass ? "var(--green)" : "var(--red)"}">${result.pass ? "合格" : "不合格"}</span></b>${procedureButton}</div>`;
  }).join("");
  const finalizedSchool = state.examResults.find(result => result.sessionId === state.finalExamSessionId);
  const decisionMarkup = state.finished
    ? `<div class="result"><h3>最終進学先</h3><div class="big">${finalizedSchool ? `${escapeHtml(finalizedSchool.name)}（${escapeHtml(finalizedSchool.session)}）` : "進学先未選択"}</div><p>手続き状況：${finalizedSchool ? "完了" : "未手続き"}</p></div>`
    : `<div class="result"><h3>最終進学先を選択</h3>${passed.length
    ? `<div class="field"><label for="finalSchoolChoice">進学する合格校</label><select id="finalSchoolChoice">${passedOptions}</select></div><p class="small">入学手続き期限は学校ごとの案内をご確認ください。</p><button onclick="chooseFinalSchool()">進学先を確定</button>`
    : '<p>合格校がないため、進学先を指定できません。</p><button onclick="chooseFinalSchool()">結果を確定</button>'}</div>`;
  $("finalResult").innerHTML = `<div class="badge">${escapeHtml(state.name)} · ${escapeHtml(state.gender || "")}</div><div class="result"><h3>第一志望</h3><div class="big">${escapeHtml(first?.name || "未設定")}</div><p>受験結果：${firstResult ? firstResult.pass === true ? "合格" : firstResult.pass === false ? "不合格" : "結果未確定" : "未受験"}${firstResult ? ` ・判定 ${firstResult.grade || "C"}` : ""}</p><p>合格 ${passed.length} / ${state.examResults.length} 回</p></div><h3>1月・2月の受験結果</h3>${resultsHtml || '<p>受験はありませんでした。</p>'}${decisionMarkup}<p class="small">この結果はゲーム内の参考判定で、実際の合格を保証するものではありません。</p>`;
  $("examControls").innerHTML = "";
  showPhase();
  toast("受験結果が出ました。お疲れさまでした！");
  saveGameState();
}

function chooseFinalSchool() {
  const selection = $("finalSchoolChoice");
  const selectedSessionId = selection?.value || null;
  const chosen = selectedSessionId
    ? state.examResults.find(result => result.sessionId === selectedSessionId && result.pass === true)
    : null;
  if (selectedSessionId && !chosen) {
    toast("合格した入試回から進学先を選んでください。");
    return;
  }
  state.finalSchoolId = chosen?.schoolId || null;
  state.finalExamSessionId = chosen?.sessionId || null;
  state.admissionProgress.stage = "completed";
  state.admissionProgress.februaryResultsCompleted = true;
  state.finished = true;
  state.examEntries.forEach(entry => {
    if (chosen && entry.examSessionId === chosen.sessionId) entry.procedureStatus = "completed";
  });
  const destination = chosen
    ? `${escapeHtml(chosen.name)}（${escapeHtml(chosen.session)}）`
    : "進学先未選択";
  $("finalResult").insertAdjacentHTML("afterbegin", `<div class="notice"><b>最終進学先：</b>${destination}<br><b>手続き状況：</b>${chosen ? "選択した学校の手続きを完了" : "未手続き"}</div>`);
  $("finalResult").querySelector(".result:last-of-type").innerHTML = `<h3>進学先</h3><div class="big">${destination}</div>`;
  saveGameState();
  updateAdmissionProgress();
  toast("進学先を保存しました。");
}

function resetGame() {
  state = createState();
  try {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem("jukenkquest-save-v2");
    localStorage.removeItem("jukenkquest-save-v1");
    localStorage.removeItem("jukenkquest-save");
    $("resumeGameButton").classList.add("hide");
  } catch (error) {
    console.error("保存データを削除できませんでした。", error);
    toast("保存データを削除できませんでした。ブラウザーの保存領域を確認してください。");
  }
  chart?.destroy();
  chart = null;
  $("playerName").value = "";
  $("setupHobby").value = "none";
  $("setupMessage").textContent = "";
  $("setupGenderMessage").textContent = "";
  $("setupGenderMessage").classList.add("hide");
  $("setupTargetFields").classList.add("hide");
  $("startGameButton").textContent = "第一志望を確定して開始";
  $("setupSchoolSearch").value = "";
  $("studySchoolSearch").value = "";
  $("examSchoolSearch").value = "";
  $("setupPrefFilter").value = "all";
  $("studyPrefFilter").value = "all";
  $("examPrefFilter").value = "all";
  $("setupTypeFilter").value = "all";
  $("studyTypeFilter").value = "all";
  $("examTypeFilter").value = "all";
  $("monthSummary").innerHTML = "";
  $("monthEvent").innerHTML = "";
  $("examResult").innerHTML = "";
  $("finalResult").innerHTML = "";
  $("studyTargets").innerHTML = "";
  ["setupProbabilityFilter", "setupMethodFilter", "setupDistanceFilter", "studyProbabilityFilter", "studyMethodFilter",
    "setupExamKindFilter", "studyExamKindFilter", "examExamKindFilter",
    "setupDateFilter", "studyDateFilter", "examDateFilter",
    "studyDistanceFilter", "examProbabilityFilter", "examMethodFilter", "examDistanceFilter"]
    .forEach(id => { $(id).value = "all"; });
  ["setupScoreMin", "setupScoreMax", "studyScoreMin", "studyScoreMax", "examScoreMin", "examScoreMax"]
    .forEach(id => { $(id).value = ""; });
  $("latestGroupTest").textContent = "組分けテスト後に各科目の結果を表示します。";
  updateSetupStepUI();
  showPhase();
}

function resumeSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem("jukenkquest-save-v2") ||
      localStorage.getItem("jukenkquest-save-v1") ||
      localStorage.getItem("jukenkquest-save");
    if (!raw) {
      toast("再開できる保存データがありません。");
      return;
    }
    const parsed = JSON.parse(raw);
    const restored = migrateState(parsed);
    if (!restored?.juku || !["setup", "study", "exam", "result"].includes(restored.phase)) {
      throw new Error("保存データの形式を認識できません。");
    }
    state = restored;
    if (state.birthplace) {
      const savedBirthplace = state.birthplace;
      const municipality = municipalityData.find(item =>
        item.id === savedBirthplace.municipalityId ||
        (item.prefecture === savedBirthplace.prefecture && item.municipality === savedBirthplace.municipality)
      );
      state.birthplace = municipality ? {
        prefecture: municipality.prefecture,
        municipality: municipality.municipality,
        municipalityId: municipality.id,
        representativeStation: municipality.representativeStation || null
      } : null;
    }
    if (!state.birthplace) {
      state.pendingResumePhase = state.phase;
      state.phase = "setup";
      $("setupMessage").textContent = "この保存データの出生地を確認できません。出生地を選択してから「保存したゲームを再開」を押してください。";
    }
    $("playerName").value = state.name || "";
    $("setupGenderMessage").classList.toggle("hide", !state.setupGenderChosen);
    $("setupGenderMessage").innerHTML = state.setupGenderChosen
      ? `<b>性別：</b>${escapeHtml(state.gender || "未決定")}<br><b>出生地：</b>${escapeHtml(state.birthplace?.prefecture || "未決定")} ${escapeHtml(state.birthplace?.municipality || "")}`
      : "";
    $("setupTargetFields").classList.toggle("hide", !state.setupGenderChosen);
    state.setupStep = state.pendingResumePhase ? 1 : (state.setupStep || 1);
    updateSetupStepUI();
    $("startGameButton").classList.toggle("hide", Boolean(state.pendingResumePhase));
    $("resumeGameButton").classList.remove("hide");
    showPhase();
    if (state.pendingResumePhase) {
      saveGameState();
      return;
    }
    if (state.phase === "study") {
      updateStudyProfile();
      updateMeters();
      updateChart();
      if (state.event?.choices) {
        const month = getMonthLabel(state.juku.month);
        $("monthEvent").innerHTML = `<h3>${month}：${escapeHtml(state.event.title)}</h3><p>${escapeHtml(state.event.desc)}</p>${state.event.genre ? `<p class="small">${escapeHtml(state.event.genre)}</p>` : ""}<div class="event-choice">${state.event.choices.map((choice, index) => `<button onclick="chooseMonthlyOption(${index})">${escapeHtml(choice.label)}</button>`).join("")}</div>`;
      } else if (state.currentTask) {
        renderMonthlyTask(state.currentTask);
      } else {
        continueMonthlyFlow();
      }
    } else if (state.phase === "exam") {
      const first = schoolById(state.firstChoice);
      $("examProfile").innerHTML = `<b>性別：</b>${escapeHtml(state.gender || "未設定")}　<b>4科偏差値：</b>${getCurrentDeviation().toFixed(1)}　<b>第一志望：</b>${escapeHtml(first?.name || "未設定")}　<b>日曜特訓：</b>${state.nnCourse ? "受講" : "未受講"}`;
      if (state.applicationStage === "january") {
        $("applicationInstructions").textContent = "1月の入試回一覧から最大4回まで選択できます。";
      } else if (state.applicationStage === "february") {
        const januaryResults = state.examResults.filter(result => result.stage === "january");
        $("applicationInstructions").textContent = `2月の日程メニューから最大6回まで選択できます。1月は${januaryResults.length}回受験し、合格${januaryResults.filter(result => result.pass === true).length}回・結果未確定${januaryResults.filter(result => result.pass == null).length}回です。`;
      } else if (state.applicationStage === "januaryResults") {
        $("applicationInstructions").textContent = "1月に受験した入試回ごとの結果です。";
      } else if (state.applicationStage === "februaryResults") {
        $("applicationInstructions").textContent = "2月に受験した入試回ごとの結果を確認しています。";
      }
      renderSchools("examSchoolList", "examSchoolSearch");
      renderExamRoute();
      if (state.applicationStage === "januaryResults") {
        $("examResult").innerHTML = renderStageResults("january");
      } else if (state.applicationStage === "februaryResults") {
        const februaryResults = state.examResults.filter(result => result.stage === "february");
        $("examResult").innerHTML = februaryResults.length
          ? renderStageResults("february")
          : "";
        const februaryEntries = state.examEntries.filter(entry => entry.month === 2);
        $("examControls").innerHTML = `<button onclick="${state.examIndex >= februaryEntries.length ? "showExamCompletion()" : "runNextExam()"}">${state.examIndex >= februaryEntries.length ? "合格発表を確認する" : "次の受験へ"}</button>`;
      }
      renderSelectionSlot();
    } else if (state.phase === "result") {
      showExamCompletion();
    }
    saveGameState();
    toast("保存したゲームを再開しました。");
  } catch (error) {
    console.error("保存データを読み込めませんでした。", error);
    toast(`保存データを読み込めませんでした：${error.message}`);
  }
}

function refreshResumeButton() {
  try {
    const saved = localStorage.getItem(SAVE_KEY) || localStorage.getItem("jukenkquest-save-v2") ||
      localStorage.getItem("jukenkquest-save-v1") ||
      localStorage.getItem("jukenkquest-save");
    $("resumeGameButton").classList.toggle("hide", !saved);
  } catch (error) {
    console.error("保存データの確認に失敗しました。", error);
    $("resumeGameButton").classList.add("hide");
    toast("保存データを確認できませんでした。ブラウザーの保存領域を確認してください。");
  }
}

function toast(message) {
  const element = $("toast");
  element.textContent = message;
  element.classList.remove("hide");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.add("hide"), 2500);
}

async function initializeGame() {
  state = createState();
  try {
    await loadStaticData();
  } catch (error) {
    staticDataError = error instanceof Error ? error.message : String(error);
    console.error("静的データの読み込みに失敗しました。", { stage: "loadStaticData", detail: staticDataError }, error);
    toast(`学校情報を読み込めませんでした：${staticDataError}`);
    $("setupMessage").textContent = `学校情報の読み込みに失敗しました（${staticDataError}）。ページを再読み込みしてください。`;
  }
  validateSchoolExamSessions();
  updateSetupStepUI();
  showPhase();
  refreshResumeButton();
}

initializeGame();
window.addEventListener("resize", () => chart?.resize());
window.addEventListener("beforeunload", () => {
  if (state?.gender || state?.birthplace) saveGameState();
});
