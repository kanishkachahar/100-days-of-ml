import fs from 'node:fs';
import vm from 'node:vm';

const API_KEY = process.env.DEEPSEEK_API_KEY;
if (!API_KEY) throw new Error('Set DEEPSEEK_API_KEY in the environment.');

const args = process.argv.slice(2);
const outputPath = args.find(arg => arg.startsWith('--output='))?.slice(9) || 'revision_cards.json';
const idArg = args.find(arg => arg.startsWith('--ids='))?.slice(6);
const wantedIds = idArg ? new Set(idArg.split(',').filter(Boolean)) : null;

function loadGlobal(file, assignment) {
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${fs.readFileSync(file, 'utf8')};globalThis.value=${assignment};`, context);
  return context.value;
}

const db = loadGlobal('ml_data.js', 'ML_DB');
const lectures = loadGlobal('ml_data.js', 'LECTURES');
const videoIdByLecture = new Map(lectures.map(lecture => [lecture.num, lecture.videoId]));
const notes = loadGlobal('ml_notes.js', 'ML_NOTES');
const selected = db.filter(item => !wantedIds || wantedIds.has(item.id));
if (!selected.length) throw new Error('No matching topics.');

const system = `You create concise revision cards for a machine-learning learner who already completed the lecture.
Use both supplied sources: lecture notes preserve the organized explanation; the YouTube transcript preserves the lecture flow and examples. Treat captions as rough and correct obvious garbles using the notes and domain knowledge. Correct the existing card when it is generic or mismatched.
Do not invent claims, APIs, formulas, or code that are not supported by the notes.
Return only valid JSON. Keep the answer compact and practical.

Required JSON shape:
{
  "summary": "2-4 sentence revision summary",
  "subtopics": ["3-6 specific concepts"],
  "advantages": ["2-4 when/why it helps"],
  "disadvantages": ["2-4 limitations or tradeoffs"],
  "bestPractices": ["2-5 practical rules"],
  "code": "minimal correct Python code, or an empty string if code is not central",
  "keyFormulas": ["formula strings, empty when not applicable"],
  "recallQuestions": [{"question": "...", "answer": "..."}]
}

Code rules: use the correct estimator for the named topic, keep imports included, avoid undefined data-preparation code unless it is clearly a placeholder, and never substitute a nearby algorithm. Recall questions must test the actual lecture rather than generic ML knowledge.`;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const validCard = card => card && typeof card.summary === 'string' && card.summary.length > 80 &&
  Array.isArray(card.subtopics) && card.subtopics.length >= 3 &&
  Array.isArray(card.advantages) && Array.isArray(card.disadvantages) &&
  Array.isArray(card.bestPractices) && typeof card.code === 'string' &&
  Array.isArray(card.keyFormulas) && Array.isArray(card.recallQuestions) && card.recallQuestions.length >= 3;

async function generate(item) {
  const payload = {
    topic: { id: item.id, name: item.name, lectureNum: item.lectureNum },
    existingCard: {
      subtopics: item.subtopics,
      intuition: item.intuition,
      advantages: item.advantages,
      disadvantages: item.disadvantages,
      bestPractices: item.bestPractices,
      code: item.code,
    },
    lectureNotes: notes[item.id] || '',
    youtubeTranscript: (() => {
      const videoId = videoIdByLecture.get(item.lectureNum);
      const file = videoId ? `/private/tmp/yt-repair/clean/${videoId}.txt` : '';
      return file && fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    })(),
  };
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
        body: JSON.stringify({
          model: 'deepseek-v4-flash',
          messages: [{ role: 'system', content: system }, { role: 'user', content: JSON.stringify(payload) }],
          response_format: { type: 'json_object' },
          max_tokens: 1400,
          thinking: { type: 'disabled' },
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);
      const body = await response.json();
      const raw = body.choices?.[0]?.message?.content || '';
      const parsed = JSON.parse(raw.replace(/^```json\s*|\s*```$/g, '').trim());
      if (!validCard(parsed)) throw new Error('DeepSeek returned an incomplete revision card');
      return {
        ...parsed,
        id: item.id,
        name: item.name,
        lectureNum: item.lectureNum,
      };
    } catch (error) {
      if (attempt === 2) throw error;
      await sleep(1000);
    }
  }
}

const results = {};
let cursor = 0;
const workers = Array.from({ length: Math.min(5, selected.length) }, async () => {
  while (cursor < selected.length) {
    const item = selected[cursor++];
    process.stderr.write(`Generating ${item.lectureNum}: ${item.name}\n`);
    results[item.id] = await generate(item);
  }
});
await Promise.all(workers);

fs.writeFileSync(outputPath, `${JSON.stringify(results, null, 2)}\n`);
console.log(`Wrote ${Object.keys(results).length} revision cards to ${outputPath}`);
