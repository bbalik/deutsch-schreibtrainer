const STORAGE_KEY = "deutsch-schreibtrainer-v1";

const themen = [
  "Alltag", "Arbeit", "Wohnen", "Freundschaft", "Familie", "Gesundheit", "Reisen", "Medien", "Bildung", "Umwelt",
  "Technologie", "Kultur", "Freizeit", "Sport", "Ernährung", "Konsum", "Zeitmanagement", "Finanzen", "Mobilität", "Gesellschaft"
];

const b1Kontexte = [
  "in deinem Alltag", "in deiner Stadt", "in deiner Familie", "mit Freundinnen und Freunden", "bei der Arbeit",
  "am Wochenende", "im Urlaub", "während eines Kurses", "im neuen Wohnort", "bei einer wichtigen Entscheidung",
  "nach einem stressigen Tag", "im Internet", "beim Einkaufen", "im Fitnessstudio", "in öffentlichen Verkehrsmitteln",
  "während eines Umzugs", "beim Arztbesuch", "an einem Regentag", "während eines Sprachkurses", "bei einer Einladung"
];

const b2Perspektiven = [
  "im Berufsleben", "im privaten Alltag", "in der Gesellschaft", "an Schulen und Universitäten", "in Großstädten",
  "auf dem Land", "für junge Erwachsene", "für Unternehmen", "für internationale Teams", "im digitalen Raum",
  "unter wirtschaftlichem Druck", "mit Blick auf die Zukunft", "im Zusammenhang mit Nachhaltigkeit", "im Kontext sozialer Medien",
  "aus persönlicher Sicht", "aus gesellschaftlicher Sicht", "unter Zeitdruck", "im europäischen Kontext", "im Gesundheitsbereich", "in Krisenzeiten"
];

const b1Aufgaben = [
  { key: "erfahrung", titel: "Von einer Erfahrung erzählen", vorlage: "Erzähle von einer typischen oder besonderen Situation zum Thema {thema} {kontext}. Beschreibe, was passiert ist, wie du dich gefühlt hast und was du daraus gelernt hast." },
  { key: "meinung", titel: "Eigene Meinung ausdrücken", vorlage: "Schreibe über deine Meinung zum Thema {thema} {kontext}. Erkläre, was dir wichtig ist, was du schwierig findest und warum du so denkst." },
  { key: "vergleich", titel: "Zwei Möglichkeiten vergleichen", vorlage: "Vergleiche zwei verschiedene Möglichkeiten rund um {thema} {kontext}. Erkläre Vor- und Nachteile und sage, welche Variante du bevorzugst." },
  { key: "problem-loesung", titel: "Problem und Lösung beschreiben", vorlage: "Beschreibe ein Problem rund um {thema} {kontext}. Erkläre, wie man es lösen könnte und welche Lösung für dich am besten wäre." },
  { key: "begruendung", titel: "Gründe nennen und erklären", vorlage: "Beschreibe, warum {thema} {kontext} wichtig ist. Nenne mehrere Gründe und unterstütze sie mit Beispielen aus deinem Leben." }
];

const b2Aufgaben = [
  { key: "argumentation", titel: "Argumentation", vorlage: "Diskutiere, welche Bedeutung {thema} {perspektive} hat. Stelle unterschiedliche Positionen dar, bewerte sie und formuliere deine eigene begründete Meinung." },
  { key: "vergleich", titel: "Differenzierter Vergleich", vorlage: "Vergleiche zwei Ansätze zum Thema {thema} {perspektive}. Analysiere Chancen und Risiken und erkläre, unter welchen Bedingungen welche Lösung sinnvoller wäre." },
  { key: "analyse", titel: "Analyse und Lösung", vorlage: "Analysiere ein zentrales Problem rund um {thema} {perspektive}. Zeige Ursachen, Folgen und realistische Lösungsansätze auf." },
  { key: "stellungnahme", titel: "Kritische Stellungnahme", vorlage: "Nimm kritisch Stellung zu einer Aussage über {thema} {perspektive}. Begründe deine Meinung mit Beispielen, Gegenargumenten und einer klaren Schlussfolgerung." },
  { key: "reflexion", titel: "Reflexion", vorlage: "Reflektiere, wie du {thema} {perspektive} erlebst oder beobachtest. Verbinde persönliche Erfahrungen mit einer allgemeinen Bewertung des Themas." }
];

const wortschatzNachThema = {
  Alltag: ["der Tagesablauf", "die Gewohnheit", "organisieren", "der Stress", "sich erholen", "regelmäßig", "die Priorität", "ausgeglichen", "praktisch", "verändern"],
  Arbeit: ["die Arbeitsatmosphäre", "produktiv", "der Arbeitsweg", "die Flexibilität", "die Verantwortung", "die Zusammenarbeit", "die Belastung", "effizient", "beruflich", "selbstständig"],
  Wohnen: ["die Miete", "gemütlich", "renovieren", "die Nachbarschaft", "hell", "praktisch", "der Wohnraum", "umziehen", "die Einrichtung", "sich wohlfühlen"],
  Freundschaft: ["vertrauen", "zuverlässig", "verständnisvoll", "ehrlich", "die Unterstützung", "der Kontakt", "wertschätzen", "Missverständnisse", "sich melden", "gemeinsam"],
  Familie: ["der Zusammenhalt", "die Erziehung", "die Erwartung", "unterstützen", "verantwortungsvoll", "die Generation", "diskutieren", "Rücksicht nehmen", "der Konflikt", "gemeinsam"],
  Gesundheit: ["die Ernährung", "regelmäßig", "der Schlaf", "sich bewegen", "das Wohlbefinden", "vermeiden", "gesundheitsbewusst", "die Balance", "die Beschwerde", "behandeln"],
  Reisen: ["die Unterkunft", "die Erfahrung", "entdecken", "beeindruckend", "die Sehenswürdigkeit", "unterwegs sein", "spontan", "die Erinnerung", "das Gepäck", "entspannen"],
  Medien: ["die Plattform", "informativ", "ablenkend", "posten", "vergleichen", "die Bildschirmzeit", "die Kommunikation", "bewusst nutzen", "der Einfluss", "die Öffentlichkeit"],
  Bildung: ["die Lernumgebung", "digitalisieren", "interaktiv", "der Lernerfolg", "die Methode", "überfordern", "zugänglich", "der Austausch", "die Fähigkeit", "sinnvoll"],
  Umwelt: ["nachhaltig", "die Verantwortung", "der Konsum", "ressourcenschonend", "die Maßnahme", "wirksam", "verzichten auf", "der Beitrag", "das Umweltbewusstsein", "langfristig"],
  Technologie: ["künstliche Intelligenz", "automatisieren", "zuverlässig", "der Nutzen", "kritisch hinterfragen", "das Risiko", "datenschutzfreundlich", "die Entwicklung", "abhängig werden", "erleichtern"],
  Kultur: ["die Perspektive", "interkulturell", "respektvoll", "das Missverständnis", "berücksichtigen", "die Arbeitskultur", "offen kommunizieren", "sich anpassen", "die Erwartung", "vielfältig"],
  Freizeit: ["die Erholung", "abschalten", "das Hobby", "die Motivation", "aktiv", "die Routine", "ausprobieren", "die Abwechslung", "genießen", "planen"],
  Sport: ["die Ausdauer", "regelmäßig", "sich steigern", "das Training", "die Bewegung", "motiviert", "das Ziel", "gesund bleiben", "die Disziplin", "Fortschritte machen"],
  Ernährung: ["ausgewogen", "das Lebensmittel", "verarbeiten", "nahrhaft", "verzichten auf", "selbst kochen", "das Essverhalten", "die Gewohnheit", "bewusst", "die Portion"],
  Konsum: ["materiell", "die Zufriedenheit", "beeinflussen", "das Bedürfnis", "die Werbung", "der Vergleich", "langfristig", "der Lebensstil", "verzichten auf", "kaufen"],
  Zeitmanagement: ["einteilen", "priorisieren", "aufschieben", "die Konzentration", "effizient", "der Zeitdruck", "planen", "die Routine", "die Pause", "organisiert"],
  Finanzen: ["sparen", "die Ausgabe", "die Planung", "langfristig", "das Budget", "sinnvoll", "investieren", "verantwortungsvoll", "der Überblick", "die Sicherheit"],
  Mobilität: ["öffentlich", "umsteigen", "umweltfreundlich", "zuverlässig", "die Verbindung", "der Verkehr", "flexibel", "die Strecke", "bequem", "die Alternative"],
  Gesellschaft: ["die Entwicklung", "die Herausforderung", "langfristig", "die Lebensqualität", "profitieren von", "die Ungleichheit", "die Teilhabe", "die Verantwortung", "diskutieren", "verändern"],
};

function makePool(level) {
  const data = [];
  if (level === "B1") {
    let id = 1;
    for (const thema of themen) {
      for (const aufgabe of b1Aufgaben) {
        for (const kontext of b1Kontexte) {
          data.push({
            id,
            level,
            category: thema,
            focus: aufgabe.key,
            title: `${thema}: ${aufgabe.titel}`,
            prompt: aufgabe.vorlage.replace("{thema}", thema).replace("{kontext}", kontext),
            vocabulary: wortschatzNachThema[thema]
          });
          id += 1;
        }
      }
    }
  } else {
    let id = 1;
    for (const thema of themen) {
      for (const aufgabe of b2Aufgaben) {
        for (const perspektive of b2Perspektiven) {
          data.push({
            id,
            level,
            category: thema,
            focus: aufgabe.key,
            title: `${thema}: ${aufgabe.titel}`,
            prompt: aufgabe.vorlage.replace("{thema}", thema).replace("{perspektive}", perspektive),
            vocabulary: wortschatzNachThema[thema]
          });
          id += 1;
        }
      }
    }
  }
  return data;
}

const pools = { B1: makePool("B1"), B2: makePool("B2") };
const allTopics = [...pools.B1, ...pools.B2];

const focusLabels = {
  alle: "Alle",
  erfahrung: "Erfahrung",
  meinung: "Meinung",
  vergleich: "Vergleich",
  "problem-loesung": "Problem & Lösung",
  begruendung: "Begründung",
  argumentation: "Argumentation",
  analyse: "Analyse",
  stellungnahme: "Stellungnahme",
  reflexion: "Reflexion"
};

const state = loadState();
const dom = {
  todayPill: document.getElementById("today-pill"),
  poolPill: document.getElementById("pool-pill"),
  levelButtons: document.getElementById("level-buttons"),
  themeSelect: document.getElementById("theme-select"),
  focusSelect: document.getElementById("focus-select"),
  wordGoal: document.getElementById("word-goal"),
  wordGoalLabel: document.getElementById("word-goal-label"),
  proofMode: document.getElementById("proof-mode"),
  dailyTopicBtn: document.getElementById("daily-topic-btn"),
  newTopicBtn: document.getElementById("new-topic-btn"),
  markDoneBtn: document.getElementById("mark-done-btn"),
  streakValue: document.getElementById("streak-value"),
  goalStat: document.getElementById("goal-stat"),
  progressBar: document.getElementById("progress-bar"),
  progressLabel: document.getElementById("progress-label"),
  calendar: document.getElementById("calendar"),
  topicMeta: document.getElementById("topic-meta"),
  topicTitle: document.getElementById("topic-title"),
  topicPrompt: document.getElementById("topic-prompt"),
  topicIdPill: document.getElementById("topic-id-pill"),
  vocabList: document.getElementById("vocab-list"),
  textInput: document.getElementById("text-input"),
  wordCounterPill: document.getElementById("word-counter-pill"),
  wordsCount: document.getElementById("words-count"),
  sentencesCount: document.getElementById("sentences-count"),
  vocabCount: document.getElementById("vocab-count"),
  proofreadBtn: document.getElementById("proofread-btn"),
  applyBtn: document.getElementById("apply-btn"),
  clearBtn: document.getElementById("clear-btn"),
  feedbackCard: document.getElementById("feedback-card"),
  proofSourcePill: document.getElementById("proof-source-pill"),
  errorBox: document.getElementById("error-box"),
  issuesList: document.getElementById("issues-list"),
  highlightedText: document.getElementById("highlighted-text"),
  correctedText: document.getElementById("corrected-text")
};

init();

function loadState() {
  const fallback = {
    level: "Alle",
    theme: "Alle",
    focus: "alle",
    wordGoal: 300,
    proofMode: "openai",
    streak: 0,
    lastDoneDate: null,
    doneDates: [],
    currentTopicId: null,
    textByTopic: {},
    proofResult: null
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function init() {
  renderStaticControls();
  attachEvents();
  ensureTopic();
  render();
}

function attachEvents() {
  dom.levelButtons.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.level = button.dataset.level;
      state.currentTopicId = null;
      saveState();
      renderStaticControls();
      ensureTopic();
      render();
    });
  });

  dom.themeSelect.addEventListener("change", () => {
    state.theme = dom.themeSelect.value;
    state.currentTopicId = null;
    saveState();
    ensureTopic();
    render();
  });

  dom.focusSelect.addEventListener("change", () => {
    state.focus = dom.focusSelect.value;
    state.currentTopicId = null;
    saveState();
    ensureTopic();
    render();
  });

  dom.wordGoal.addEventListener("input", () => {
    state.wordGoal = Number(dom.wordGoal.value);
    saveState();
    renderStats();
  });

  dom.proofMode.addEventListener("change", () => {
    state.proofMode = dom.proofMode.value;
    saveState();
  });

  dom.newTopicBtn.addEventListener("click", () => {
    const topic = pickRandomTopic(getFilteredTopics());
    setCurrentTopic(topic);
    state.proofResult = null;
    saveState();
    render();
  });

  dom.dailyTopicBtn.addEventListener("click", () => {
    setCurrentTopic(getDailyTopic());
    state.proofResult = null;
    saveState();
    render();
  });

  dom.markDoneBtn.addEventListener("click", () => {
    markTodayDone();
    saveState();
    renderProgress();
  });

  dom.textInput.addEventListener("input", () => {
    state.textByTopic[state.currentTopicId] = dom.textInput.value;
    saveState();
    renderStats();
  });

  dom.clearBtn.addEventListener("click", () => {
    dom.textInput.value = "";
    state.textByTopic[state.currentTopicId] = "";
    state.proofResult = null;
    saveState();
    renderStats();
    renderProof();
  });

  dom.applyBtn.addEventListener("click", () => {
    if (!state.proofResult?.correctedText) return;
    dom.textInput.value = state.proofResult.correctedText;
    state.textByTopic[state.currentTopicId] = state.proofResult.correctedText;
    state.proofResult = null;
    saveState();
    renderStats();
    renderProof();
  });

  dom.proofreadBtn.addEventListener("click", runProofread);
}

function renderStaticControls() {
  dom.wordGoal.value = String(state.wordGoal);
  dom.wordGoalLabel.textContent = `${state.wordGoal} Wörter`;
  dom.goalStat.textContent = `${state.wordGoal} Wörter`;
  dom.proofMode.value = state.proofMode;

  dom.levelButtons.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.level === state.level);
  });

  const themeOptions = ["Alle", ...themen];
  dom.themeSelect.innerHTML = themeOptions
    .map((theme) => `<option value="${theme}" ${theme === state.theme ? "selected" : ""}>${theme}</option>`)
    .join("");

  const availableFocuses = new Set(["alle"]);
  getPoolByLevel().forEach((topic) => availableFocuses.add(topic.focus));
  dom.focusSelect.innerHTML = [...availableFocuses]
    .map((key) => `<option value="${key}" ${key === state.focus ? "selected" : ""}>${focusLabels[key] || key}</option>`)
    .join("");
}

function getPoolByLevel() {
  return state.level === "Alle" ? allTopics : pools[state.level];
}

function getFilteredTopics() {
  return getPoolByLevel().filter((topic) => {
    const themeMatch = state.theme === "Alle" || topic.category === state.theme;
    const focusMatch = state.focus === "alle" || topic.focus === state.focus;
    return themeMatch && focusMatch;
  });
}

function pickRandomTopic(source) {
  const pool = source.length ? source : allTopics;
  return pool[Math.floor(Math.random() * pool.length)];
}

function getTopicById(id) {
  return allTopics.find((topic) => `${topic.level}-${topic.id}` === id) || null;
}

function setCurrentTopic(topic) {
  state.currentTopicId = `${topic.level}-${topic.id}`;
}

function ensureTopic() {
  const current = getTopicById(state.currentTopicId);
  const validIds = new Set(getFilteredTopics().map((topic) => `${topic.level}-${topic.id}`));
  if (!current || !validIds.has(state.currentTopicId)) {
    setCurrentTopic(getDailyTopic());
    saveState();
  }
}

function seededShuffle(array, seed) {
  const copy = [...array];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDailyTopic() {
  const pool = getFilteredTopics();
  const source = pool.length ? pool : allTopics;
  const todayKey = Number(new Date().toISOString().slice(0, 10).replaceAll("-", ""));
  return seededShuffle(source, todayKey)[0];
}

function render() {
  const topic = getTopicById(state.currentTopicId);
  const now = new Date();
  dom.todayPill.textContent = new Intl.DateTimeFormat("de-DE", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric"
  }).format(now);
  dom.poolPill.textContent = `Themenpool: ${getFilteredTopics().length}`;

  dom.topicMeta.textContent = `${topic.level} • ${topic.category} • ${focusLabels[topic.focus] || topic.focus}`;
  dom.topicTitle.textContent = topic.title;
  dom.topicPrompt.textContent = topic.prompt;
  dom.topicIdPill.textContent = `${topic.level} ${topic.id}`;
  dom.vocabList.innerHTML = topic.vocabulary.map((word) => `<span class="vocab-item">${word}</span>`).join("");

  dom.textInput.value = state.textByTopic[state.currentTopicId] || "";

  renderStats();
  renderProgress();
  renderProof();
}

function countWords(text) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  return cleaned ? cleaned.split(" ").filter(Boolean).length : 0;
}

function countSentences(text) {
  return text.replace(/[!?]+/g, ".").split(".").map((part) => part.trim()).filter(Boolean).length;
}

function renderStats() {
  const topic = getTopicById(state.currentTopicId);
  const text = dom.textInput.value;
  const words = countWords(text);
  const sentences = countSentences(text);
  const vocabUsed = topic.vocabulary.filter((word) => text.toLowerCase().includes(word.toLowerCase())).length;
  const progress = Math.min(100, Math.round((words / state.wordGoal) * 100));

  dom.wordCounterPill.textContent = `${words} / ${state.wordGoal} Wörter`;
  dom.wordsCount.textContent = String(words);
  dom.sentencesCount.textContent = String(sentences);
  dom.vocabCount.textContent = `${vocabUsed} / 10`;
  dom.progressBar.style.width = `${progress}%`;
  dom.progressLabel.textContent = `${progress} % des Tagesziels`;
}

function markTodayDone() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastDoneDate === today) return;
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = yesterdayDate.toISOString().slice(0, 10);
  state.streak = state.lastDoneDate === yesterday ? state.streak + 1 : 1;
  state.lastDoneDate = today;
  state.doneDates = [...new Set([...(state.doneDates || []), today])].slice(-90);
}

function renderProgress() {
  dom.streakValue.textContent = `${state.streak || 0} Tage`;
  const doneSet = new Set(state.doneDates || []);
  const cells = [];
  for (let i = 27; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const iso = date.toISOString().slice(0, 10);
    cells.push(`<div class="calendar-cell ${doneSet.has(iso) ? "done" : ""}" title="${iso}">${String(date.getDate()).padStart(2, "0")}</div>`);
  }
  dom.calendar.innerHTML = cells.join("");
}

function renderProof() {
  const proof = state.proofResult;
  dom.errorBox.classList.add("hidden");
  dom.errorBox.textContent = "";

  if (!proof) {
    dom.proofSourcePill.textContent = "Noch nicht geprüft";
    dom.issuesList.innerHTML = "<div class='muted'>Hier erscheinen die gefundenen Probleme.</div>";
    dom.highlightedText.textContent = dom.textInput.value || "";
    dom.correctedText.textContent = dom.textInput.value || "";
    return;
  }

  dom.proofSourcePill.textContent = proof.source || "Korrektur";
  if (proof.error) {
    dom.errorBox.classList.remove("hidden");
    dom.errorBox.textContent = proof.error;
  }

  if (!proof.matches.length) {
    dom.issuesList.innerHTML = "<div class='muted'>Keine offensichtlichen Fehler gefunden.</div>";
  } else {
    dom.issuesList.innerHTML = proof.matches.map((issue) => {
      const wrong = dom.textInput.value.slice(issue.offset, issue.offset + issue.length) || "—";
      const suggestion = issue.replacements?.[0]?.value || "Kein direkter Vorschlag";
      const message = issue.message || issue.shortMessage || issue.rule?.description || "Hinweis";
      return `<div class="issue-card"><strong>Falsch:</strong> ${escapeHtml(wrong)}<br/><strong>Vorschlag:</strong> ${escapeHtml(suggestion)}<br/><span class="muted">${escapeHtml(message)}</span></div>`;
    }).join("");
  }

  dom.highlightedText.innerHTML = proof.highlightedText || escapeHtml(dom.textInput.value).replaceAll("\n", "<br/>");
  dom.correctedText.textContent = proof.correctedText || dom.textInput.value;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function runProofread() {
  const text = dom.textInput.value;
  if (!text.trim()) {
    state.proofResult = { matches: [], highlightedText: "", correctedText: "", source: state.proofMode === "openai" ? "KI-Korrektur" : "LanguageTool" };
    saveState();
    renderProof();
    return;
  }

  dom.proofreadBtn.disabled = true;
  dom.proofreadBtn.textContent = "Prüfe...";

  try {
    const response = await fetch("/.netlify/functions/proofread", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: state.proofMode, text })
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Die Korrektur konnte nicht durchgeführt werden.");
    }

    state.proofResult = result;
  } catch (error) {
    state.proofResult = {
      matches: [],
      highlightedText: escapeHtml(text).replaceAll("\n", "<br/>"),
      correctedText: text,
      source: state.proofMode === "openai" ? "KI-Korrektur" : "LanguageTool",
      error: error instanceof Error ? error.message : "Die Korrektur konnte nicht durchgeführt werden."
    };
  } finally {
    saveState();
    renderProof();
    dom.proofreadBtn.disabled = false;
    dom.proofreadBtn.textContent = "Text korrigieren";
  }
}
