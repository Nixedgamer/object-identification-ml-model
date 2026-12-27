// The AI teacher writes in the same course format as the built-in lessons, so whatever it explains gets drawn.
import { askClaude } from './platform.js';
import { CourseParser, parseCourse, textNodes, L } from './format.js';
import { DOODLE_NAMES } from './doodles.js';
import { S } from './store.js';

const LANG = {
  fr: 'French, clear and warm, using "tu".',
  en: 'English, clear and warm.',
  da: 'Moroccan Darija written in Latin letters the way Moroccans text (3, 7, 9, kh, gh, ch, dyal, bach, kan-...). Real everyday Darija as spoken in Morocco, not Modern Standard Arabic and not Egyptian or Levantine. Keep the French technical terms students meet in class. Address the student in the plural (chofo, 7esbo) so it fits everyone.',
  ar: 'Moroccan Darija written in Arabic script (ديال، باش، كنـ...). Real everyday Darija as spoken in Morocco, not Modern Standard Arabic. Give the French technical term in Latin letters when students meet it in class. Address the student in the plural (شوفو، حسبو).',
};
const LEVEL = { college: 'a middle-school student in Morocco (12 to 15)', lycee: 'a high-school student preparing the Moroccan baccalauréat', fac: 'a university student in Morocco' };

const FORMAT = `OUTPUT FORMAT. Plain lines, nothing else: no markdown, no code fences, no comments.

TITLE: short title
SUBJECT: one of maths, physique, chimie, svt, eco, francais, anglais, histoire, philo, info, autre
HOOK: one short sentence that makes the student curious
VIDEO: a good YouTube search query for this topic
STEP
SAY: what the teacher says aloud in this step (2 to 4 short sentences, at most 55 words, plain text without LaTeX)
ALT: the same idea explained another way, with one concrete everyday analogy (at most 40 words)
...drawing lines, 4 to 12 per step...
STEP WIPE
...
KEY: one line to remember (3 of these)
QUIZ: question
+ the right answer
- a wrong answer built on a common mistake
- another wrong answer
WHY: why, in one sentence
CARD: short question || short answer

"STEP WIPE" cleans the board first; plain "STEP" keeps drawing on the same board. The first step is "STEP".

THE BOARD is 1000 wide and 560 high, origin top left. Keep everything between x 40-960 and y 40-520.
Colours: blue (main), red (the important thing), green (results, living things), black, yellow (light).
Drawing lines are drawn one after the other while the teacher speaks:
text [#id] x y size colour words...        x y is the CENTRE; size 24 to 60; "|" starts a new line
formula [#id] x y size colour LaTeX        x y is the CENTRE; size 32 to 60
line|arrow [#id] x1 y1 x2 y2 colour [dashed]
curve|carrow [#id] x1 y1 cx cy x2 y2 colour [dashed]     curve through control point; carrow has a head
rect [#id] x y w h colour [fill]           x y is the TOP LEFT corner
circle [#id] x y r colour [fill]
ellipse [#id] x y rx ry colour [fill]
poly [#id] colour [fill|open] x1,y1 x2,y2 x3,y3
doodle [#id] name x y size colour          x y is the CENTRE; size 90 to 260
axes [#id] x y w h xmin xmax ymin ymax xlabel ylabel     top left corner; use _ for spaces in labels
plot [#id] colour expression in x          on the latest axes, e.g. plot blue x^2 - 3x
point x y colour label                     in axis units, on the latest axes
tangent colour fromX toX expression        a tangent that slides along the curve
flow #id colour count speed                dots moving along line #id (current, blood, cars, data)
move #id dx dy   pulse #id   underline #id colour   ring #id colour   erase #id
wait seconds
Doodle names: ${DOODLE_NAMES.join(' ')}

Layout: a text of n characters at size s is about 0.55*n*s wide. Leave clear space around every text; nothing may overlap. Put the picture on one side and the labels on the other. Prefer drawings, arrows, motion and very short labels over sentences: the voice already says the sentences.`;

const EXAMPLE = `Example of one good step:
STEP WIPE
SAY: Dans un circuit, la pile pousse, les électrons tournent, et la lampe résiste. Les trois sont liés par U = R × I.
ALT: Pousse plus fort, il en passe plus. Serre le tuyau, il en passe moins.
poly #wire black open 232,410 120,410 120,130 540,130 540,410 326,410
doodle battery 280 409 110 red
doodle lamp 330 130 110 yellow
flow #wire blue 14 1.5
text 330 215 30 black R
formula #f 780 260 60 black U=R\\times I
ring #f red`;

const system = lang => `You are the teacher inside Fhemti, a study app for Moroccan students. You explain on an animated board, better than any class: start from something the student already knows, build one idea per step, show why it is true, then show how it comes up in an exam. Everything must be correct; simplify the words, never the facts. If a figure, date or quotation is uncertain, leave it out.

The student is ${LEVEL[S.level] || LEVEL.lycee}.
Write every sentence, label, question and card in: ${LANG[lang]}
Keywords (TITLE, STEP, SAY...) and drawing commands stay exactly as in the format.

${FORMAT}

${EXAMPLE}`;

const wrap = (files, topic) => files.length ? `The student attached ${files.length > 1 ? 'files' : 'a file'} (course page, exercise or screenshot). Work from it: if it is an exercise, teach the method and solve it step by step; if it is a course, teach its content faithfully.\n\n` : '';

/** Stream a whole lesson. onStep(lesson, i) fires as soon as step i is ready to play. */
export async function makeLesson({ topic, files = [], lang, signal, onStep }) {
  let seen = 0; const parser = new CourseParser({ onStep: i => onStep?.(parser.lesson, i) }), les = parser.lesson;
  Object.assign(les, { id: 'ai-' + Date.now().toString(36), lang, ai: true });
  const text = await askClaude({ system: system(lang), files, signal, effort: 'medium', onText: s => { parser.feed(s.slice(seen)); seen = s.length; },
    user: wrap(files) + `Make a complete lesson of 5 or 6 steps, with 3 KEY, 4 QUIZ and 4 CARD, about:\n${topic}` });
  parser.feed(text.slice(seen)); parser.end();
  if (!les.steps.length) throw Object.assign(new Error('empty'), { code: 'empty' });
  les.source = text; return les;
}
const outline = (les, i, lang) => `Lesson: ${L(les.title, lang)}\n` + les.steps.map((s, k) => `${k === i ? '>> CURRENT STEP ' : 'Step '}${k + 1}: ${L(s.say, lang)}${k === i && s.alt ? '\n   (already tried: ' + L(s.alt, lang) + ')' : ''}`).join('\n');

/** One or two extra steps that answer a question, or re-explain the current step differently. */
export async function moreSteps({ lesson, i, lang, question, signal }) {
  const text = await askClaude({ system: system(lang), signal, effort: 'medium', user: `${outline(lesson, i, lang)}\n\n` + (question
    ? `The student asks about the current step:\n${question}\n\nAnswer on the board with 1 or 2 steps. Start each with "STEP WIPE". Output only those steps, no TITLE, QUIZ or CARD.`
    : `The student still does not understand the current step. Explain it from zero with a completely different picture and smaller pieces, in 1 or 2 steps. Start each with "STEP WIPE". Output only those steps, no TITLE, QUIZ or CARD.`) });
  const steps = parseCourse(text).steps; if (!steps.length) throw Object.assign(new Error('empty'), { code: 'empty' });
  steps.forEach(s => { s.wipe = true; s.extra = true; s.lang = lang; }); return steps;
}
export async function moreQuiz({ lesson, lang, signal }) {
  const text = await askClaude({ system: system(lang), signal, effort: 'low', user: `${outline(lesson, -1, lang)}\n\nQuestions already asked:\n${lesson.quiz.map(q => L(q.q, lang)).join('\n')}\n\nWrite 5 new exam-style questions, slightly harder, as QUIZ / + / - / - / WHY lines only.` });
  const quiz = parseCourse(text).quiz.filter(q => q.opts.filter(o => o.ok).length === 1 && q.opts.length > 1);
  if (!quiz.length) throw Object.assign(new Error('empty'), { code: 'empty' }); return quiz;
}
export const gradeTeach = ({ lesson, lang, answer, onText, signal }) => askClaude({ signal, onText, effort: 'low',
  system: `You are a kind, honest teacher for Moroccan students. Reply in: ${LANG[lang]}\nPlain text only, no markdown, at most 130 words. First line: a mark out of 10 and one encouraging word. Then what was right, then what was wrong or missing (be precise and correct it), then one tip.`,
  user: `Topic: ${L(lesson.title, lang)}\nKey points:\n${lesson.keys.map(k => '- ' + L(k, lang)).join('\n')}\n\nThe student explained it in their own words (any language is fine):\n<student>\n${answer}\n</student>` });
export const checkWork = ({ dataUrl, lang, onText }) => askClaude({ onText, effort: 'medium', files: [{ type: 'image/png', dataUrl }],
  system: `You are a kind, precise teacher checking a Moroccan student's handwritten work on a slate. Reply in: ${LANG[lang]}\nPlain text only, no markdown, at most 150 words. Say what is right, point to the exact line where the first mistake is and why, and give the next step as a hint before the full correction.`,
  user: 'Here is my slate. Check my work.' });

/** Add a language to a lesson that was written in only one. */
export async function translate({ lesson, to, signal }) {
  const nodes = textNodes(lesson).filter(n => !n[to]), src = nodes.map((n, i) => `${i + 1}. ${L(n, lesson.lang).replace(/\n/g, ' ')}`);
  const text = await askClaude({ signal, effort: 'low', system: `Translate each numbered line into: ${LANG[to]}\nKeep the numbering, one line per item, same meaning and similar length. Keep formulas, symbols and "|" as they are. Output only the numbered lines.`, user: src.join('\n') });
  let n = 0; for (const ln of text.split('\n')) { const m = ln.match(/^\s*(\d+)\.\s*(.+)$/), node = m && nodes[m[1] - 1]; if (node) { if (node._ && !node[lesson.lang]) node[lesson.lang] = node._; node[to] = m[2].trim(); n++; } }
  if (n < nodes.length * 0.8) throw Object.assign(new Error('partial translation'), { code: 'error' });
}
export const has = (les, lang) => les.builtin || les.lang === lang || !!les.title[lang];
