// ============================================================================
// 2027 A/L STUDY HUB — AUTH, ONBOARDING & DYNAMIC STUDY ENGINE
// ============================================================================

const ACTIVE_USER_KEY = "al2027_active_user_v1";
const GOOGLE_CLIENT_ID = "167966713290-lp6p2g6beo4sbfeuv0bvtl5b3bl8p3hc.apps.googleusercontent.com";

const MINI_CHECK_SVG = `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const CHECK_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

// Active Session & User State
let currentUser = null;
let userProfile = null;
let syllabusState = {};
let noSchoolDays = { 1: false, 2: false, 4: false };
let todayNoSchoolActive = false;
let TIMETABLE_DATA = [];
let DEGREES_DATA = [];

let activeSubject = "maths";
let activeStatusFilter = "all";
let timetableView = "full";
let degreeFilter = "all";

// Onboarding wizard transient state
let obStep = 1;
let obSelectedSubjects = ["maths", "physics", "ict"];
let obAnswers = {
  examYear: "2027",
  medium: "Sinhala",
  schoolMode: "full",
  studyHours: "4-5",
  stage: "starting",
  goal: "ugc",
};

// ----------------------------------------------------------------------------
// Per-User Storage Helpers
// ----------------------------------------------------------------------------
function uKey(suffix) {
  const uid = currentUser ? currentUser.id : "guest";
  return `al2027_u_${uid}_${suffix}`;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return typeof fallback === "function" ? fallback() : structuredClone(fallback);
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) { }
}

function getTodayDateStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// ----------------------------------------------------------------------------
// Google OAuth & Local Friend Sign-In
// ----------------------------------------------------------------------------
function decodeJwtPayload(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function initGoogleSignIn() {
  const btnContainer = document.getElementById("googleSignInBtn");
  const notice = document.getElementById("googleClientNotice");

  if (window.location.protocol === "file:") {
    btnContainer.innerHTML = "";
    notice.style.display = "block";
    notice.textContent = "Google Sign-In requires http://localhost or https:// hosting (cannot run from file://).";
    return;
  }

  notice.style.display = "none";
  if (window.google && window.google.accounts && window.google.accounts.id) {
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        const payload = decodeJwtPayload(response.credential);
        if (payload && payload.sub) {
          completeSignIn({
            id: payload.sub,
            name: payload.name || payload.email,
            email: payload.email || "",
            picture: payload.picture || "",
            provider: "google",
          });
        }
      },
    });
    btnContainer.innerHTML = "";
    window.google.accounts.id.renderButton(btnContainer, {
      theme: "outline",
      size: "large",
      shape: "pill",
      width: 320,
      text: "continue_with",
    });
  } else {
    setTimeout(initGoogleSignIn, 300);
  }
}

function completeSignIn(userObj) {
  currentUser = userObj;
  saveJson(ACTIVE_USER_KEY, userObj);
  document.getElementById("authGate").style.display = "none";
  bootUserSession();
}

function signOutUser() {
  localStorage.removeItem(ACTIVE_USER_KEY);
  currentUser = null;
  userProfile = null;
  if (window.google && window.google.accounts && window.google.accounts.id) {
    window.google.accounts.id.disableAutoSelect();
  }
  document.getElementById("userDropdown").classList.remove("open");
  document.getElementById("userMenuWrap").style.display = "none";
  showAuthGate();
}

function showAuthGate() {
  document.getElementById("authGate").style.display = "flex";
  initGoogleSignIn();
}

// User navbar dropdown
document.getElementById("userMenuBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  document.getElementById("userDropdown").classList.toggle("open");
});

document.addEventListener("click", () => {
  document.getElementById("userDropdown").classList.remove("open");
});

document.getElementById("editOnboardingBtn").addEventListener("click", () => {
  document.getElementById("userDropdown").classList.remove("open");
  openOnboarding(true);
});

document.getElementById("signOutBtn").addEventListener("click", signOutUser);

// ----------------------------------------------------------------------------
// First-Login Onboarding Wizard
// ----------------------------------------------------------------------------
let obActiveCategory = "All";

function renderStreamPresets() {
  const wrap = document.getElementById("streamPresetChips");
  wrap.innerHTML = STREAM_PRESETS.slice(0, 6)
    .map((p) => `<button type="button" class="choice-pill" data-preset="${p.id}">${p.label}</button>`)
    .join("");

  wrap.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = STREAM_PRESETS.find((x) => x.id === btn.dataset.preset);
      if (preset) {
        obSelectedSubjects = [...preset.subjects];
        syncSubjectPickerUI();
      }
    });
  });
}

function renderSubjectPicker() {
  const tabsEl = document.getElementById("subjectCategoryTabs");
  const gridEl = document.getElementById("subjectPickerGrid");
  const categories = ["All", ...new Set(Object.values(SUBJECT_CATALOG).map((s) => s.category))];

  tabsEl.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="choice-pill ${cat === obActiveCategory ? "active" : ""}" data-ob-cat="${cat}">${cat}</button>`
    )
    .join("");

  tabsEl.querySelectorAll("[data-ob-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      obActiveCategory = btn.dataset.obCat;
      renderSubjectPicker();
      syncSubjectPickerUI();
    });
  });

  const list =
    obActiveCategory === "All"
      ? Object.values(SUBJECT_CATALOG)
      : Object.values(SUBJECT_CATALOG).filter((s) => s.category === obActiveCategory);

  gridEl.innerHTML = list
    .map(
      (s) =>
        `<button type="button" class="choice-pill" data-pick-subj="${s.id}">${s.name}</button>`
    )
    .join("");

  gridEl.querySelectorAll("[data-pick-subj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.pickSubj;
      if (obSelectedSubjects.includes(id)) {
        obSelectedSubjects = obSelectedSubjects.filter((x) => x !== id);
      } else {
        if (obSelectedSubjects.length >= 3) {
          obSelectedSubjects.shift();
        }
        obSelectedSubjects.push(id);
      }
      syncSubjectPickerUI();
    });
  });
}

function syncSubjectPickerUI() {
  document.querySelectorAll("[data-pick-subj]").forEach((btn) => {
    btn.classList.toggle("active", obSelectedSubjects.includes(btn.dataset.pickSubj));
  });
  const badge = document.getElementById("subjectCountBadge");
  badge.textContent = `SUBJECTS (${obSelectedSubjects.length} / 3 SELECTED)`;

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    const preset = STREAM_PRESETS.find((x) => x.id === btn.dataset.preset);
    const match =
      preset &&
      obSelectedSubjects.length === 3 &&
      preset.subjects.every((id) => obSelectedSubjects.includes(id));
    btn.classList.toggle("active", Boolean(match));
  });
}

function openOnboarding(isEditing = false) {
  obStep = 1;

  const gAvatar = document.getElementById("obGoogleAvatar");
  const gName = document.getElementById("obGoogleName");
  const gEmail = document.getElementById("obGoogleEmail");
  if (currentUser) {
    if (currentUser.picture) {
      gAvatar.innerHTML = `<img src="${currentUser.picture}" alt="${currentUser.name}" />`;
    } else {
      gAvatar.textContent = (currentUser.name || "G").charAt(0).toUpperCase();
    }
    gName.textContent = currentUser.name || "Google Account";
    gEmail.textContent = currentUser.email || "Google Account";
  }

  obSelectedSubjects =
    isEditing && userProfile && Array.isArray(userProfile.subjects)
      ? [...userProfile.subjects]
      : ["maths", "physics", "ict"];

  obAnswers = {
    examYear: (userProfile && userProfile.examYear) || "2027",
    medium: (userProfile && userProfile.medium) || "Sinhala",
    schoolMode: (userProfile && userProfile.schoolMode) || "full",
    studyHours: (userProfile && userProfile.studyHours) || "4-5",
    stage: (userProfile && userProfile.stage) || "starting",
    goal: (userProfile && userProfile.goal) || "ugc",
  };

  renderStreamPresets();
  renderSubjectPicker();
  syncSubjectPickerUI();
  syncChoiceGrids();
  updateOnboardingStepUI();
  document.getElementById("onboardingModal").style.display = "flex";
}

function syncChoiceGrids() {
  document.querySelectorAll(".choice-grid").forEach((grid) => {
    const q = grid.dataset.q;
    grid.querySelectorAll(".choice-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.val === obAnswers[q]);
    });
  });
}

document.querySelectorAll(".choice-grid").forEach((grid) => {
  const q = grid.dataset.q;
  grid.querySelectorAll(".choice-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      obAnswers[q] = pill.dataset.val;
      syncChoiceGrids();
    });
  });
});

function updateOnboardingStepUI() {
  const labels = [
    "STEP 01 / 03 • PROFILE",
    "STEP 02 / 03 • SELECT 3 SUBJECTS",
    "STEP 03 / 03 • STUDY ROUTINE",
  ];
  document.getElementById("onboardStepLabel").textContent = labels[obStep - 1];
  document.getElementById("obErrorMsg").textContent = "";

  document.querySelectorAll(".onboard-step").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.step) === obStep);
  });
  document.querySelectorAll("#onboardDots .step-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i + 1 <= obStep);
  });

  document.getElementById("obBackBtn").style.visibility = obStep === 1 ? "hidden" : "visible";
  document.getElementById("obNextLabel").textContent = obStep === 3 ? "Build My Study Hub" : "Next Step";
}

document.getElementById("obBackBtn").addEventListener("click", () => {
  if (obStep > 1) {
    obStep--;
    updateOnboardingStepUI();
  }
});

document.getElementById("obNextBtn").addEventListener("click", () => {
  const errEl = document.getElementById("obErrorMsg");
  if (obStep === 1) {
    obStep = 2;
    updateOnboardingStepUI();
    return;
  }

  if (obStep === 2) {
    if (obSelectedSubjects.length !== 3) {
      errEl.textContent = "Please select exactly 3 A/L subjects.";
      return;
    }
    obStep = 3;
    updateOnboardingStepUI();
    return;
  }

  // Finalize Onboarding
  const matchedPreset = STREAM_PRESETS.find((p) =>
    p.subjects.every((id) => obSelectedSubjects.includes(id))
  );
  const newProfile = {
    onboarded: true,
    name: (currentUser && currentUser.name) || "Student",
    subjects: [...obSelectedSubjects],
    stream: matchedPreset ? matchedPreset.stream : "Custom 3-Subject Combination",
    ...obAnswers,
  };

  userProfile = newProfile;
  saveJson(uKey("profile"), userProfile);
  ensureSyllabusForProfile();

  if (userProfile.schoolMode === "private") {
    noSchoolDays = { 1: true, 2: true, 3: true, 4: true, 5: true };
  } else if (userProfile.schoolMode === "3days") {
    noSchoolDays = { 1: false, 2: false, 3: true, 4: false, 5: true };
  } else {
    noSchoolDays = { 1: false, 2: false, 3: false, 4: false, 5: false };
  }
  saveNoSchool();

  document.getElementById("onboardingModal").style.display = "none";
  applyProfileAndRender();
});

// ----------------------------------------------------------------------------
// Session Boot & Syllabus Initialization
// ----------------------------------------------------------------------------
function buildDefaultSyllabusForSubjects(subjectIds) {
  const obj = {};
  subjectIds.forEach((id) => {
    const cat = SUBJECT_CATALOG[id];
    if (cat) obj[id] = structuredClone(cat.syllabus);
  });
  return obj;
}

function ensureSyllabusForProfile() {
  const existing = loadJson(uKey("syllabus"), null);
  const next = {};
  userProfile.subjects.forEach((id) => {
    if (existing && existing[id]) {
      next[id] = existing[id];
    } else if (SUBJECT_CATALOG[id]) {
      next[id] = structuredClone(SUBJECT_CATALOG[id].syllabus);
    }
  });
  syllabusState = next;
  saveSyllabus();
}

function bootUserSession() {
  userProfile = loadJson(uKey("profile"), null);
  if (!userProfile || !userProfile.onboarded || !Array.isArray(userProfile.subjects) || userProfile.subjects.length !== 3) {
    openOnboarding(false);
    return;
  }

  ensureSyllabusForProfile();
  noSchoolDays = loadNoSchool();
  todayNoSchoolActive = loadTodayNoSchool();
  applyProfileAndRender();
}

function applyProfileAndRender() {
  activeSubject = userProfile.subjects[0];
  TIMETABLE_DATA = buildDynamicTimetable(userProfile);
  DEGREES_DATA = getMatchedUniversityPaths(userProfile.subjects);

  // Navbar user pill
  const menuWrap = document.getElementById("userMenuWrap");
  menuWrap.style.display = "block";
  const avatarEl = document.getElementById("userAvatar");
  if (currentUser.picture) {
    avatarEl.innerHTML = `<img src="${currentUser.picture}" alt="${currentUser.name}" />`;
  } else {
    avatarEl.textContent = (userProfile.name || "S").charAt(0).toUpperCase();
  }
  const firstName = (userProfile.name || "Student").split(" ")[0];
  document.getElementById("userNameLabel").textContent = firstName;
  document.getElementById("dropUserName").textContent = userProfile.name;
  document.getElementById("dropUserEmail").textContent = currentUser.email || "Local Profile";
  document.getElementById("dropUserStream").textContent = userProfile.stream;

  // Brand tags
  const shortTags = userProfile.subjects
    .map((id) => (SUBJECT_CATALOG[id] ? SUBJECT_CATALOG[id].short : id.toUpperCase()))
    .join(" • ");
  document.getElementById("brandYearTitle").textContent = `${userProfile.examYear} A/L`;
  document.getElementById("brandSubjectTag").textContent = shortTags;
  document.getElementById("degreesSubtitle").textContent = shortTags;

  renderSubjectProgressCards();
  renderSyllabusSubjectFilters();
  renderCountdown();
  renderTopNoSchoolBar();
  renderToday();
  renderBlueCardStatus();
  updateStats();
  renderTimetable();
  syncHolidayBtn();
  renderSyllabus();
  renderDegrees();
}

// ----------------------------------------------------------------------------
// Storage Loaders/Savers
// ----------------------------------------------------------------------------
function saveSyllabus() {
  saveJson(uKey("syllabus"), syllabusState);
}

function loadNoSchool() {
  return loadJson(uKey("noschool"), { 1: false, 2: false, 4: false });
}

function saveNoSchool() {
  saveJson(uKey("noschool"), noSchoolDays);
}

function loadTodayNoSchool() {
  const saved = loadJson(uKey("today_noschool"), null);
  if (saved && saved.date === getTodayDateStr()) return Boolean(saved.active);
  localStorage.removeItem(uKey("today_noschool"));
  return false;
}

function saveTodayNoSchool(active) {
  saveJson(uKey("today_noschool"), { date: getTodayDateStr(), active: Boolean(active) });
}

// ----------------------------------------------------------------------------
// Dynamic Study Queue Resolver
// ----------------------------------------------------------------------------
function getAllItemsMap() {
  const map = {};
  if (!userProfile) return map;
  userProfile.subjects.forEach((s) => {
    if (!syllabusState[s]) return;
    syllabusState[s].forEach((g) => {
      g.items.forEach((item) => {
        map[item.id] = item;
      });
    });
  });
  return map;
}

function getNextTopicForSubject(subjId, offset = 0) {
  const groups = syllabusState[subjId];
  if (!groups) return "Past Papers & Revision";
  const all = groups.flatMap((g) => g.items);
  const pending = all.filter((i) => !i.done);
  if (pending.length === 0) return "Past Papers (2015–2026) & Timed Revision";
  return pending[Math.min(offset, pending.length - 1)].name;
}

function resolveStudyTask(slot) {
  if (slot.kind === "static") return slot.text;
  if (SUBJECT_CATALOG[slot.kind]) {
    return `${slot.prefix}: ${getNextTopicForSubject(slot.kind, slot.offset || 0)}`;
  }
  return slot.text || "";
}

// ----------------------------------------------------------------------------
// Overview: 3 Dynamic Subject Progress Cards
// ----------------------------------------------------------------------------
function renderSubjectProgressCards() {
  const grid = document.getElementById("subjectProgressGrid");
  const delays = [110, 160, 210];
  grid.innerHTML = userProfile.subjects
    .map((subjId, idx) => {
      const cat = SUBJECT_CATALOG[subjId];
      if (!cat) return "";
      return `
        <div class="bento-card bronx-card ${cat.theme} stat-bento animate-in" style="--delay: ${delays[idx]}ms" data-jump="${cat.id}">
          <div class="card-top-row">
            <span class="font-mono-code card-num">0${idx + 1} / ${cat.meta}</span>
            <span class="circle-plus">
              <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </span>
          </div>
          <h3 class="card-heading font-display">${cat.name.toUpperCase()}</h3>
          <div class="nested-inner">
            <div class="progress-head">
              <span class="font-mono-code pct-val" id="pct-${cat.id}">0%</span>
              <span class="font-mono-code count-val" id="count-${cat.id}">0 / 0</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" id="bar-${cat.id}"></div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      activeSubject = card.dataset.jump;
      syncSyllabusSubjectPills();
      renderSyllabus();
      switchTab("syllabus");
    });
  });
}

function renderSyllabusSubjectFilters() {
  const wrap = document.getElementById("syllabusSubjectFilters");
  wrap.innerHTML = userProfile.subjects
    .map((id) => {
      const cat = SUBJECT_CATALOG[id];
      if (!cat) return "";
      return `<button class="filter-pill ${id === activeSubject ? "active" : ""}" data-subj="${id}">${cat.name}</button>`;
    })
    .join("");

  wrap.querySelectorAll("[data-subj]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubject = btn.dataset.subj;
      syncSyllabusSubjectPills();
      renderSyllabus();
    });
  });
}

function syncSyllabusSubjectPills() {
  document.querySelectorAll("[data-subj]").forEach((b) => {
    b.classList.toggle("active", b.dataset.subj === activeSubject);
  });
}

// ----------------------------------------------------------------------------
// Time & Schedule Helpers
// ----------------------------------------------------------------------------
function formatDurationMinutes(diffMin) {
  if (diffMin <= 0) return "now";
  const h = Math.floor(diffMin / 60);
  const m = diffMin % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

function isDayNoSchool(dayIndex) {
  const todayIndex = new Date().getDay();
  if (dayIndex === todayIndex && todayNoSchoolActive) return true;
  return Boolean(noSchoolDays[dayIndex]);
}

function toggleTodayNoSchool() {
  const todayIndex = new Date().getDay();
  const next = !isDayNoSchool(todayIndex);
  todayNoSchoolActive = next;
  noSchoolDays[todayIndex] = next;
  saveTodayNoSchool(next);
  saveNoSchool();
  renderTopNoSchoolBar();
  renderToday();
  renderBlueCardStatus();
  renderTimetable();
  syncHolidayBtn();
}

function toggleNoSchool(dayIndex) {
  noSchoolDays[dayIndex] = !noSchoolDays[dayIndex];
  if (dayIndex === new Date().getDay()) {
    todayNoSchoolActive = noSchoolDays[dayIndex];
    saveTodayNoSchool(todayNoSchoolActive);
  }
  saveNoSchool();
  renderTopNoSchoolBar();
  renderToday();
  renderBlueCardStatus();
  renderTimetable();
  syncHolidayBtn();
}

function syncHolidayBtn() {
  const allOff = Boolean(noSchoolDays[1] && noSchoolDays[2] && noSchoolDays[4]);
  const btn = document.getElementById("holidayModeBtn");
  const chk = document.getElementById("holidayModeCheck");
  btn.classList.toggle("active", allOff);
  chk.innerHTML = allOff ? MINI_CHECK_SVG : "";
}

function switchTab(tabName) {
  document.querySelectorAll(".nav-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
}

document.querySelectorAll(".nav-pill").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("quickSyllabusBtn").addEventListener("click", (e) => {
  e.preventDefault();
  switchTab("syllabus");
});

function renderCountdown() {
  const yr = (userProfile && userProfile.examYear) || "2027";
  const examDate = new Date(`${yr}-08-03T00:00:00+05:30`);
  const now = new Date();
  const diffDays = Math.max(0, Math.ceil((examDate - now) / (1000 * 60 * 60 * 24)));
  document.getElementById("countdownDays").textContent = `${diffDays} DAYS`;
}

function renderTopNoSchoolBar() {
  const bar = document.getElementById("topNoSchoolBar");
  const dayNum = new Date().getDay();
  const todayObj = TIMETABLE_DATA.find((d) => d.dayIndex === dayNum) || TIMETABLE_DATA[0];
  if (!todayObj) return;
  const hasSchool = todayObj.school !== "—";
  const isNoSchool = hasSchool && isDayNoSchool(todayObj.dayIndex);

  if (!hasSchool) {
    bar.innerHTML = `
      <div class="top-status-text">
        <span class="font-mono-code">${todayObj.day}</span>
        <span>&bull;</span>
        <span>No School Scheduled Today</span>
      </div>
    `;
    return;
  }

  bar.innerHTML = `
    <div class="top-status-text">
      <span class="font-mono-code">${todayObj.day}</span>
      <span>&bull;</span>
      <span>${isNoSchool ? "No School Today — Free Morning Plan active (auto-resets at midnight)" : "School Day — Tick if you are not going to school today"}</span>
    </div>
    <button type="button" class="no-school-toggle ${isNoSchool ? "active" : ""}" id="topNoSchoolBtn">
      <span class="mini-check">${isNoSchool ? MINI_CHECK_SVG : ""}</span>
      <span>No School Today</span>
    </button>
  `;

  document.getElementById("topNoSchoolBtn").addEventListener("click", toggleTodayNoSchool);
}

function formatMinutes12h(totalMin) {
  const h24 = Math.floor(totalMin / 60) % 24;
  const m = totalMin % 60;
  const mer = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${mer}`;
}

function parseTimeRangeToMinutes(rangeStr) {
  const parts = rangeStr.split("–").map((s) => s.trim());
  if (parts.length !== 2) return null;

  const toMin = (str, fallbackMeridiem) => {
    const m = str.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!m) return null;
    let h = Number(m[1]);
    const min = Number(m[2]);
    const mer = (m[3] || fallbackMeridiem || "AM").toUpperCase();
    if (mer === "PM" && h !== 12) h += 12;
    if (mer === "AM" && h === 12) h = 0;
    return h * 60 + min;
  };

  const endMerMatch = parts[1].match(/(AM|PM)/i);
  const endMer = endMerMatch ? endMerMatch[1].toUpperCase() : "AM";
  let start = toMin(parts[0], endMer);
  const end = toMin(parts[1], endMer);
  if (start !== null && end !== null && start > end && !parts[0].match(/(AM|PM)/i)) {
    start -= 12 * 60;
  }
  return start !== null && end !== null ? { start, end } : null;
}

function getTodayTimedBlocks(todayObj, isNoSchool) {
  const hasSchool = todayObj.school !== "—";
  const activeStudy = isNoSchool && todayObj.noSchoolStudy ? todayObj.noSchoolStudy : todayObj.study;
  const blocks = [];

  if (hasSchool && !isNoSchool) {
    const r = parseTimeRangeToMinutes(todayObj.school);
    if (r) blocks.push({ ...r, kind: "SCHOOL", label: "School", time: todayObj.school });
  }

  todayObj.classes.forEach((cls) => {
    if (cls.startsWith("No Classes") || cls.startsWith("Weekend")) return;
    let r = parseTimeRangeToMinutes(cls);
    if (!r && cls.includes("Afternoon")) r = { start: 14 * 60, end: 17 * 60 + 30 };
    if (!r && cls.includes("Morning")) r = { start: 8 * 60, end: 12 * 60 };
    if (r) blocks.push({ ...r, kind: "CLASS", label: cls, time: `${formatMinutes12h(r.start)} – ${formatMinutes12h(r.end)}` });
  });

  activeStudy.forEach((st) => {
    const r = parseTimeRangeToMinutes(st.time);
    if (r) blocks.push({ ...r, kind: "STUDY", label: resolveStudyTask(st), time: st.time });
  });

  blocks.sort((a, b) => a.start - b.start);
  return blocks;
}

function calcTotalStudyHours(studyList) {
  let mins = 0;
  studyList.forEach((st) => {
    const r = parseTimeRangeToMinutes(st.time);
    if (r) mins += Math.max(0, r.end - r.start);
  });
  return +(mins / 60).toFixed(2);
}

function renderBlueCardStatus() {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const dayNum = now.getDay();
  const todayObj = TIMETABLE_DATA.find((d) => d.dayIndex === dayNum) || TIMETABLE_DATA[0];
  if (!todayObj) return;
  const hasSchool = todayObj.school !== "—";
  const isNoSchool = hasSchool && isDayNoSchool(todayObj.dayIndex);
  const activeStudy = isNoSchool && todayObj.noSchoolStudy ? todayObj.noSchoolStudy : todayObj.study;
  const studyHrs = calcTotalStudyHours(activeStudy);

  const timedBlocks = getTodayTimedBlocks(todayObj, isNoSchool);
  const currentBlock = timedBlocks.find((b) => nowMin >= b.start && nowMin <= b.end);
  const nextBlock = timedBlocks.find((b) => b.start > nowMin);

  const taskEl = document.getElementById("blueCardCurrentTask");
  const s1Val = document.getElementById("blueStat1Val");
  const s1Lbl = document.getElementById("blueStat1Label");
  const s2Val = document.getElementById("blueStat2Val");
  const s2Lbl = document.getElementById("blueStat2Label");

  const modeTag = isNoSchool ? `NO SCHOOL • ${studyHrs} HRS STUDY` : `${studyHrs} HRS STUDY TODAY`;
  const yr = (userProfile && userProfile.examYear) || "2027";
  const examDate = new Date(`${yr}-08-03T00:00:00+05:30`);
  const weeksLeft = Math.max(0, Math.floor((examDate - now) / (1000 * 60 * 60 * 24 * 7)));
  taskEl.textContent = `G.C.E. A/L Exam • Aug ${yr} (~${weeksLeft} weeks left)`;

  if (currentBlock) {
    const endsIn = formatDurationMinutes(currentBlock.end - nowMin);
    s1Val.textContent = currentBlock.kind === "STUDY" ? "STUDYING NOW" : `IN ${currentBlock.kind}`;
    s1Lbl.textContent = `Ends in ${endsIn} • ${formatMinutes12h(currentBlock.end)}`;
  } else if (nextBlock) {
    const startsIn = formatDurationMinutes(nextBlock.start - nowMin);
    s1Val.textContent = formatMinutes12h(nextBlock.start);
    s1Lbl.textContent = `Starts in ${startsIn} • ${modeTag}`;
  } else {
    s1Val.textContent = "DONE TODAY";
    s1Lbl.textContent = modeTag;
  }

  const tomorrowIndex = (dayNum + 1) % 7;
  const tomorrowObj = TIMETABLE_DATA.find((d) => d.dayIndex === tomorrowIndex);
  const tomorrowHasSchool = tomorrowObj && tomorrowObj.school !== "—" && !noSchoolDays[tomorrowIndex];

  if (tomorrowHasSchool) {
    s2Val.textContent = "10:30 PM";
    s2Lbl.textContent = "School-Night Sleep (Wake 5 AM)";
  } else {
    s2Val.textContent = "11:00 PM";
    s2Lbl.textContent = "Free-Morning Sleep";
  }

  const backDetails = document.getElementById("blueBackDetails");
  if (backDetails && userProfile) {
    backDetails.innerHTML = userProfile.subjects
      .map((id) => {
        const cat = SUBJECT_CATALOG[id];
        return `<div class="flip-back-row"><span class="font-mono-code">NEXT ${cat.short}</span><strong>${getNextTopicForSubject(id, 0)}</strong></div>`;
      })
      .join("");
  }
}

function renderToday() {
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const dayNum = now.getDay();
  const todayObj = TIMETABLE_DATA.find((d) => d.dayIndex === dayNum) || TIMETABLE_DATA[0];
  if (!todayObj) return;
  const hasSchool = todayObj.school !== "—";
  const isNoSchool = hasSchool && isDayNoSchool(todayObj.dayIndex);
  const activeWake = isNoSchool && todayObj.noSchoolWake ? todayObj.noSchoolWake : todayObj.wakeLeave;
  const activeStudy = isNoSchool && todayObj.noSchoolStudy ? todayObj.noSchoolStudy : todayObj.study;
  const studyHrs = calcTotalStudyHours(activeStudy);

  document.getElementById("todayLabel").textContent = "02 / TODAY";
  document.getElementById("todayName").textContent = todayObj.day;
  document.getElementById("todayWakeLeave").textContent = `${activeWake} • ${studyHrs}H STUDY • HOME ${todayObj.homeBy}`;

  const getRowClass = (timeRangeStr, baseClass) => {
    const r = parseTimeRangeToMinutes(timeRangeStr);
    if (!r) return baseClass;
    if (nowMin > r.end) return `${baseClass} is-past`;
    if (nowMin >= r.start && nowMin <= r.end) return `${baseClass} is-now`;
    return baseClass;
  };

  const rows = [];
  if (hasSchool && !isNoSchool) {
    rows.push(`<div class="${getRowClass(todayObj.school, "nested-row")}"><span class="font-mono-code">SCHOOL</span><strong>${todayObj.school}</strong></div>`);
  }
  todayObj.classes.forEach((cls) => {
    let rangeStr = cls;
    if (cls.includes("Afternoon")) rangeStr = "2:00 PM – 5:30 PM";
    if (cls.includes("Morning")) rangeStr = "8:00 AM – 12:00 PM";
    rows.push(`<div class="${getRowClass(rangeStr, "nested-row")}"><span class="font-mono-code">CLASS</span><strong>${cls}</strong></div>`);
  });
  activeStudy.forEach((st) => {
    rows.push(`<div class="${getRowClass(st.time, "nested-row is-study")}"><span class="font-mono-code">${st.time}</span><strong>${resolveStudyTask(st)}</strong></div>`);
  });
  document.getElementById("todayDetails").innerHTML = rows.join("");
}

function updateStats() {
  if (!userProfile) return;
  let totalDone = 0;
  let totalAll = 0;

  userProfile.subjects.forEach((subj) => {
    const groups = syllabusState[subj] || [];
    const allItems = groups.flatMap((g) => g.items);
    const done = allItems.filter((i) => i.done).length;
    const total = allItems.length;
    totalDone += done;
    totalAll += total;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const pctEl = document.getElementById(`pct-${subj}`);
    const barEl = document.getElementById(`bar-${subj}`);
    const cntEl = document.getElementById(`count-${subj}`);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (cntEl) cntEl.textContent = `${done} / ${total}`;
  });

  const overallEl = document.getElementById("overallSyncTag");
  const overallPct = totalAll ? Math.round((totalDone / totalAll) * 100) : 0;
  if (overallEl && totalAll) {
    overallEl.textContent = `OVERALL: ${overallPct}% (${totalDone}/${totalAll})`;
  }
  const backMastery = document.getElementById("blueBackMastery");
  const backCounts = document.getElementById("blueBackCounts");
  if (backMastery) backMastery.textContent = `${overallPct}% MASTERED`;
  if (backCounts) backCounts.textContent = `${totalDone} / ${totalAll} lessons`;
}

// ----------------------------------------------------------------------------
// Timetable, Syllabus, Roadmap, University Paths Renderers
// ----------------------------------------------------------------------------
function renderTimetable() {
  const todayNum = new Date().getDay();
  const grid = document.getElementById("timetableGrid");

  grid.innerHTML = TIMETABLE_DATA.map((d) => {
    const isToday = d.dayIndex === todayNum;
    const hasSchool = d.school !== "—";
    const isNoSchool = hasSchool && isDayNoSchool(d.dayIndex);
    const activeWake = isNoSchool && d.noSchoolWake ? d.noSchoolWake : d.wakeLeave;
    const activeStudy = isNoSchool && d.noSchoolStudy ? d.noSchoolStudy : d.study;

    const studyHtml =
      timetableView === "full"
        ? activeStudy
          .map(
            (s) => `
          <div class="tt-block study">
            <span class="tt-label font-mono-code">SELF-STUDY &bull; ${s.time}</span>
            <span>${resolveStudyTask(s)}</span>
          </div>`
          )
          .join("")
        : "";

    return `
      <div class="bento-card bronx-card day-card ${isToday ? "is-today" : ""}">
        <div class="card-top-row">
          <div>
            <span class="font-mono-code card-num">${activeWake}</span>
            <h3 class="card-heading font-display">${d.day}</h3>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
            ${hasSchool
        ? `<button type="button" class="no-school-toggle ${isNoSchool ? "active" : ""}" data-noschool="${d.dayIndex}">
                    <span class="mini-check">${isNoSchool ? MINI_CHECK_SVG : ""}</span>
                    <span>No School</span>
                  </button>`
        : ""
      }
            <span class="day-tag-pill font-mono-code ${isToday ? "today" : ""}">${isToday ? "TODAY" : d.homeBy === "AT HOME" ? "AT HOME" : `HOME ${d.homeBy}`}</span>
          </div>
        </div>
        <div class="nested-list">
          ${hasSchool && !isNoSchool ? `<div class="tt-block"><span class="tt-label font-mono-code">SCHOOL</span><span>${d.school}</span></div>` : ""}
          ${d.classes.map((c) => `<div class="tt-block class-block"><span class="tt-label font-mono-code">CLASS</span><span>${c}</span></div>`).join("")}
          ${studyHtml}
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-noschool]").forEach((btn) => {
    btn.addEventListener("click", () => toggleNoSchool(Number(btn.dataset.noschool)));
  });
}

document.getElementById("holidayModeBtn").addEventListener("click", () => {
  const allOff = Boolean(noSchoolDays[1] && noSchoolDays[2] && noSchoolDays[4]);
  const next = !allOff;
  noSchoolDays[1] = next;
  noSchoolDays[2] = next;
  noSchoolDays[4] = next;
  saveNoSchool();
  renderToday();
  renderTimetable();
  syncHolidayBtn();
});

document.querySelectorAll("[data-tt-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-tt-view]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    timetableView = btn.dataset.ttView;
    renderTimetable();
  });
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

function renderSyllabus() {
  const container = document.getElementById("syllabusContainer");
  const groups = syllabusState[activeSubject] || [];

  container.innerHTML = groups
    .map((g, gIdx) => {
      const filtered = g.items.filter((item) => {
        if (activeStatusFilter === "done") return item.done;
        if (activeStatusFilter === "todo") return !item.done;
        return true;
      });
      if (filtered.length === 0) return "";

      const doneCount = g.items.filter((i) => i.done).length;
      return `
        <div class="bento-card bronx-card">
          <div class="card-top-row">
            <h3 class="card-heading font-display">${g.group}</h3>
            <span class="day-tag-pill font-mono-code">${doneCount} / ${g.items.length} MASTERED</span>
          </div>
          <div class="lesson-grid">
            ${filtered
          .map(
            (item) => `
              <div class="lesson-item ${item.done ? "checked" : ""}" data-g="${gIdx}" data-id="${item.id}">
                <div class="check-icon">${CHECK_SVG}</div>
                <span class="lesson-text">${item.name}</span>
                <button type="button" class="class-done-tag ${item.classDone ? "active" : ""}" data-class-g="${gIdx}" data-class-id="${item.id}" title="Toggle Class Done">${item.classDone ? "CLASS DONE" : "+ CLASS"}</button>
              </div>`
          )
          .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-class-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const gIdx = Number(btn.dataset.classG);
      const id = btn.dataset.classId;
      const target = syllabusState[activeSubject][gIdx].items.find((i) => i.id === id);
      if (target) {
        target.classDone = !target.classDone;
        saveSyllabus();
        renderSyllabus();
      }
    });
  });

  container.querySelectorAll(".lesson-item").forEach((el) => {
    el.addEventListener("click", () => {
      const gIdx = Number(el.dataset.g);
      const id = el.dataset.id;
      const target = syllabusState[activeSubject][gIdx].items.find((i) => i.id === id);
      if (target) {
        target.done = !target.done;
        saveSyllabus();
        renderSyllabus();
        updateStats();
        renderToday();
        renderBlueCardStatus();
        renderTimetable();
      }
    });
  });
}

document.querySelectorAll("[data-status]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-status]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeStatusFilter = btn.dataset.status;
    renderSyllabus();
  });
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  if (!userProfile) return;
  syllabusState = buildDefaultSyllabusForSubjects(userProfile.subjects);
  saveSyllabus();
  renderSyllabus();
  updateStats();
  renderToday();
  renderBlueCardStatus();
  renderTimetable();
});

function renderDegrees() {
  const catTheme = {
    computing: "theme-blue",
    science: "theme-violet",
    commerce: "theme-emerald",
    design: "theme-amber",
    arts: "theme-red",
    alt: "theme-emerald",
  };
  const list =
    degreeFilter === "all" ? DEGREES_DATA : DEGREES_DATA.filter((d) => d.cat === degreeFilter);

  if (list.length === 0) {
    document.getElementById("degreesGrid").innerHTML = `
      <div class="bento-card bronx-card">
        <h3 class="card-heading font-display">No pathways in this filter</h3>
        <p class="body-copy" style="margin-top:8px;">Try selecting "All" to view all university pathways matched to your 3 A/L subjects.</p>
      </div>
    `;
    return;
  }

  document.getElementById("degreesGrid").innerHTML = list
    .map(
      (d) => `
      <div class="bento-card bronx-card ${catTheme[d.cat] || ""}">
        <div class="card-top-row">
          <div>
            <span class="font-mono-code card-num">${d.num}</span>
            <h3 class="card-heading font-display">${d.title}</h3>
          </div>
          <span class="circle-badge">
            <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </span>
        </div>
        <div class="nested-inner">
          <p class="body-copy"><strong>Universities:</strong> ${d.universities}</p>
          <p class="body-copy" style="margin-top: 8px">${d.note}</p>
        </div>
      </div>
    `
    )
    .join("");
}

document.querySelectorAll("[data-deg-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-deg-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    degreeFilter = btn.dataset.degFilter;
    renderDegrees();
  });
});

// ----------------------------------------------------------------------------
// App Entry Point
// ----------------------------------------------------------------------------
(function initApp() {
  const savedUser = loadJson(ACTIVE_USER_KEY, null);
  if (savedUser && savedUser.id && savedUser.provider === "google") {
    currentUser = savedUser;
    bootUserSession();
  } else {
    localStorage.removeItem(ACTIVE_USER_KEY);
    showAuthGate();
  }

  setInterval(() => {
    if (!userProfile) return;
    todayNoSchoolActive = loadTodayNoSchool();
    renderTopNoSchoolBar();
    renderToday();
    renderBlueCardStatus();
  }, 60000);
})();
