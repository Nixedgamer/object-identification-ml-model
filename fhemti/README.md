# Fhemti ? (فهمتي؟)

A study app that explains on an animated board, in French, English, Darija (latin letters) and الدارجة.

It is one interface (`app/`) with two homes:

| | Desktop app (`electron/`) | Web edition |
|---|---|---|
| 8 lessons, quizzes, cards, taxi game, tips, exam plan, slate | yes, offline | yes |
| AI teacher for any topic, photo or exercise | with your own Claude API key | through claude.ai, no key |
| Tunnel mode | in front of every other window | browser full screen |
| Capture the screen, draw over the screen, pop-out lesson, video window, PDF sheets | yes | no |

## Run

```
cd fhemti
npm install
npm start
```

Node 22 or later. `npm test` checks the lessons, review dates, exam plans and translations.

## Make the app to install

```
npm run package:win      # dist/Fhemti-windows-x64.zip, unzip and open Fhemti.exe
npm run package:mac      # dist/Fhemti-mac-arm64.zip (add x64 for Intel: node build/package.mjs darwin x64)
npm run package:linux    # dist/Fhemti-linux-x64.tar.gz
```

The packages are not code-signed, so Windows and macOS show a warning the first time.
macOS may refuse to open an unsigned app that came from the internet: build it on the Mac itself.

## AI teacher (desktop app)

Paste a Claude API key in Settings. It is encrypted with the system keychain, stays on the computer and is only sent to Anthropic.
For development, the app also picks up the usual credentials:

```
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

The default model is Claude Opus 5.6, which needs an account with 30-day data retention; Sonnet and Haiku can be chosen in Settings.
If a safety filter declines a request, the API may answer with another Claude model (`fallbacks: "default"` in `electron/main.cjs`).

## Keys

| | |
|---|---|
| Space, ← → | play or pause, previous and next step |
| ? | "Ma fhemtch!" (explain it another way) |
| 1 to 4 | answer a quiz, grade a card |
| Ctrl+Alt+E | capture part of the screen and have it explained |
| Ctrl+Alt+D | draw over the screen |
| Ctrl+Alt+F | open Fhemti |
| Esc for 2 seconds | leave the tunnel |

## Write a lesson

Lessons are plain text in `app/js/lessons/`. The AI teacher writes the same format. Text comes in four variants separated by ` ~ ` (French ~ English ~ Darija ~ الدارجة).

```
ID: ohm
SUBJECT: physique
TITLE: La loi d'Ohm ~ Ohm's law ~ La loi d'Ohm ~ قانون أوم
STEP
SAY: what the voice says
ALT: the same idea, another way
rect 120 130 420 280 black
doodle lamp 330 130 110 yellow
formula #f 780 260 60 black U=R\times I
ring #f red
KEY: ...
QUIZ: ...
+ right answer
- wrong answer
WHY: ...
CARD: question || answer
```

The board is 1000 × 560. `app/js/format.js` lists every drawing command and `test/boards.html` shows all boards at once
(`python3 -m http.server`, then `/test/boards.html?lang=fr`).

## Third-party parts

Fonts Playwrite, Playpen Sans, Readex Pro and Aref Ruqaa (SIL OFL, `app/fonts/LICENSES.txt`); KaTeX (MIT); Electron (MIT); Anthropic SDK (Apache 2.0).
