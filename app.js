// NLP Companion — App Logic
// Extends ML Cheat-Sheet baseline with:
//   • Lecture-based filtering
//   • Topic-wise Notes tab with collapsible concept sections
//   • Screenshots from ../ss/ mapped by lecture index
//   • NLP-specific Decision Wizard + Diagnostic quiz

// ─── Config ───────────────────────────────────────────────────
// SS_BASE: screenshots live in /ss/ at the repo root (one level up from app files on local,
// same repo root on GitHub Pages since the repo IS the app root)
const SS_BASE = 'assets/frames/';
const screenshotFolder = lectureNum =>
  (lectureNum >= 71 && lectureNum <= 99 ? String(lectureNum).padStart(3, '0') : String(lectureNum));
const YT_BASE = 'https://www.youtube.com/watch?v=';
// Local video links only work when running via file:// protocol on your machine
const LOCAL_VIDEO_BASE = '../';

function getVideoId(item) {
  return item.videoId || LECTURES.find(lecture => lecture.num === item.lectureNum)?.videoId || '';
}

// Lecture metadata is loaded from ml_data.js

// ─── State ────────────────────────────────────────────────────
let activeTab = 'dashboard';
let activeCategory = 'all';
let activeLecture = 'all';
let searchQuery = '';
let activeLectureNote = 24;
let activeFocusConceptId = '';
let wizardHistory = [];
let currentWizardNode = 'start';
let activeDiagnosticQuestions = [];
let activeDiagnosticAnswers = {};

// A flat 134-lecture list is accurate, but not a useful way to study. These
// sections follow the way a learner naturally moves through the course.
const NOTE_GROUPS = [
  { id: 'foundations', label: 'Foundations', description: 'Core ideas, workflow, and project framing', from: 1, to: 14 },
  { id: 'data-eda', label: 'Data & EDA', description: 'Loading, understanding, and exploring data', from: 15, to: 23 },
  { id: 'feature-prep', label: 'Feature Preparation', description: 'Scaling, encoding, transformations, and missing data', from: 24, to: 49 },
  { id: 'regression', label: 'Regression', description: 'Linear models, optimization, and regularization', from: 50, to: 69 },
  { id: 'classification', label: 'Classification', description: 'Logistic regression, metrics, and Naive Bayes', from: 70, to: 90 },
  { id: 'core-algorithms', label: 'Core Algorithms', description: 'KNN and support vector machines', from: 91, to: 96 },
  { id: 'trees', label: 'Decision Trees', description: 'Tree intuition, tuning, and visualization', from: 97, to: 100 },
  { id: 'ensembles', label: 'Ensemble Learning', description: 'Voting, bagging, random forests, and boosting', from: 101, to: 127 },
  { id: 'clustering', label: 'Clustering', description: 'K-Means, hierarchical clustering, and DBSCAN', from: 128, to: 132 },
  { id: 'practical', label: 'Practical Extensions', description: 'Imbalanced data and hyperparameter optimization', from: 133, to: 134 },
];

function getNoteGroup(lectureNum) {
  return NOTE_GROUPS.find(group => lectureNum >= group.from && lectureNum <= group.to) || NOTE_GROUPS[0];
}

// The first 23 records in the bundled dataset carried the SMOTE/Optuna copy
// from the final lessons. Correct the learner-facing summary until the source
// data is regenerated, so early cards do not teach the wrong thing.
const EARLY_LECTURE_FIXES = new Map([
  [1, ['foundations', 'Foundations', ['Patterns', 'Predictions', 'Training data'], 'Machine learning teaches a model to find useful patterns in examples and use them to make predictions.', `# A model learns a relationship from examples\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)`]],
  [2, ['foundations', 'Foundations', ['Artificial intelligence', 'Machine learning', 'Deep learning'], 'AI is the broad field, machine learning learns from data, and deep learning uses layered neural networks for complex patterns.', `# AI is the wider field\n# ML learns patterns from data\n# DL uses neural networks with many layers`]],
  [3, ['foundations', 'Foundations', ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning'], 'The main learning setups differ by the feedback available: labels, no labels, or rewards from an environment.', `# Supervised: X -> y\n# Unsupervised: discover structure in X\n# Reinforcement: learn from rewards`]],
  [4, ['foundations', 'Foundations', ['Batch learning', 'Offline learning', 'Periodic retraining'], 'Batch learning trains on a fixed snapshot of data and is retrained when a new batch is available.', `# Train on a complete snapshot\nmodel.fit(X_train, y_train)`]],
  [5, ['foundations', 'Foundations', ['Online learning', 'Streaming data', 'Incremental updates'], 'Online learning updates a model gradually as new data arrives, which is useful when data is continuous or too large to retrain at once.', `# Incremental estimators can learn in chunks\nmodel.partial_fit(X_batch, y_batch)`]],
  [6, ['foundations', 'Foundations', ['Instance-based', 'Model-based', 'Generalization'], 'Instance-based methods compare new examples with stored data, while model-based methods learn a compact rule or function.', `# Instance-based methods keep examples\n# Model-based methods learn parameters`]],
  [7, ['foundations', 'Foundations', ['Poor data quality', 'Overfitting', 'Data leakage'], 'Good ML results depend on representative data, a sensible evaluation split, and controls for overfitting and leakage.', `# Keep the evaluation set untouched\nX_train, X_test, y_train, y_test = train_test_split(X, y)`]],
  [8, ['foundations', 'Foundations', ['Recommendations', 'Fraud detection', 'Forecasting'], 'Machine learning is useful when a system needs to learn a repeatable decision or prediction from historical examples.', `# A prediction pipeline usually has three parts\n# data -> model -> prediction`]],
  [9, ['foundations', 'Foundations', ['Problem framing', 'Training', 'Evaluation'], 'An ML project moves from defining the problem through data preparation and training to evaluation and deployment.', `from sklearn.pipeline import Pipeline\n\npipeline = Pipeline([('model', model)])`]],
  [10, ['foundations', 'Foundations', ['Data roles', 'Model building', 'Deployment'], 'Data roles overlap, but analysts focus on insight, engineers on reliable systems, and scientists on modeling and experimentation.', `# Teams usually share a loop\n# collect -> analyze -> model -> ship -> monitor`]],
  [11, ['foundations', 'Foundations', ['Tensors', 'Dimensions', 'Numerical data'], 'A tensor is an n-dimensional container for numerical data; its shape describes how the values are organized.', `import torch\n\nx = torch.tensor([[1., 2.], [3., 4.]])\nprint(x.shape)`]],
  [12, ['foundations', 'Foundations', ['Environment setup', 'Jupyter', 'Conda'], 'A reproducible environment keeps libraries and versions predictable across notebooks and machines.', `# Create an isolated environment\n# conda create -n ml python=3.11\n# conda activate ml`]],
  [13, ['foundations', 'Foundations', ['Baseline', 'Train/test split', 'Evaluation'], 'A small end-to-end project connects data loading, exploration, preprocessing, training, and honest evaluation.', `from sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=.2, random_state=42)`]],
  [14, ['foundations', 'Foundations', ['Business goal', 'Target variable', 'Success metric'], 'Before choosing a model, translate the real-world goal into an input, a target, and a measurable success criterion.', `# Write this down before modeling\nproblem = {'target': '...', 'metric': '...', 'constraint': '...'}`]],
  [15, ['data', 'Data & EDA', ['CSV', 'Rows and columns', 'DataFrame'], 'CSV files are a common starting point for tabular ML; load them, inspect their shape, and check the column types before modeling.', `import pandas as pd\n\ndf = pd.read_csv('data.csv')\nprint(df.shape)\nprint(df.head())`]],
  [16, ['data', 'Data & EDA', ['JSON', 'SQL', 'Structured data'], 'JSON and SQL store structured data in different shapes, but both need to be converted into a clean table for analysis.', `import pandas as pd\n\ndf = pd.read_json('data.json')\n# SQL tables can be loaded with pd.read_sql(query, connection)`]],
  [17, ['data', 'Data & EDA', ['APIs', 'Requests', 'JSON response'], 'An API provides programmatic access to data; inspect the response and handle failures before turning it into a DataFrame.', `import requests\n\nresponse = requests.get(url, timeout=20)\nresponse.raise_for_status()\ndata = response.json()`]],
  [18, ['data', 'Data & EDA', ['HTML', 'Parsing', 'Requests'], 'Web scraping extracts structured information from web pages when an API or downloadable dataset is not available.', `import requests\nfrom bs4 import BeautifulSoup\n\nhtml = requests.get(url, timeout=20).text\nsoup = BeautifulSoup(html, 'html.parser')`]],
  [19, ['data', 'Data & EDA', ['Shape', 'Types', 'Missing values'], 'Start by understanding the columns, data types, missingness, and rough value ranges before making modeling decisions.', `print(df.shape)\ndf.info()\nprint(df.isna().sum())\nprint(df.describe(include='all'))`]],
  [20, ['data', 'Data & EDA', ['Univariate analysis', 'Distributions', 'Outliers'], 'Univariate analysis studies one variable at a time to reveal its distribution, spread, unusual values, and common categories.', `import matplotlib.pyplot as plt\n\ndf['age'].hist()\nplt.show()`]],
  [21, ['data', 'Data & EDA', ['Bivariate analysis', 'Correlation', 'Relationships'], 'Bivariate and multivariate analysis checks how features relate to one another and to the target.', `import seaborn as sns\n\nsns.heatmap(df.select_dtypes('number').corr(), annot=True)`]],
  [22, ['data', 'Data & EDA', ['Automated profiling', 'Data quality', 'EDA summary'], 'Profiling tools create a fast first report of distributions, missing values, duplicates, and relationships to investigate.', `from ydata_profiling import ProfileReport\n\nreport = ProfileReport(df, title='Dataset profile')\nreport.to_notebook_iframe()`]],
  [23, ['transformers', 'Feature Engineering', ['Feature creation', 'Feature splitting', 'Domain knowledge'], 'Feature engineering turns raw columns into representations that make the underlying pattern easier for a model to learn.', `df['family_size'] = df['siblings'] + df['parents'] + 1\ndf['name_title'] = df['name'].str.extract(r', ([^.]*)\\.')`]],
]);

const REPAIRED_EARLY_NOTE_IDS = new Set([
  'what-is-machine-learning', 'ai-vs-ml-vs-dl-for-beginners-in-hindi', 'types-of-machine-learning-for-beginners',
  'batch-machine-learning', 'online-machine-learning', 'instance-based-vs-model-based-learning',
  'challenges-in-machine-learning', 'application-of-machine-learning',
  'machine-learning-development-life-cycle',
  'data-engineer-vs-data-analyst-vs-data-scientist-vs-ml-engineer', 'what-are-tensors',
  'installing-anaconda-for-data-science', 'end-to-end-toy-project',
  'how-to-frame-a-machine-learning-problem', 'working-with-csv-files', 'working-with-json-sql',
  'fetching-data-from-an-api', 'fetching-data-using-web-scraping',
  'understanding-your-data', 'eda-using-univariate-analysis',
  'eda-using-bivariate-and-multivariate-analysis', 'pandas-profiling', 'what-is-feature-engineering',
]);

function applyEarlyLectureFixes() {
  const shared = {
    advantages: ['Builds a reliable mental model for the next stage of the ML workflow.'],
    disadvantages: ['The idea still needs to be checked against a real dataset and evaluation result.'],
    bestPractices: ['Write down the question, inputs, and expected output before reaching for a model.'],
  };
  ML_DB.forEach(item => {
    const fix = EARLY_LECTURE_FIXES.get(item.lectureNum);
    if (!fix) return;
    if (REPAIRED_EARLY_NOTE_IDS.has(item.id)) return;
    const [category, categoryName, subtopics, intuition, code] = fix;
    Object.assign(item, { ...shared, category, categoryName, subtopics, intuition, code });
    if (typeof ML_NOTES !== 'undefined') {
      ML_NOTES[item.id] = `## ${item.name}\n\n${intuition}\n\n## What to remember\n\n- Start with the question this lesson helps you answer.\n- Keep the data and evaluation setup visible while you experiment.\n- Move on only after you can explain the idea in your own words.\n\n## Tiny example\n\n\`\`\`python\n${code}\n\`\`\``;
    }
  });
}

applyEarlyLectureFixes();

function applyAgyRevisionCards() {
  if (typeof ML_REVISION_CARDS === 'undefined') return;
  ML_DB.forEach(item => {
    const revision = ML_REVISION_CARDS[item.id];
    if (!revision) return;
    item.revision = revision;
    Object.assign(item, {
      subtopics: revision.subtopics,
      intuition: revision.summary,
      advantages: revision.advantages,
      disadvantages: revision.disadvantages,
      bestPractices: revision.bestPractices,
      code: revision.code,
    });
  });
}

applyAgyRevisionCards();

// Transcript-backed corrections for the cards found wrong during the content audit.
const AUDITED_CARD_FIXES = new Map([
  [52, {
    subtopics: ['MSE', 'MAE', 'RMSE', 'R² and adjusted R²', 'Regularization'],
    intuition: 'Regression metrics measure how far predictions are from the observed target. MSE penalizes large errors strongly, MAE treats errors linearly, RMSE returns the error to the target’s original units, and R² describes explained variance.',
    advantages: ['MSE gives a smooth objective for gradient-based optimization.', 'MAE is less sensitive to extreme errors.', 'RMSE is easier to interpret because it uses the target’s original units.'],
    disadvantages: ['MSE can be dominated by outliers.', 'MAE has a constant-magnitude gradient and is not differentiable at zero.', 'R² can look misleading when the evaluation setup or baseline is poor.'],
    bestPractices: ['Choose MSE or MAE based on how much large errors should matter.', 'Report RMSE when communicating error in the target’s original units.', 'Use cross-validation when comparing metrics or regularization strengths.', 'Treat regularization as part of the training objective, not as a regression metric.'],
    code: `import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\nmae = mean_absolute_error(y_test, predictions)\nrmse = np.sqrt(mean_squared_error(y_test, predictions))\nr2 = r2_score(y_test, predictions)`,
  }],
  [124, {
    subtopics: ['Sequential boosting', 'Residual correction', 'Gradient and Hessian', 'Regularization', 'Learning rate and subsampling'],
    intuition: 'XGBoost builds regression trees sequentially. Each new tree learns from the remaining errors of the current ensemble, and the final prediction is the sum of the trees’ contributions.',
    advantages: ['Usually performs strongly on structured tabular data.', 'Uses shrinkage, subsampling, and regularization to control overfitting.', 'Tree-based learning does not require feature scaling.'],
    disadvantages: ['Many trees and hyperparameters can overfit small datasets.', 'Training and tuning are more involved than a single tree.', 'The ensemble is harder to explain than one decision tree.'],
    bestPractices: ['Balance learning rate with the number of estimators.', 'Tune depth, regularization, row subsampling, and column subsampling.', 'Use a validation set or cross-validation for early stopping and model selection.', 'Do not add scaling just because another model in the pipeline needs it.'],
    code: `from xgboost import XGBRegressor\n\nmodel = XGBRegressor(\n    n_estimators=300, learning_rate=0.05, max_depth=3,\n    reg_lambda=1.0, subsample=0.8, colsample_bytree=0.8,\n    random_state=42,\n)\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)`,
  }],
]);

function applyAuditedCardFixes() {
  ML_DB.forEach(item => {
    const fix = AUDITED_CARD_FIXES.get(item.lectureNum);
    if (fix) Object.assign(item, fix);
  });
}

applyAuditedCardFixes();

// ─── DOM refs ─────────────────────────────────────────────────
const navButtons = document.querySelectorAll('.nav-btn[data-tab]');
const tabContents = document.querySelectorAll('.tab-content');
const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const lectureFilters = document.getElementById('lecture-filters');
const techniquesGrid = document.getElementById('techniques-grid');
const drawer = document.getElementById('detail-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerContent = document.getElementById('drawer-content');
const drawerCloseBtn = document.getElementById('drawer-close-btn');
const questionBox = document.getElementById('question-box');
const wizardProgressFill = document.getElementById('wizard-progress-fill');
const wizardBackBtn = document.getElementById('wizard-back-btn');
const wizardRestartBtn = document.getElementById('wizard-restart-btn');

// ─── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderTechniqueCards();
  renderLectureFilters();
  initTabNavigation();
  initSearchAndFilter();
  initDrawer();
  initWizard();
  initThemeToggle();
  renderLectureDots();
  renderLectureNotes();
  initSidebarToggle();
  initScrollTop();
  initNotesSearch();
  initKeyboardShortcuts();
  initRouting();
  initReadingMode();
  safeCreateIcons();
});

// Safety net: if KaTeX/Mermaid loaded after the notes rendered, re-run passes.
window.addEventListener('load', () => {
  renderNotesDiagrams(document);
  renderNotesMath(document);
});

// Safe wrapper — Lucide CDN may fail (ad-blockers, offline, slow load)
function safeCreateIcons() {
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    try { lucide.createIcons(); } catch (e) { /* non-fatal */ }
  }
}

// ─── Small helpers ────────────────────────────────────────────
function debounce(fn, wait) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

const mainContent = document.querySelector('.main-content');
function getScroller() {
  // On mobile the main-content doesn't scroll itself; the document does.
  if (mainContent && mainContent.scrollHeight > mainContent.clientHeight + 4) return mainContent;
  return window;
}

// ─── 1. Tab Navigation ────────────────────────────────────────
function initTabNavigation() {
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => goToTab(btn.getAttribute('data-tab')));
  });
}

// Helper: navigate to a tab (single source of truth for tab switching)
function goToTab(tabId) {
  document.querySelectorAll('.nav-btn[data-tab]').forEach(b => b.classList.remove('active'));
  const targetBtn = document.getElementById(`nav-${tabId}`);
  if (targetBtn) targetBtn.classList.add('active');
  tabContents.forEach(c => {
    c.classList.remove('active');
    if (c.id === `${tabId}-tab`) c.classList.add('active');
  });
  activeTab = tabId;
  if (activeTab === 'wizard') restartWizard();
  if (activeTab === 'lectures') {
    const lecturesTab = document.getElementById('lectures-tab');
    requestAnimationFrame(() => {
      renderNotesDiagrams(lecturesTab);
      renderNotesMath(lecturesTab);
    });
  }
  writeHash();
  safeCreateIcons();
}

// ─── 1b. Hash Routing ─────────────────────────────────────────
// URLs stay in sync with app state so tabs + the open lecture survive a
// reload and are shareable: #dashboard, #lectures/3, #wizard.
// replaceState avoids history spam from lecture clicks.
const routing = { applying: false };

function writeHash() {
  if (routing.applying) return;
  let hash = `#${activeTab}`;
  if (activeTab === 'lectures') hash += `/${activeLectureNote}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
}

function applyRoute() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return;
  const [tab, lecStr] = raw.split('/');
  const validTabs = ['dashboard', 'lectures', 'wizard'];
  if (!validTabs.includes(tab)) return;

  routing.applying = true; // suppress writeHash while restoring state
  goToTab(tab);
  if (tab === 'lectures' && lecStr) {
    const num = parseInt(lecStr, 10);
    if (ML_DB.some(item => item.lectureNum === num)) {
      showLectureNote._initial = true;
      showLectureNote(num);
      showLectureNote._initial = false;
    }
  }
  routing.applying = false;
}

function initRouting() {
  applyRoute();
  window.addEventListener('hashchange', applyRoute);
}

// ─── 2. Search & Filter ───────────────────────────────────────
function initSearchAndFilter() {
  const searchBar = document.getElementById('search-bar');
  const searchClear = document.getElementById('search-clear');

  // Debounce only the costly rebuild; keep the clear-button toggle instant.
  const runSearch = debounce(() => renderTechniqueCards(), 120);
  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value.toLowerCase().trim();
    if (searchBar) searchBar.classList.toggle('has-value', e.target.value.length > 0);
    runSearch();
  });

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      if (searchBar) searchBar.classList.remove('has-value');
      renderTechniqueCards();
      searchInput.focus();
    });
  }

  categoryFilters.addEventListener('click', e => {
    if (e.target.classList.contains('filter-tag')) {
      document.querySelectorAll('#category-filters .filter-tag').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.getAttribute('data-category');
      renderTechniqueCards();
    }
  });

  lectureFilters.addEventListener('change', e => {
    if (e.target.matches('[data-lecture-filter]')) {
      const lec = e.target.value;
      activeLecture = lec === 'all' ? 'all' : parseInt(lec, 10);
      renderTechniqueCards();
    }
  });
}

// Show "N concepts" / "N of M concepts" when searching or filtering.
function updateResultCount(shown) {
  const el = document.getElementById('search-result-count');
  if (!el) return;
  const total = ML_DB.length;
  const isFiltered = searchQuery || activeCategory !== 'all' || activeLecture !== 'all';
  el.innerHTML = isFiltered
    ? `<strong>${shown}</strong> of ${total} concepts`
    : `<strong>${total}</strong> concepts`;
}

// Populate the lecture filter strip on the Dashboard
function renderLectureFilters() {
  if (!lectureFilters) return;
  lectureFilters.innerHTML = `
    <select class="lecture-select" data-lecture-filter aria-label="Filter by lecture">
      <option value="all">All lectures</option>
      ${LECTURES.map(l => `<option value="${l.num}">Lecture ${l.num} — ${escapeHtml(l.title)}</option>`).join('')}
    </select>`;
}

function renderTechniqueCards() {
  techniquesGrid.innerHTML = '';

  const filtered = ML_DB.filter(item => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory;
    const matchLec = activeLecture === 'all' || item.lectureNum === activeLecture;
    const matchSearch = !searchQuery ||
      item.name.toLowerCase().includes(searchQuery) ||
      item.categoryName.toLowerCase().includes(searchQuery) ||
      item.intuition.toLowerCase().includes(searchQuery) ||
      (item.subtopics || []).some(s => s.toLowerCase().includes(searchQuery)) ||
      (item.advantages || []).some(a => a.toLowerCase().includes(searchQuery)) ||
      (item.disadvantages || []).some(d => d.toLowerCase().includes(searchQuery));
    return matchCat && matchLec && matchSearch;
  });

  updateResultCount(filtered.length);

  if (filtered.length === 0) {
    techniquesGrid.innerHTML = `
      <div class="no-results-card">
        <i data-lucide="search-x" style="width:44px;height:44px;color:var(--warning);margin-bottom:14px;"></i>
        <h3 style="margin-bottom:8px;">No concepts found</h3>
        <p style="color:var(--text-muted);">Try adjusting your search or filters.</p>
      </div>`;
    safeCreateIcons();
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'technique-card';
    const lectureMeta = LECTURES.find(l => l.num === item.lectureNum);
    card.innerHTML = `
      <div class="card-header">
        <span class="card-category badge-${item.category}">${item.categoryName}</span>
        <span class="lecture-badge">Lecture ${item.lectureNum}</span>
      </div>
      <h3>${item.name}</h3>
      <p class="card-intuition">${item.intuition.split('\n')[0]}</p>
      <div class="card-tags">
        ${(item.subtopics || []).slice(0, 3).map(s => `<span class="card-tag">${s}</span>`).join('')}
      </div>
      <div class="card-footer" style="margin-top:14px;">
        <span>View Details & Code</span>
        <i data-lucide="arrow-right" style="width:15px;height:15px;"></i>
      </div>`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openDrawer(item.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(item.id);
      }
    });
    techniquesGrid.appendChild(card);
  });

  safeCreateIcons();
}

// ─── 4. Detail Drawer ─────────────────────────────────────────
function initDrawer() {
  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);
  // Escape is handled by the unified priority chain in initKeyboardShortcuts
  // (zoom > drawer > dashboard-search > notes-search).
}

function openDrawer(conceptId) {
  const item = ML_DB.find(t => t.id === conceptId);
  if (!item) return;

    const ytUrl = `${YT_BASE}${getVideoId(item)}`;
  const isLocal = window.location.protocol === 'file:';
  const lectureMeta = LECTURES.find(l => l.num === item.lectureNum);
  const localVideoUrl = lectureMeta ? (LOCAL_VIDEO_BASE + encodeURIComponent(lectureMeta.videoFile || lectureMeta.videoRef || '')) : null;

  // Screenshot gallery for this lecture
  const screenshots = SS_MAPPING[item.lectureNum] || [];
  const screenshotDir = screenshotFolder(item.lectureNum);
  let galleryHtml = '';
  if (screenshots.length > 0) {
    const itemsHtml = screenshots.map((fname, index) => `
      <button type="button" class="gallery-item" aria-label="Open lecture screenshot ${index + 1}" onclick="zoomImage('${SS_BASE}${screenshotDir}/${encodeURIComponent(fname)}', ${item.lectureNum}, ${index})">
        <img src="${SS_BASE}${screenshotDir}/${encodeURIComponent(fname)}" alt="${fname}" loading="lazy">
      </button>`).join('');
    galleryHtml = `
      <div class="drawer-section">
        <h3><i data-lucide="image"></i> Lecture ${item.lectureNum} Screenshots</h3>
        <p style="font-size:0.78rem;color:var(--text-muted);margin-bottom:10px;">
          Manually curated screenshots from Lecture ${item.lectureNum}. Click to zoom.
        </p>
        <div class="gallery-container">${itemsHtml}</div>
      </div>`;
  }

  let linksHtml = `
    <a href="${ytUrl}" class="link-btn youtube-btn" target="_blank" rel="noopener noreferrer">
      <i data-lucide="youtube"></i> Watch on YouTube
    </a>`;

  if (isLocal && localVideoUrl) {
    linksHtml += `
      <a href="${localVideoUrl}" class="link-btn" target="_blank" rel="noopener noreferrer">
        <i data-lucide="play-circle"></i> Play Local Video
      </a>`;
  }

  drawerContent.innerHTML = `
    <div class="drawer-header">
      <div class="drawer-meta">
        <span class="card-category badge-${item.category}">${item.categoryName}</span>
        <span class="lecture-badge">Lecture ${item.lectureNum}</span>
      </div>
      <h2 id="drawer-title">${item.name}</h2>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
        ${(item.subtopics || []).map(s => `<span class="card-tag" style="font-size:0.74rem;padding:3px 10px;">${s}</span>`).join('')}
      </div>
    </div>

    <div class="drawer-section">
      <h3><i data-lucide="external-link"></i> Resources</h3>
      <div class="local-links">${linksHtml}</div>
    </div>

    <div class="drawer-section">
      <h3><i data-lucide="lightbulb"></i> Intuition & Explanation</h3>
      <p style="white-space:pre-wrap;">${item.intuition}</p>
    </div>

    ${galleryHtml}

    <div class="drawer-section">
      <div style="display:grid;gap:16px;">
        <div>
          <h3 style="color:var(--success);"><i data-lucide="check-circle"></i> Advantages</h3>
          <ul class="pros-list">
            ${item.advantages.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 style="color:var(--danger);"><i data-lucide="x-circle"></i> Disadvantages</h3>
          <ul class="cons-list">
            ${item.disadvantages.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <div class="drawer-section">
      <h3><i data-lucide="sparkles"></i> Best Practices & Warnings</h3>
      <ul class="tips-list">
        ${item.bestPractices.map(bp => `<li>${bp}</li>`).join('')}
      </ul>
    </div>

    <div class="drawer-section">
      <h3><i data-lucide="code"></i> Python Code</h3>
      <div class="code-container">
        <div class="code-header">
          <span>Python / scikit-learn</span>
          <button class="copy-btn" onclick="copyCode(this)">
            <i data-lucide="copy" style="width:13px;height:13px;"></i> Copy Code
          </button>
        </div>
        <pre><code id="code-block">${escapeHtml(item.code)}</code></pre>
      </div>
    </div>
  `;

  safeCreateIcons();
  drawer.classList.add('active');
  drawerOverlay.classList.add('active');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('drawer-open');
  openDrawer._returnFocus = document.activeElement;
  document.querySelector('.sidebar').inert = true;
  mainContent.inert = true;
  drawer.focus({ preventScroll: true });
}

function closeDrawer() {
  drawer.classList.remove('active');
  drawerOverlay.classList.remove('active');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  document.querySelector('.sidebar').inert = false;
  mainContent.inert = false;
  if (openDrawer._returnFocus?.isConnected) openDrawer._returnFocus.focus();
}

function copyCode(btn) {
  const code = document.getElementById('code-block')?.innerText || '';
  const doSet = (html) => { btn.classList.add('copied'); btn.innerHTML = html; safeCreateIcons(); };
  const doReset = () => { btn.classList.remove('copied'); btn.innerHTML = `<i data-lucide="copy" style="width:13px;height:13px;"></i> Copy Code`; safeCreateIcons(); };
  clearTimeout(btn._copyTimer);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(code)
      .then(() => { doSet(`<i data-lucide="check" style="width:13px;height:13px;"></i> Copied!`); btn._copyTimer = setTimeout(doReset, 2000); })
      .catch(() => { doSet(`<i data-lucide="x" style="width:13px;height:13px;"></i> Failed`); btn._copyTimer = setTimeout(doReset, 2000); });
  } else {
    const ta = Object.assign(document.createElement('textarea'), { value: code, style: 'position:fixed;opacity:0' });
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    doSet(`<i data-lucide="check" style="width:13px;height:13px;"></i> Copied!`);
    btn._copyTimer = setTimeout(doReset, 2000);
  }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ─── 5. Image Zoom (Gallery Lightbox with Prev/Next & Filmstrip) ──
const zoomState = {
  items: [],
  index: 0,
  lectureNum: null,
};

function updateZoomView() {
  const modal = document.querySelector('.img-zoom-modal');
  if (!modal || !zoomState.items.length) return;
  const current = zoomState.items[zoomState.index];
  const img = modal.querySelector('.img-zoom-stage img');
  const counter = modal.querySelector('.img-zoom-counter');
  const prevBtn = modal.querySelector('.img-zoom-prev');
  const nextBtn = modal.querySelector('.img-zoom-next');
  const strip = modal.querySelector('.img-zoom-strip');

  img.src = current.src;
  img.alt = current.label || `Screenshot ${zoomState.index + 1}`;

  const total = zoomState.items.length;
  const lecPrefix = zoomState.lectureNum != null ? `Lecture ${zoomState.lectureNum} · ` : '';
  counter.textContent = `${lecPrefix}${zoomState.index + 1} / ${total}`;

  const multi = total > 1;
  prevBtn.style.display = multi ? 'flex' : 'none';
  nextBtn.style.display = multi ? 'flex' : 'none';
  prevBtn.disabled = zoomState.index <= 0;
  nextBtn.disabled = zoomState.index >= total - 1;

  if (strip) {
    strip.style.display = multi ? 'flex' : 'none';
    strip.querySelectorAll('.img-zoom-thumb').forEach((btn, idx) => {
      const active = idx === zoomState.index;
      btn.classList.toggle('active', active);
      if (active) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }
}

window.stepZoomImage = function(delta) {
  const next = zoomState.index + delta;
  if (next < 0 || next >= zoomState.items.length) return;
  zoomState.index = next;
  updateZoomView();
};

window.goToZoomImage = function(idx) {
  if (idx < 0 || idx >= zoomState.items.length) return;
  zoomState.index = idx;
  updateZoomView();
};

window.zoomImage = function(src, lectureNum, startIndex) {
  let modal = document.querySelector('.img-zoom-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'img-zoom-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Lecture screenshot viewer');
    modal.innerHTML = `
      <div class="img-zoom-topbar">
        <span class="img-zoom-counter"></span>
        <button type="button" class="img-zoom-close" aria-label="Close screenshot">
          <i data-lucide="x" style="width:22px;height:22px;"></i>
        </button>
      </div>
      <div class="img-zoom-stage">
        <button type="button" class="img-zoom-nav img-zoom-prev" aria-label="Previous screenshot" title="Previous (←)">
          <i data-lucide="chevron-left" style="width:28px;height:28px;"></i>
        </button>
        <img src="" alt="Zoomed screenshot">
        <button type="button" class="img-zoom-nav img-zoom-next" aria-label="Next screenshot" title="Next (→)">
          <i data-lucide="chevron-right" style="width:28px;height:28px;"></i>
        </button>
      </div>
      <div class="img-zoom-strip" aria-label="Screenshot filmstrip"></div>`;
    document.body.appendChild(modal);

    modal.querySelector('.img-zoom-close').addEventListener('click', e => {
      e.stopPropagation();
      modal.classList.remove('active');
    });
    modal.querySelector('.img-zoom-prev').addEventListener('click', e => {
      e.stopPropagation();
      window.stepZoomImage(-1);
    });
    modal.querySelector('.img-zoom-next').addEventListener('click', e => {
      e.stopPropagation();
      window.stepZoomImage(1);
    });
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.classList.contains('img-zoom-stage')) {
        modal.classList.remove('active');
      }
    });
    safeCreateIcons();
  }

  // Build full gallery list for this lecture row if available
  const screenshots = lectureNum != null ? (SS_MAPPING[lectureNum] || []) : [];
  if (screenshots.length > 0) {
    const dir = screenshotFolder(lectureNum);
    zoomState.items = screenshots.map((fname, idx) => ({
      src: `${SS_BASE}${dir}/${encodeURIComponent(fname)}`,
      label: `Lecture ${lectureNum} screenshot ${idx + 1}`,
    }));
    zoomState.lectureNum = lectureNum;
    zoomState.index =
      typeof startIndex === 'number' && startIndex >= 0 && startIndex < screenshots.length
        ? startIndex
        : Math.max(0, zoomState.items.findIndex(it => it.src === src));
  } else {
    zoomState.items = [{ src, label: 'Zoomed screenshot' }];
    zoomState.lectureNum = null;
    zoomState.index = 0;
  }

  // Render clickable thumbnail strip for the active row
  const strip = modal.querySelector('.img-zoom-strip');
  if (strip) {
    strip.innerHTML = zoomState.items
      .map(
        (it, idx) => `
          <button type="button" class="img-zoom-thumb" aria-label="View screenshot ${idx + 1}" onclick="event.stopPropagation(); goToZoomImage(${idx})">
            <img src="${it.src}" alt="Frame ${idx + 1}" loading="lazy">
          </button>`
      )
      .join('');
  }

  updateZoomView();
  modal.classList.add('active');
};

// ─── 6. Sidebar Lecture Dots ──────────────────────────────────
function renderLectureDots() {
  const container = document.getElementById('lecture-dots');
  LECTURES.forEach(lec => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'lecture-dot';
    dot.dataset.lectureNum = lec.num;
    dot.textContent = `L${lec.num}`;
    dot.title = lec.title;
    dot.addEventListener('click', () => {
      // Switch to lecture notes tab and show that lecture
      goToTab('lectures');
      showLectureNote(lec.num);
      // update lecture nav buttons
      document.querySelectorAll('.lecture-nav-btn').forEach(b => b.classList.remove('active'));
      const targetBtn = document.getElementById(`lec-nav-${lec.num}`);
      if (targetBtn) targetBtn.classList.add('active');
    });
    container.appendChild(dot);
  });
}

// ─── 6b. Rich notes rendering (markdown + LaTeX + Mermaid) ────
// Convert markdown notes → HTML. Two things need protecting from the markdown
// parser first: (1) ```mermaid fenced blocks (kept verbatim so diagrams survive)
// and (2) LaTeX math ($…$ / $$…$$) — marked would eat _ * \ inside formulas.
// Stash fences FIRST so the math regex can't reach inside a diagram. KaTeX and
// Mermaid then run on the live DOM after insertion.
function renderMarkdownNotes(md) {
  if (typeof marked === 'undefined' || !md) return md || '';
  const fences = [];
  const math = [];

  // Stash block code fences first
  let work = md.replace(/```[\s\S]*?```/g, (m) => {
    fences.push(m);
    return `%%FENCE${fences.length - 1}%%`;
  });

  // Stash inline code spans to protect their contents from math regex
  work = work.replace(/`[^`\n]+?`/g, (m) => {
    fences.push(m);
    return `%%FENCE${fences.length - 1}%%`;
  });

  work = work
    .replace(/\$\$([\s\S]+?)\$\$/g, (m) => { math.push(m); return `%%MATH${math.length - 1}%%`; })
    .replace(/\$([^\$\n]+?)\$/g, (m) => { math.push(m); return `%%MATH${math.length - 1}%%`; });

  // restore fences before parsing so marked renders them as code blocks/spans
  work = work.replace(/%%FENCE(\d+)%%/g, (_, i) => fences[+i]);

  let html = marked.parse(work, { breaks: false, gfm: true });
  html = html.replace(/%%MATH(\d+)%%/g, (_, i) => math[+i]);
  return html;
}

// getClientRects() is empty inside any display:none subtree (hidden tab/panel).
// Mermaid stamps data-processed even on a zero-size render, which is permanent —
// so only hand mermaid.run() nodes that are actually on-screen.
function isRenderable(el) {
  return el.getClientRects().length > 0;
}

let _mmdSeq = 0;

function renderNotesDiagrams(root) {
  if (typeof mermaid === 'undefined') return;
  const scope = root || document;
  // Prep: swap fenced code blocks for .mermaid divs (idempotent).
  scope.querySelectorAll('code.language-mermaid').forEach(code => {
    const pre = code.closest('pre');
    const div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = code.textContent;
    div.dataset.mermaidSrc = code.textContent; // keep source for theme re-render
    (pre || code).replaceWith(div);
  });
  try {
    const fresh = Array.from(scope.querySelectorAll('.mermaid:not([data-processed])')).filter(isRenderable);
    if (!fresh.length) return;
    fresh.forEach(node => node.setAttribute('data-processed', 'true'));
    (async () => {
      for (const node of fresh) {
        const src = node.dataset.mermaidSrc || node.textContent;
        const uid = 'mmd-' + (++_mmdSeq);
        try {
          const { svg, bindFunctions } = await mermaid.render(uid, src);
          node.innerHTML = svg;
          if (bindFunctions) bindFunctions(node);
        } catch (e) {
          /* leave source visible on failure */
        }
      }
    })();
  } catch (e) { /* leave source visible on failure */ }
}

// Re-render already-drawn diagrams after a theme switch so their colors match.
// Mermaid replaces the source with SVG on render, so restore from the stashed
// source, clear the processed flag, re-init with the new theme, and re-run.
function resyncMermaidTheme(isDark) {
  if (typeof mermaid === 'undefined') return;
  const done = document.querySelectorAll('.mermaid[data-processed]');
  if (!done.length) return;
  done.forEach(div => {
    if (div.dataset.mermaidSrc) {
      div.textContent = div.dataset.mermaidSrc;
      div.removeAttribute('data-processed');
    }
  });
  mermaid.initialize({
    startOnLoad: false,
    theme: isDark ? 'dark' : 'default',
    securityLevel: 'strict',
    flowchart: { htmlLabels: true, curve: 'basis' },
    themeVariables: { fontFamily: "'Plus Jakarta Sans', sans-serif" },
  });
  renderNotesDiagrams(document);
}

function renderNotesMath(root) {
  if (typeof renderMathInElement === 'undefined') return;
  const scope = root || document;
  scope.querySelectorAll('.full-notes-content, .concept-intuition, .quick-formula, .quick-revision-block').forEach(el => {
    try {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
      });
    } catch (e) { /* leave raw on failure */ }
  });
}

// ─── 7. Lecture Notes Tab ────────────────────────────────────
function renderLectureNotes() {
  renderLectureNavStrip();
  
  const container = document.getElementById('lecture-notes-content');
  if (!container) return;
  container.innerHTML = '';

  const renderLectureChapter = lec => {
    const concepts = ML_DB.filter(item => item.lectureNum === lec.num);
    const screenshots = SS_MAPPING[lec.num] || [];
    const screenshotDir = screenshotFolder(lec.num);

    // Screenshot strip for this lecture (placed once per chapter for visual reference)
    let ssStripHtml = '';
    if (screenshots.length > 0) {
      const thumbs = screenshots.map((fname, index) => `
        <button type="button" class="ss-thumb" aria-label="Open lecture screenshot ${index + 1}" onclick="zoomImage('${SS_BASE}${screenshotDir}/${encodeURIComponent(fname)}', ${lec.num}, ${index})">
          <img src="${SS_BASE}${screenshotDir}/${encodeURIComponent(fname)}" alt="${fname}" loading="lazy">
        </button>`).join('');
      ssStripHtml = `
        <div class="lecture-ss-strip" style="margin: 16px 20px 8px 20px;">
          <div class="lecture-ss-header">
            <i data-lucide="camera"></i>
            <span>Slides & Screenshots (${screenshots.length} frames)</span>
          </div>
          <div class="ss-strip">${thumbs}</div>
        </div>`;
    }

    const topicsHtml = concepts.map(item => {
      const revision = item.revision;
      return `
        <div class="syllabus-topic-container">
          <div class="syllabus-topic-row" id="topic-row-${item.id}" data-concept-id="${item.id}" tabindex="0" role="button" aria-expanded="false" aria-controls="topic-body-${item.id}" onclick="toggleSyllabusTopic('${item.id}', event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleSyllabusTopic('${item.id}', event);}">
            <i data-lucide="play" class="topic-icon"></i>
            <span class="topic-title">${item.name}</span>
            <span class="topic-category-badge badge-${item.category}">${item.categoryName}</span>
            <i data-lucide="chevron-down" class="topic-chevron"></i>
          </div>
          <div class="syllabus-topic-body" id="topic-body-${item.id}">
            <div class="concept-tabs-nav">
              <button class="concept-tab-btn active" data-tab-name="guide" onclick="switchConceptTab('${item.id}', 'guide', event)">
                <i data-lucide="book-open"></i> Study Guide
              </button>
              <button class="concept-tab-btn" data-tab-name="prof" onclick="switchConceptTab('${item.id}', 'prof', event)">
                <i data-lucide="graduation-cap"></i> Prof Notes
              </button>
              <button class="concept-tab-btn" data-tab-name="summary" onclick="switchConceptTab('${item.id}', 'summary', event)">
                <i data-lucide="list-checks"></i> Summary & Insights
              </button>
              <button class="concept-tab-btn" data-tab-name="code" onclick="switchConceptTab('${item.id}', 'code', event)">
                <i data-lucide="code-xml"></i> Code & Links
              </button>
            </div>

            <!-- Tab 1: Study Guide -->
            <div class="concept-tab-panel active" id="concept-panel-${item.id}-guide">
              ${typeof ML_NOTES !== 'undefined' && ML_NOTES[item.id] ? `
              <div class="full-notes-block">
                <div class="full-notes-content markdown-body" data-notes-id="${item.id}">${renderMarkdownNotes(ML_NOTES[item.id])}</div>
              </div>` : `
              <p class="text-muted" style="padding: 20px 0; text-align: center;">No study guide generated yet. Check back soon!</p>
              `}
            </div>

            <!-- Tab 2: Prof Notes (Lazy-rendered on first open for fast startup) -->
            <div class="concept-tab-panel" id="concept-panel-${item.id}-prof" data-prof-id="${item.id}">
              <p class="text-muted" style="padding: 20px 0; text-align: center;">Loading teacher notes...</p>
            </div>

            <!-- Tab 2: Summary & Insights -->
            <div class="concept-tab-panel" id="concept-panel-${item.id}-summary">
              ${revision ? `
              <div class="quick-revision-block">
                <div class="quick-revision-heading"><i data-lucide="sparkles"></i><span>Quick Revision</span><small>${escapeHtml(revision.source || 'AI-assisted · source checked')}</small></div>
                ${revision.keyFormulas?.length ? `<div class="quick-formulas"><span class="quick-revision-label">Key formulas</span>${revision.keyFormulas.map(formula => `<div class="quick-formula">${renderMarkdownNotes(`$${formula}$`)}</div>`).join('')}</div>` : ''}
                ${revision.recallQuestions?.length ? `<details class="quick-recall"><summary>Test yourself (${revision.recallQuestions.length} questions)</summary>${revision.recallQuestions.map(({ question, answer }) => `<div class="recall-question"><p>${escapeHtml(question)}</p><p class="recall-answer">${escapeHtml(answer)}</p></div>`).join('')}</details>` : ''}
              </div>` : ''}
              <div class="concept-intuition markdown-body">${renderMarkdownNotes(item.intuition)}</div>

              <div class="summary-grid-layout">
                <div>
                  <p class="summary-section-title text-success" style="color:var(--success);">✓ Advantages</p>
                  <ul class="pros-list">
                    ${item.advantages.map(a => `<li>${a}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <p class="summary-section-title text-danger" style="color:var(--danger);">✗ Disadvantages</p>
                  <ul class="cons-list">
                    ${item.disadvantages.map(d => `<li>${d}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div class="summary-practices-block">
                <p class="summary-section-title text-warning" style="color:var(--warning);">★ Best Practices</p>
                <ul class="tips-list">
                  ${item.bestPractices.map(bp => `<li>${bp}</li>`).join('')}
                </ul>
              </div>
            </div>

            <!-- Tab 3: Code & Actions -->
            <div class="concept-tab-panel" id="concept-panel-${item.id}-code">
              <div class="code-container" style="margin-top:16px; margin-bottom:18px;">
                <div class="code-header">
                  <span>Python Code</span>
                  <button class="copy-btn" onclick="copyCodeById('code-${item.id}', this)">
                    <i data-lucide="copy" style="width:12px;height:12px;"></i> Copy
                  </button>
                </div>
                <pre><code id="code-${item.id}">${escapeHtml(item.code)}</code></pre>
              </div>

              <div class="concept-actions-strip">
                <a href="${YT_BASE}${getVideoId(item)}" class="link-btn youtube-btn" target="_blank" rel="noopener noreferrer">
                  <i data-lucide="youtube"></i> Watch Video Lecture
                </a>
                <button class="link-btn" onclick="openDrawer('${item.id}');void(0);">
                  <i data-lucide="maximize-2"></i> Full Detail View
                </button>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="lecture-chapter-card" id="lecture-card-${lec.num}" data-lecture-num="${lec.num}">
        <div class="lecture-chapter-header" tabindex="0" role="button" aria-expanded="false" aria-controls="chapter-body-${lec.num}" onclick="toggleLectureChapter('${lec.num}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleLectureChapter('${lec.num}');}">
          <div class="lecture-chapter-title-area">
            <div class="chapter-number-badge">${lec.num}</div>
            <div class="chapter-meta-text">
              <h2>${lec.title}</h2>
              <p>${concepts.length} topic${concepts.length !== 1 ? 's' : ''} covered in this chapter</p>
            </div>
          </div>
          <div class="chapter-header-right">
            <span class="view-chapter-btn">
              <span>View Topics</span>
              <i data-lucide="chevron-down" class="chapter-chevron"></i>
            </span>
          </div>
        </div>
        
        <div class="lecture-chapter-body" id="chapter-body-${lec.num}">
          ${ssStripHtml}
          <div class="lecture-topics-list">
            ${topicsHtml}
          </div>
        </div>
      </div>`;
  };

  const chaptersHtml = NOTE_GROUPS.map(group => {
    const lectures = LECTURES.filter(lec => lec.num >= group.from && lec.num <= group.to);
    const topicCount = lectures.reduce((total, lec) => total + ML_DB.filter(item => item.lectureNum === lec.num).length, 0);
    return `
      <section class="notes-group-card ${group.id === 'foundations' ? 'open' : ''}" data-group-id="${group.id}">
        <div class="notes-group-header" tabindex="0" role="button" aria-expanded="${group.id === 'foundations'}" aria-controls="notes-group-body-${group.id}" onclick="toggleNotesGroup('${group.id}', event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleNotesGroup('${group.id}', event);}">
          <div>
            <p class="notes-group-kicker">Study section</p>
            <h2>${group.label}</h2>
            <p>${group.description}</p>
          </div>
          <span class="notes-group-count">${lectures.length} lectures · ${topicCount} topics</span>
        </div>
        <div class="notes-group-body" id="notes-group-body-${group.id}">
          ${lectures.map(renderLectureChapter).join('')}
        </div>
      </section>`;
  }).join('');

  container.innerHTML = chaptersHtml;
  safeCreateIcons();

  // Show first lecture notes by default (which opens concepts for lecture 1)
  showLectureNote(1);
}

window.toggleNotesGroup = function(groupId, event) {
  if (event) event.stopPropagation();
  const group = document.querySelector(`.notes-group-card[data-group-id="${groupId}"]`);
  if (!group) return;
  const open = group.classList.toggle('open');
  group.querySelector('.notes-group-header')?.setAttribute('aria-expanded', String(open));
  safeCreateIcons();
};

function renderLectureNavStrip() {
  const strip = document.getElementById('lecture-nav-strip');
  if (!strip) return;
  strip.innerHTML = NOTE_GROUPS.map(group => `
    <section class="lecture-nav-group" data-group-id="${group.id}">
      <div class="lecture-nav-group-header">
        <span>${group.label}</span>
        <span>${group.from}–${group.to}</span>
      </div>
      <div class="lecture-nav-group-list">
        ${LECTURES.filter(lec => lec.num >= group.from && lec.num <= group.to).map(lec => `
          <button class="lecture-nav-btn" id="lec-nav-${lec.num}" data-lecture-num="${lec.num}">
            <span class="lecture-num-badge">${lec.num}</span><span class="lec-nav-title">${lec.title}</span>
          </button>`).join('')}
      </div>
    </section>`).join('');
  strip.querySelectorAll('.lecture-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showLectureNote(parseInt(btn.dataset.lectureNum, 10)));
  });
}

// Filter the flat lecture nav by title or number; highlight matches; empty
// query restores the full list.
function filterLectureNav(query) {
  const strip = document.getElementById('lecture-nav-strip');
  if (!strip) return;
  const q = query.toLowerCase();

  const stale = strip.querySelector('.notes-search-empty');
  if (stale) stale.remove();

  if (!q) {
    strip.querySelectorAll('.lecture-nav-btn').forEach(btn => {
      btn.classList.remove('filter-hidden');
      const title = btn.querySelector('.lec-nav-title');
      if (title) title.innerHTML = title.textContent; // strip <mark>
    });
    strip.querySelectorAll('.lecture-nav-group').forEach(group => group.classList.remove('filter-hidden'));
    return;
  }

  let matches = 0;
  strip.querySelectorAll('.lecture-nav-group').forEach(group => {
    const groupTitle = group.querySelector('.lecture-nav-group-header span')?.textContent || '';
    const groupMatch = groupTitle.toLowerCase().includes(q);
    group.querySelectorAll('.lecture-nav-btn').forEach(btn => {
      const titleEl = btn.querySelector('.lec-nav-title');
      const numEl = btn.querySelector('.lecture-num-badge');
      const title = titleEl ? titleEl.textContent : '';
      const num = numEl ? numEl.textContent : '';
      const match = groupMatch || title.toLowerCase().includes(q) || `l${num}`.includes(q) || num === q;
      btn.classList.toggle('filter-hidden', !match);
      if (match) {
        matches++;
        if (titleEl) {
          const idx = title.toLowerCase().indexOf(q);
          titleEl.innerHTML = idx >= 0
            ? escapeHtml(title.slice(0, idx)) +
              '<mark>' + escapeHtml(title.slice(idx, idx + q.length)) + '</mark>' +
              escapeHtml(title.slice(idx + q.length))
            : escapeHtml(title);
        }
      }
    });
  });

  strip.querySelectorAll('.lecture-nav-group').forEach(group => {
    const hasVisibleLecture = group.querySelector('.lecture-nav-btn:not(.filter-hidden)');
    group.classList.toggle('filter-hidden', !hasVisibleLecture);
  });

  if (matches === 0) {
    const note = document.createElement('div');
    note.className = 'notes-search-empty';
    note.textContent = `No lectures match “${query}”.`;
    strip.appendChild(note);
  }
}

// ─── 7b. Notes-tab lecture search ─────────────────────────────
function initNotesSearch() {
  const input = document.getElementById('notes-search-input');
  const bar = document.getElementById('notes-search-bar');
  const clear = document.getElementById('notes-search-clear');
  if (!input) return;

  const runFilter = debounce(q => {
    filterConceptNotes(q);
    filterLectureNav(q);
  }, 120);

  input.addEventListener('input', e => {
    const q = e.target.value.trim();
    bar.classList.toggle('has-value', q.length > 0);
    runFilter(q);
  });

  if (clear) {
    clear.addEventListener('click', () => {
      input.value = '';
      bar.classList.remove('has-value');
      filterConceptNotes('');
      filterLectureNav('');
      input.focus();
    });
  }
}

function filterConceptNotes(query) {
  const q = query.toLowerCase().trim();
  let matches = 0;

  const container = document.getElementById('lecture-notes-content');
  const stale = container.querySelector('.notes-search-empty');
  if (stale) stale.remove();

  container.querySelectorAll('.lecture-chapter-card').forEach(card => {
    const chapterTitle = card.querySelector('.chapter-meta-text h2')?.textContent || '';
    const chapterNum = card.dataset.lectureNum || '';
    const groupTitle = card.closest('.notes-group-card')?.querySelector('.notes-group-header h2')?.textContent || '';
    const chapterMatch = !q || groupTitle.toLowerCase().includes(q) || chapterTitle.toLowerCase().includes(q) || chapterNum === q || `l${chapterNum}` === q;
    let chapterMatches = 0;

    card.querySelectorAll('.syllabus-topic-container').forEach(sec => {
      const titleEl = sec.querySelector('.topic-title');
      const title = titleEl?.textContent || '';
      const category = sec.querySelector('.topic-category-badge')?.textContent || '';
      const match = chapterMatch || title.toLowerCase().includes(q) || category.toLowerCase().includes(q);
      sec.classList.toggle('filter-hidden', !match);
      if (!match) return;

      matches++;
      chapterMatches++;
      const idx = title.toLowerCase().indexOf(q);
      if (titleEl) titleEl.innerHTML = q && idx >= 0
        ? `${escapeHtml(title.slice(0, idx))}<mark>${escapeHtml(title.slice(idx, idx + q.length))}</mark>${escapeHtml(title.slice(idx + q.length))}`
        : escapeHtml(title);
    });

    card.classList.toggle('filter-hidden', !!q && chapterMatches === 0);
    if (q && chapterMatches) card.classList.add('open');
  });

  container.querySelectorAll('.notes-group-card').forEach(group => {
    const hasVisibleLecture = group.querySelector('.lecture-chapter-card:not(.filter-hidden)');
    group.classList.toggle('filter-hidden', !!q && !hasVisibleLecture);
    if (q && hasVisibleLecture) {
      group.classList.add('open');
      group.querySelector('.notes-group-header')?.setAttribute('aria-expanded', 'true');
    }
  });

  if (q && matches === 0) {
    const note = document.createElement('div');
    note.className = 'notes-search-empty';
    note.textContent = `No topics match “${query}”.`;
    container.appendChild(note);
  }
}

function showLectureNote(num) {
  activeLectureNote = num;
  if (activeTab === 'lectures') writeHash();

  // Highlight the hidden nav button for headless testing
  document.querySelectorAll('.lecture-nav-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById(`lec-nav-${num}`);
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.lecture-dot').forEach(dot => {
    dot.classList.toggle('active', parseInt(dot.dataset.lectureNum, 10) === num);
  });

  // Toggle open state on chapters
  const chapters = document.querySelectorAll('.lecture-chapter-card');
  let activeCard = null;
  chapters.forEach(card => {
    const cardNum = parseInt(card.getAttribute('data-lecture-num'));
    if (cardNum === num) {
      card.classList.add('open');
      card.querySelector('.lecture-chapter-header')?.setAttribute('aria-expanded', 'true');
      activeCard = card;
    } else {
      card.classList.remove('open');
      card.querySelector('.lecture-chapter-header')?.setAttribute('aria-expanded', 'false');
    }
  });

  // Open the first topic of this lecture automatically
  if (activeCard) {
    const activeGroup = activeCard.closest('.notes-group-card');
    document.querySelectorAll('.notes-group-card').forEach(group => {
      group.classList.toggle('active-group', group === activeGroup);
      group.classList.toggle('open', group === activeGroup);
      group.querySelector('.notes-group-header')?.setAttribute('aria-expanded', String(group === activeGroup));
    });
    const firstRow = activeCard.querySelector('.syllabus-topic-row');
    if (firstRow) {
      const conceptId = firstRow.getAttribute('data-concept-id');
      const body = document.getElementById(`topic-body-${conceptId}`);
      if (body) {
        firstRow.classList.add('open');
        firstRow.setAttribute('aria-expanded', 'true');
        body.classList.add('open');
        const activePanel = body.querySelector('.concept-tab-panel.active');
        if (activePanel) {
          renderNotesDiagrams(activePanel);
          renderNotesMath(activePanel);
        }
      }
    }
  }

  safeCreateIcons();

  // Scroll active chapter into view
  if (activeCard && !showLectureNote._initial) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => activeCard.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
  }
}

window.toggleLectureChapter = function(lecNum) {
  const card = document.getElementById(`lecture-card-${lecNum}`);
  if (!card) return;
  card.classList.toggle('open');
  card.querySelector('.lecture-chapter-header')?.setAttribute('aria-expanded', String(card.classList.contains('open')));
  if (card.classList.contains('open')) {
    requestAnimationFrame(() => {
      renderNotesDiagrams(card);
      renderNotesMath(card);
    });
  }
  safeCreateIcons();
};

window.toggleSyllabusTopic = function(conceptId, event) {
  if (event) event.stopPropagation();
  
  // Set this as the active focused concept
  activeFocusConceptId = conceptId;

  // Toggle open state on syllabus container, row, and body
  const containers = document.querySelectorAll('.syllabus-topic-container');
  containers.forEach(container => {
    const row = container.querySelector('.syllabus-topic-row');
    const cid = row ? row.getAttribute('data-concept-id') : null;
    container.classList.toggle('open', cid === conceptId);
    if (row) {
      row.classList.toggle('open', cid === conceptId);
      row.setAttribute('aria-expanded', String(cid === conceptId));
    }
    const body = container.querySelector('.syllabus-topic-body');
    if (body) body.classList.toggle('open', cid === conceptId);
  });

  const activeBody = document.getElementById(`topic-body-${conceptId}`);
  if (activeBody) {
    const activePanel = activeBody.querySelector('.concept-tab-panel.active') || activeBody;
    requestAnimationFrame(() => {
      renderNotesDiagrams(activePanel);
      renderNotesMath(activePanel);
    });
  }

  // Keep topic exploration in place; Reading Mode is an explicit choice.
};

window.toggleConceptSection = function(id) {
  // Backwards compatibility wrapper for verification harness
  const row = document.getElementById(`topic-row-${id}`);
  if (row) {
    // Just toggle normally without reading mode for test compatibility
    const body = document.getElementById(`topic-body-${id}`);
    if (body) {
      const isOpen = row.classList.toggle('open');
      body.classList.toggle('open', isOpen);
      if (isOpen) {
        const activePanel = body.querySelector('.concept-tab-panel.active');
        if (activePanel) {
          renderNotesDiagrams(activePanel);
          renderNotesMath(activePanel);
        }
        // Also render math in summary panel (for quick-revision formulas)
        const summaryPanel = body.querySelector('[id$="-summary"]');
        if (summaryPanel) renderNotesMath(summaryPanel);
      }
    }
  }
};

window.renderFocusPlayerHeader = function(conceptId) {
  const header = document.getElementById('focus-player-header');
  if (!header) return;

  const concept = ML_DB.find(c => c.id === conceptId);
  if (!concept) return;

  const currentIndex = ML_DB.findIndex(c => c.id === conceptId);
  const totalConcepts = ML_DB.length;

  const prevDisabled = currentIndex === 0 ? 'disabled' : '';
  const nextDisabled = currentIndex === totalConcepts - 1 ? 'disabled' : '';

  const body = document.getElementById(`topic-body-${conceptId}`);
  const activeBtn = body ? body.querySelector('.concept-tab-btn.active') : null;
  const activeTabName = activeBtn ? (activeBtn.dataset.tabName || 'guide') : 'guide';

  header.innerHTML = `
    <div class="player-nav-left">
      <button class="player-back-btn" aria-label="Back to syllabus" onclick="exitFocusMode()">
        <i data-lucide="arrow-left"></i>
        <span>Back to Syllabus</span>
      </button>
    </div>
    <div class="player-nav-middle">
      <button class="player-nav-arrow" aria-label="Previous topic" onclick="prevFocusTopic()" ${prevDisabled} title="Previous Topic">
        <i data-lucide="chevron-left"></i>
      </button>
      <div class="player-topic-info">
        <span class="player-topic-counter">Topic ${currentIndex + 1} of ${totalConcepts}</span>
        <h3 class="player-topic-title">${concept.name}</h3>
      </div>
      <button class="player-nav-arrow" aria-label="Next topic" onclick="nextFocusTopic()" ${nextDisabled} title="Next Topic">
        <i data-lucide="chevron-right"></i>
      </button>
    </div>
    <div class="player-nav-right">
      <div class="player-tabs-group">
        <button class="player-tab-btn ${activeTabName === 'guide' ? 'active' : ''}" aria-label="Study Guide" onclick="switchPlayerTab('${conceptId}', 'guide')">
          <i data-lucide="book-open"></i> <span>Study Guide</span>
        </button>
        <button class="player-tab-btn ${activeTabName === 'prof' ? 'active' : ''}" aria-label="Prof Notes" onclick="switchPlayerTab('${conceptId}', 'prof')">
          <i data-lucide="graduation-cap"></i> <span>Prof Notes</span>
        </button>
        <button class="player-tab-btn ${activeTabName === 'summary' ? 'active' : ''}" aria-label="Summary and Insights" onclick="switchPlayerTab('${conceptId}', 'summary')">
          <i data-lucide="list-checks"></i> <span>Summary & Insights</span>
        </button>
        <button class="player-tab-btn ${activeTabName === 'code' ? 'active' : ''}" aria-label="Code and Links" onclick="switchPlayerTab('${conceptId}', 'code')">
          <i data-lucide="code-xml"></i> <span>Code & Links</span>
        </button>
      </div>
    </div>
  `;
  safeCreateIcons();
};

window.switchToFocusConcept = function(conceptId) {
  const concept = ML_DB.find(c => c.id === conceptId);
  if (!concept) return;

  activeFocusConceptId = conceptId;

  const activeGroup = document.querySelector(`.notes-group-card[data-group-id="${getNoteGroup(concept.lectureNum).id}"]`);
  document.querySelectorAll('.notes-group-card').forEach(group => {
    group.classList.toggle('active-group', group === activeGroup);
    group.classList.toggle('open', group === activeGroup);
    group.querySelector('.notes-group-header')?.setAttribute('aria-expanded', String(group === activeGroup));
  });

  // Open the parent chapter card
  const chapters = document.querySelectorAll('.lecture-chapter-card');
  chapters.forEach(card => {
    const cardNum = parseInt(card.getAttribute('data-lecture-num'));
    if (cardNum === concept.lectureNum) {
      card.classList.add('open');
    } else {
      card.classList.remove('open');
    }
  });

  // Open this topic and collapse all other topics in this chapter
  const containers = document.querySelectorAll('.syllabus-topic-container');
  containers.forEach(container => {
    const row = container.querySelector('.syllabus-topic-row');
    const cid = row ? row.getAttribute('data-concept-id') : null;
    container.classList.toggle('open', cid === conceptId);
    if (row) {
      row.classList.toggle('open', cid === conceptId);
      row.setAttribute('aria-expanded', String(cid === conceptId));
    }
    const body = container.querySelector('.syllabus-topic-body');
    if (body) body.classList.toggle('open', cid === conceptId);
  });

  // Render diagrams/math for active tab
  const body = document.getElementById(`topic-body-${conceptId}`);
  if (body) {
    const activeBtn = body.querySelector('.concept-tab-btn.active');
    const tabName = activeBtn ? (activeBtn.dataset.tabName || 'guide') : 'guide';
    switchConceptTab(conceptId, tabName);
  }

  // Update header
  renderFocusPlayerHeader(conceptId);

  // Scroll active chapter/topic to top
  if (!showLectureNote._initial) {
    const scroller = getScroller();
    const target = scroller === window ? document.documentElement : scroller;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => target.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }
};

window.nextFocusTopic = function() {
  const currentIndex = ML_DB.findIndex(c => c.id === activeFocusConceptId);
  if (currentIndex < ML_DB.length - 1) {
    switchToFocusConcept(ML_DB[currentIndex + 1].id);
  }
};

window.prevFocusTopic = function() {
  const currentIndex = ML_DB.findIndex(c => c.id === activeFocusConceptId);
  if (currentIndex > 0) {
    switchToFocusConcept(ML_DB[currentIndex - 1].id);
  }
};

window.switchPlayerTab = function(conceptId, tabName) {
  switchConceptTab(conceptId, tabName);
  renderFocusPlayerHeader(conceptId);
};

window.exitFocusMode = function() {
  setReadingMode(false);
};

window.switchConceptTab = function(conceptId, tabName, event) {
  if (event) {
    event.stopPropagation();
  }
  const container = document.getElementById(`topic-body-${conceptId}`);
  if (!container) return;

  container.querySelectorAll('.concept-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
  } else {
    const targetBtn = container.querySelector(`.concept-tab-btn[data-tab-name="${tabName}"]`);
    if (targetBtn) targetBtn.classList.add('active');
  }

  container.querySelectorAll('.concept-tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  const targetPanel = document.getElementById(`concept-panel-${conceptId}-${tabName}`);
  if (targetPanel) {
    targetPanel.classList.add('active');
    if (tabName === 'prof' && !targetPanel.dataset.profRendered) {
      targetPanel.dataset.profRendered = '1';
      if (typeof PROF_NOTES !== 'undefined' && PROF_NOTES[conceptId]) {
        targetPanel.innerHTML = `<div class="full-notes-block"><div class="full-notes-content prof-notes-content markdown-body" data-prof-notes-id="${conceptId}">${renderMarkdownNotes(PROF_NOTES[conceptId])}</div></div>`;
        enhanceProfNotesDom(targetPanel);
      } else {
        targetPanel.innerHTML = `<p class="text-muted" style="padding: 20px 0; text-align: center;">No teacher notes available for this topic yet.</p>`;
      }
    }
    if (tabName === 'guide' || tabName === 'prof' || tabName === 'summary') {
      renderNotesDiagrams(targetPanel);
      renderNotesMath(targetPanel);
    }
  }
  safeCreateIcons();
};

window.copyCodeById = function(codeId, btn) {
  const el = document.getElementById(codeId);
  if (!el || !btn) return;
  const text = el.innerText;
  const original = btn.innerHTML;
  const doSet = (html) => { btn.classList.add('copied'); btn.innerHTML = html; safeCreateIcons(); };
  const doReset = () => { btn.classList.remove('copied'); btn.innerHTML = original; safeCreateIcons(); };
  clearTimeout(btn._copyTimer);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => { doSet(`<i data-lucide="check" style="width:12px;height:12px;"></i> Copied!`); btn._copyTimer = setTimeout(doReset, 2000); })
      .catch(() => { doSet(`<i data-lucide="x" style="width:12px;height:12px;"></i> Failed`); btn._copyTimer = setTimeout(doReset, 2000); });
  } else {
    const ta = Object.assign(document.createElement('textarea'), { value: text, style: 'position:fixed;opacity:0' });
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    doSet(`<i data-lucide="check" style="width:12px;height:12px;"></i> Copied!`);
    btn._copyTimer = setTimeout(doReset, 2000);
  }
};

// ─── 8. Decision Wizard ───────────────────────────────────────
function initWizard() {
  wizardRestartBtn.addEventListener('click', restartWizard);
  wizardBackBtn.addEventListener('click', handleWizardBack);
  renderWizardNode();
}

function renderWizardNode() {
  const node = ML_WIZARD_NODES[currentWizardNode];
  if (!node) return;

  const tipContainer = document.getElementById('wizard-tip');
  const tipText = document.getElementById('wizard-tip-text');
  if (node.tip) {
    tipText.innerText = node.tip;
    tipContainer.style.display = 'flex';
  } else {
    tipContainer.style.display = 'none';
  }

  let progress = 25;
  if (currentWizardNode === 'start') progress = 20;
  else if (['preprocess', 'representation', 'classification', 'sequence'].includes(currentWizardNode)) progress = 50;
  else if (['normalization', 'bow_or_tfidf'].includes(currentWizardNode)) progress = 75;
  else progress = 90;

  wizardProgressFill.style.width = `${progress}%`;
  wizardBackBtn.style.visibility = wizardHistory.length > 0 ? 'visible' : 'hidden';

  let optionsHtml = '';
  node.options.forEach(opt => {
    if (opt.next) {
      optionsHtml += `
        <button class="option-btn" onclick="advanceWizard('${opt.next}')">
          <span>${opt.text}</span>
          <i data-lucide="chevron-right"></i>
        </button>`;
    } else if (opt.result) {
      optionsHtml += `
        <button class="option-btn" onclick="showWizardResult('${opt.result}')">
          <span>${opt.text}</span>
          <i data-lucide="check"></i>
        </button>`;
    }
  });

  questionBox.innerHTML = `
    <h3 class="question-title">${node.question}</h3>
    <div class="options-list">${optionsHtml}</div>`;

  safeCreateIcons();
}

window.advanceWizard = function(nextNodeId) {
  wizardHistory.push(currentWizardNode);
  currentWizardNode = nextNodeId;
  renderWizardNode();
};

window.showWizardResult = function(conceptId) {
  const item = ML_DB.find(t => t.id === conceptId);
  if (!item) return;

  document.getElementById('wizard-tip').style.display = 'none';
  wizardProgressFill.style.width = '100%';

  questionBox.innerHTML = `
    <div class="result-box">
      <div class="result-icon">
        <i data-lucide="award"></i>
      </div>
      <h3>Recommended: ${item.name}</h3>
      <p>${item.intuition.split('\n')[0]}</p>

      <div class="integrity-container">
        <div class="integrity-header">
          <div class="integrity-title">
            <i data-lucide="shield-check" style="color:var(--success);width:18px;height:18px;"></i>
            <span>🧠 NLP Pipeline Integrity Check</span>
          </div>
          <span class="integrity-score-badge badge-score-secure" id="integrity-badge">100% SECURE</span>
        </div>
        <div class="integrity-meter-bg">
          <div class="integrity-meter-fill" id="integrity-meter-fill" style="width:100%;"></div>
        </div>
        <div class="diagnostic-quiz-section" id="diagnostic-quiz-section"></div>
      </div>

      <div style="text-align:left;width:100%;background:rgba(255,255,255,0.01);border:1px solid var(--border-color);border-radius:12px;padding:18px;margin-top:4px;">
        <h4 style="color:var(--warning);margin-bottom:10px;display:flex;align-items:center;gap:8px;font-size:0.88rem;text-transform:uppercase;letter-spacing:0.5px;">
          <i data-lucide="alert-triangle" style="width:14px;height:14px;"></i> Key Considerations
        </h4>
        <ul style="list-style:none;display:flex;flex-direction:column;gap:7px;">
          ${(item.bestPractices || []).map(bp => `
            <li style="position:relative;padding-left:18px;font-size:0.86rem;line-height:1.4;color:var(--text-muted);">
              <span style="position:absolute;left:0;color:var(--warning);">•</span>
              ${bp}
            </li>`).join('')}
        </ul>
      </div>

      <div style="display:flex;gap:10px;margin-top:8px;">
        <button class="btn btn-primary" onclick="openDrawer('${item.id}')">
          <i data-lucide="book-open"></i> Read Details & Code
        </button>
        <button class="btn btn-secondary" onclick="restartWizard()">
          <i data-lucide="rotate-ccw"></i> Try Again
        </button>
      </div>
    </div>`;

  renderDiagnosticQuiz(item.id);
  safeCreateIcons();
};

window.renderDiagnosticQuiz = function(conceptId) {
  const quizSection = document.getElementById('diagnostic-quiz-section');
  if (!quizSection) return;

  let questions = ML_DIAGNOSTIC_DB[conceptId] || ML_GENERAL_DIAGNOSTICS;
  activeDiagnosticQuestions = questions;
  activeDiagnosticAnswers = {};

  let html = '';
  questions.forEach((q, idx) => {
    const optionsHtml = q.options.map((opt, oi) => `
      <button class="diag-btn" id="diag-btn-${idx}-${oi}" onclick="selectDiagnosticAnswer('${conceptId}', ${idx}, ${oi})">
        ${opt.text}
      </button>`).join('');
    html += `
      <div class="diagnostic-item" id="diagnostic-item-${idx}">
        <div class="diagnostic-question-text">${idx + 1}. ${q.q}</div>
        <div class="diagnostic-options">${optionsHtml}</div>
        <div id="diag-feedback-${idx}" style="display:none;margin-top:8px;"></div>
      </div>`;
  });

  quizSection.innerHTML = html;
};

window.selectDiagnosticAnswer = function(conceptId, qIdx, optIdx) {
  if (activeDiagnosticAnswers[qIdx] !== undefined) return;
  activeDiagnosticAnswers[qIdx] = optIdx;

  const question = activeDiagnosticQuestions[qIdx];
  const selectedOpt = question.options[optIdx];

  question.options.forEach((opt, oi) => {
    const btn = document.getElementById(`diag-btn-${qIdx}-${oi}`);
    if (!btn) return;
    btn.disabled = true;
    if (oi === optIdx) {
      if (selectedOpt.isTrap) {
        btn.classList.add('selected-trap');
        btn.innerHTML += ` <i data-lucide="alert-triangle" style="width:12px;height:12px;margin-left:4px;"></i>`;
      } else {
        btn.classList.add('selected-yes');
        btn.innerHTML += ` <i data-lucide="check" style="width:12px;height:12px;margin-left:4px;"></i>`;
      }
    } else {
      btn.classList.add('selected-no');
    }
  });

  const feedbackEl = document.getElementById(`diag-feedback-${qIdx}`);
  if (feedbackEl) {
    let cardClass = 'feedback-safe', iconName = 'check-circle';
    if (selectedOpt.severity === 'danger') { cardClass = 'feedback-danger'; iconName = 'x-circle'; }
    else if (selectedOpt.severity === 'warning') { cardClass = 'feedback-warning'; iconName = 'alert-circle'; }

    feedbackEl.innerHTML = `
      <div class="diag-feedback-card ${cardClass}">
        <i data-lucide="${iconName}"></i>
        <div>${selectedOpt.feedback}</div>
      </div>`;
    feedbackEl.style.display = 'block';
  }

  updateIntegrityScore();
  safeCreateIcons();
};

function updateIntegrityScore() {
  const badge = document.getElementById('integrity-badge');
  const meterFill = document.getElementById('integrity-meter-fill');
  if (!badge || !meterFill) return;

  let traps = 0;
  Object.keys(activeDiagnosticAnswers).forEach(qIdx => {
    const opt = activeDiagnosticQuestions[qIdx].options[activeDiagnosticAnswers[qIdx]];
    if (opt && opt.isTrap) traps++;
  });

  const score = Math.max(10, 100 - traps * 30);
  meterFill.style.width = `${score}%`;

  if (score >= 90) {
    badge.innerText = `${score}% SECURE`;
    badge.className = 'integrity-score-badge badge-score-secure';
    meterFill.style.backgroundColor = 'var(--success)';
  } else if (score >= 60) {
    badge.innerText = `${score}% VULNERABLE`;
    badge.className = 'integrity-score-badge badge-score-warning';
    meterFill.style.backgroundColor = 'var(--warning)';
  } else {
    badge.innerText = `${score}% COMPROMISED`;
    badge.className = 'integrity-score-badge badge-score-danger';
    meterFill.style.backgroundColor = 'var(--danger)';
  }
}

function handleWizardBack() {
  if (wizardHistory.length > 0) {
    currentWizardNode = wizardHistory.pop();
    renderWizardNode();
  }
}

function restartWizard() {
  wizardHistory = [];
  currentWizardNode = 'start';
  renderWizardNode();
}

// ─── 9. Theme Toggle ─────────────────────────────────────────
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  const themeText = document.getElementById('theme-text');
  if (!btn) return;

  // Default is warm rose/cream (no class); espresso dark = body.dark-theme
  const saved = localStorage.getItem('ml-theme');
  if (saved === 'dark') {
    document.body.classList.add('dark-theme');
    updateThemeUI(true);
  } else {
    updateThemeUI(false);
  }

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('ml-theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
    resyncMermaidTheme(isDark);
  });

  function updateThemeUI(isDark) {
    const iconContainer = document.getElementById('theme-icon-container');
    if (!iconContainer) return;
    if (isDark) {
      iconContainer.innerHTML = `<i data-lucide="sun" id="theme-icon"></i>`;
      themeText.innerText = 'Light Mode';
    } else {
      iconContainer.innerHTML = `<i data-lucide="moon" id="theme-icon"></i>`;
      themeText.innerText = 'Dark Mode';
    }
    safeCreateIcons();
  }
}

// ─── Reading mode ─────────────────────────────────────────────
// Paper texture + serif type for comfortable long-form note reading.
// Persists across reloads; toggled from the sidebar or the "R" shortcut.
function setReadingMode(on) {
  if (on && activeTab !== 'lectures') goToTab('lectures');
  const container = document.querySelector('.app-container');
  const wasReading = document.body.classList.contains('reading-mode');
  if (on && !wasReading && container) {
    setReadingMode._wasSidebarHidden = container.classList.contains('sidebar-hidden');
  }
  document.body.classList.toggle('reading-mode', on);
  const txt = document.getElementById('reading-mode-text');
  if (txt) txt.innerText = on ? 'Reading: On' : 'Reading Mode';
  const btn = document.getElementById('reading-mode-btn');
  if (btn) btn.classList.toggle('active', on);
  localStorage.setItem('ml-reading-mode', on ? '1' : '0');

  // Automatically collapse sidebar for full-screen focus when reading mode is enabled
  if (container) {
    if (on) {
      setSidebarHidden(true);

      // Determine active focus concept — prefer the most recently interacted topic
      const openTopicRow = document.querySelector('.syllabus-topic-row.open');
      const conceptId = openTopicRow 
        ? openTopicRow.getAttribute('data-concept-id') 
        : (typeof activeFocusConceptId !== 'undefined' && activeFocusConceptId 
           ? activeFocusConceptId 
           : ML_DB[0].id);
      
      // Enter focused player mode
      switchToFocusConcept(conceptId);
    } else {
      // Exit player mode - clear header
      const header = document.getElementById('focus-player-header');
      if (header) header.innerHTML = '';

      if (typeof setReadingMode._wasSidebarHidden !== 'undefined') {
        setSidebarHidden(setReadingMode._wasSidebarHidden);
        delete setReadingMode._wasSidebarHidden;
      }
    }
  }
}

function initReadingMode() {
  const btn = document.getElementById('reading-mode-btn');
  setReadingMode(localStorage.getItem('ml-reading-mode') === '1');
  if (btn) btn.addEventListener('click', () => {
    setReadingMode(!document.body.classList.contains('reading-mode'));
    safeCreateIcons();
  });
}

// ─── Collapsible sidebar ──────────────────────────────────────
// Full slide-away for a distraction-free reading view. State persists.
function setSidebarHidden(hidden) {
  const container = document.querySelector('.app-container');
  if (!container) return;
  container.classList.toggle('sidebar-hidden', hidden);
  const showBtn = document.getElementById('sidebar-show-btn');
  if (showBtn) showBtn.classList.toggle('visible', hidden);
  localStorage.setItem('nlp-sidebar-hidden', hidden ? '1' : '0');
}

function initSidebarToggle() {
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const showBtn = document.getElementById('sidebar-show-btn');
  setSidebarHidden(localStorage.getItem('nlp-sidebar-hidden') === '1');
  if (collapseBtn) collapseBtn.addEventListener('click', () => setSidebarHidden(true));
  if (showBtn) showBtn.addEventListener('click', () => setSidebarHidden(false));
}

function toggleSidebar() {
  const container = document.querySelector('.app-container');
  if (container) setSidebarHidden(!container.classList.contains('sidebar-hidden'));
}

// ─── Scroll-to-top button ─────────────────────────────────────
function initScrollTop() {
  const btn = document.getElementById('scroll-top-btn');
  if (!btn) return;
  const onScroll = () => {
    const scroller = getScroller();
    const y = scroller === window ? window.scrollY : scroller.scrollTop;
    btn.classList.toggle('visible', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  if (mainContent) {
    mainContent.addEventListener('scroll', onScroll, { passive: true });
  }
  onScroll();
  btn.addEventListener('click', () => {
    const scroller = getScroller();
    const target = scroller === window ? document.documentElement : scroller;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
}

// ─── Global keyboard shortcuts ────────────────────────────────
function initKeyboardShortcuts() {
  window.addEventListener('keydown', e => {
    const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);

    // Focus search: "/" (when not typing) or Cmd/Ctrl+K (always)
    if ((e.key === '/' && !inField) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      if (activeTab !== 'dashboard') goToTab('dashboard');
      searchInput.focus();
      searchInput.select();
      return;
    }

    // Toggle sidebar: "[" (when not typing)
    if (e.key === '[' && !inField) {
      e.preventDefault();
      toggleSidebar();
      return;
    }

    // Toggle reading mode: "r" (when not typing)
    if (e.key.toLowerCase() === 'r' && !inField && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      setReadingMode(!document.body.classList.contains('reading-mode'));
      safeCreateIcons();
      return;
    }

    // Keyboard navigation while image zoom modal is open
    const activeZoom = document.querySelector('.img-zoom-modal.active');
    if (activeZoom && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      window.stepZoomImage(e.key === 'ArrowRight' ? 1 : -1);
      return;
    }

    if (e.key === 'Escape') {
      // Priority chain: zoom modal → drawer → dashboard search → notes search
      const zoom = document.querySelector('.img-zoom-modal.active');
      if (zoom) { zoom.classList.remove('active'); return; }
      if (drawer.classList.contains('active')) { closeDrawer(); return; }
      const searchBar = document.getElementById('search-bar');
      if (document.activeElement === searchInput && searchInput.value) {
        searchInput.value = '';
        searchQuery = '';
        if (searchBar) searchBar.classList.remove('has-value');
        renderTechniqueCards();
        return;
      }
      const notesInput = document.getElementById('notes-search-input');
      if (document.activeElement === notesInput && notesInput.value) {
        notesInput.value = '';
        filterConceptNotes('');
        filterLectureNav('');
        document.getElementById('notes-search-bar').classList.remove('has-value');
      }
    }
  });
}

// ─── Prof Notes Helpers: GitHub Python Highlighter, Copy Buttons, External Links & Figure Lightbox ──
const PROF_PY_KW = new Set([
  'import','from','as','def','class','return','if','elif','else','for','in','while',
  'with','try','except','finally','raise','pass','break','continue','lambda','yield',
  'True','False','None','and','or','not','is','global','nonlocal','assert','del'
]);

function highlightProfPython(raw) {
  const tokenRe = /(#[^\n]*|'''[\s\S]*?'''|\x22\x22\x22[\s\S]*?\x22\x22\x22|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = tokenRe.exec(raw)) !== null) {
    if (m.index > last) out += escapeHtml(raw.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('#')) {
      out += `<span class="py-com">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith("'") || tok.startsWith('"')) {
      out += `<span class="py-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="py-num">${escapeHtml(tok)}</span>`;
    } else if (PROF_PY_KW.has(tok)) {
      out += `<span class="py-kw">${escapeHtml(tok)}</span>`;
    } else if (raw[tokenRe.lastIndex] === '(') {
      out += `<span class="py-fn">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    last = tokenRe.lastIndex;
  }
  if (last < raw.length) out += escapeHtml(raw.slice(last));
  return out;
}

function enhanceProfNotesDom(root) {
  const scope = root || document;
  scope.querySelectorAll('.prof-notes-content a[href^="http"]').forEach(a => {
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });
  scope.querySelectorAll('.prof-notes-content pre').forEach(pre => {
    if (pre.dataset.enhanced) return;
    pre.dataset.enhanced = '1';
    const code = pre.querySelector('code');
    if (!code) return;
    const rawText = code.textContent || '';
    if (code.classList.contains('language-python')) {
      code.innerHTML = highlightProfPython(rawText);
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'note-code-copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(rawText).then(() => {
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
        }).catch(() => {});
      }
    });
    pre.appendChild(btn);
  });
}

window.zoomNoteFigure = function(imgEl) {
  if (!imgEl) return;
  const container = imgEl.closest('.prof-notes-content') || imgEl.closest('.full-notes-content') || document;
  const imgs = Array.from(container.querySelectorAll('.note-figure-img'));
  const startIdx = Math.max(0, imgs.indexOf(imgEl));
  window.zoomImage(imgEl.getAttribute('src'));
  if (imgs.length > 1) {
    zoomState.items = imgs.map((el, i) => ({
      src: el.getAttribute('src'),
      label: el.getAttribute('alt') || `Figure ${i + 1}`,
    }));
    zoomState.lectureNum = null;
    zoomState.index = startIdx;
    const modal = document.querySelector('.img-zoom-modal');
    const strip = modal && modal.querySelector('.img-zoom-strip');
    if (strip) {
      strip.innerHTML = zoomState.items
        .map(
          (it, idx) => `
            <button type="button" class="img-zoom-thumb" aria-label="View figure ${idx + 1}" onclick="event.stopPropagation(); goToZoomImage(${idx})">
              <img src="${it.src}" alt="Figure ${idx + 1}" loading="lazy">
            </button>`
        )
        .join('');
    }
    updateZoomView();
  }
};
