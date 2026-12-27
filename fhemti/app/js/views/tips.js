import { h, put, btn, icon } from '../ui.js';
import { t, getLang } from '../i18n.js';
import { l10n, L, parseOp } from '../format.js';
import { Board } from '../board.js';
import katex from '../../vendor/katex/katex.mjs';

const RAW = String.raw`
# brain cards
Se tester, pas relire ~ Test yourself, don't reread ~ Jerbo rasskom, machi ghir t3awdo l-9raya ~ جربو راسكم، ماشي غير تعاودو القراية
Relire donne l'impression de savoir. Fermer le cahier et chercher la réponse, c'est ça qui la fixe. Dans une étude célèbre, une semaine après, ceux qui s'étaient testés se souvenaient de 61 % du texte, contre 40 % pour ceux qui l'avaient relu (Roediger et Karpicke, 2006). ~ Rereading feels like knowing. Closing the notebook and hunting for the answer is what makes it stick. In a famous study, a week later, students who tested themselves remembered 61% of a text, against 40% for those who reread it (Roediger and Karpicke, 2006). ~ L-9raya merra khra kat-3tikom ghir l-i7sas belli 3arfin. Seddo l-kennach w 9elbo 3la l-jawab: hada howa li kaythebbet. F wa7ed d-dirasa mechhoura, mn be3d simana, li jerbo rasshom b9aw 3a9lin 3la 61 %, w li ghir 3awdo 9raw 40 % (Roediger w Karpicke, 2006). ~ القراية مرة أخرى كتعطيكم غير الإحساس بلي عارفين. سدو الكناش وقلبو على الجواب: هادا هو اللي كيثبت. فواحد الدراسة مشهورة، من بعد سيمانة، اللي جربو راسهم بقاو عاقلين على 61 %، واللي غير عاودو القراية 40 % (Roediger و Karpicke، 2006).
Lis une page, puis ferme-la. ~ Read a page, then close it. ~ 9raw safe7a, w sedduha. ~ قراو صفحة، وسدوها.
Écris tout ce dont tu te souviens, sans tricher. ~ Write down everything you remember, no peeking. ~ Ketbo ga3 dakchi li 39eltou 3lih, bla ghech. ~ كتبو گاع داكشي اللي عقلتو عليه، بلا غش.
Rouvre, complète en rouge : le rouge, c'est ton vrai programme. ~ Open it again and fill the gaps in red: the red is what you really need to study. ~ 7ello, w kemmlo b l-7mer: l-7mer howa li khasskom t9raw. ~ حلو، وكملو بالحمر: الحمر هو اللي خاصكم تقراو.
text 270 60 34 black relire ~ rereading ~ 3awd 9ra ~ عاود قرا
rect 200 260 140 200 black fill
text 270 230 40 black 40 %
text 700 60 34 green se tester ~ testing ~ jerreb rassek ~ جرب راسك
rect #r 630 155 140 305 green fill
text 700 125 44 green 61 %
line 120 462 860 462 black
doodle star 880 200 110 yellow
# calendar cards
Revoir juste avant d'oublier ~ Review just before you forget ~ Raje3 9bel ma tnsa ~ راجعو قبل ما تنساو
Quatre petites révisions espacées battent une longue nuit. À chaque retour, l'oubli ralentit. Fhemti calcule les dates pour toi dans « Réviser » et dans le plan d'examen. ~ Four short, spaced reviews beat one long night. Each time you come back, forgetting slows down. Fhemti works out the dates for you in Review and in the exam plan. ~ 4 mouraja3at 9sar mferr9in 7sen mn lila twila. Kol merra kat-rej3o, n-nesyan kayt9el. Fhemti kay7seb likom t-tawarikh f "Raje3" w f le plan. ~ 4 مراجعات قصار مفرقين حسن من ليلة طويلة. كل مرة كترجعو، النسيان كيتقال. فهمتي كيحسب ليكم التواريخ ف "راجع" وفالبرنامج.
Apprends aujourd'hui. ~ Learn it today. ~ 9raw lyoum. ~ قراو اليوم.
Reviens à J+1, J+3, J+7, J+14 : 5 minutes suffisent. ~ Come back after 1, 3, 7 and 14 days: 5 minutes is enough. ~ Rej3o mn be3d 1, 3, 7 w 14 yom: 5 d9aye9 kafya. ~ رجعو من بعد 1، 3، 7 و 14 يوم: 5 دقايق كافية.
C'est facile ? Espace plus. Oublié ? Rapproche. ~ Easy? Space it out more. Forgotten? Bring it closer. ~ Sahla? Be3do. Nsitou? 9erbo. ~ ساهلة؟ بعدو. نسيتو؟ قربو.
axes 100 60 780 400 0 15 0 100 jours %
curve 100 60 140 330 152 330 red
line 152 330 152 80 green
curve 152 80 210 280 256 270 red
line 256 270 256 75 green
curve 256 75 360 220 464 210 red
line 464 210 464 70 green
curve 464 70 640 150 870 150 blue
text 700 220 32 green + 1, 3, 7, 14
# teacher home
Expliquer à un enfant de 10 ans ~ Explain it to a 10-year-old ~ Cher7oh l wa7ed 3endo 10 snin ~ شرحوه لواحد عندو 10 سنين
La méthode Feynman : si tu bloques en expliquant simplement, tu viens de trouver exactement ce que tu n'as pas compris. L'onglet « Explique-le » de chaque leçon est fait pour ça. ~ The Feynman method: if you get stuck explaining it simply, you've found exactly what you haven't understood. The "Teach it" tab in every lesson is made for this. ~ La méthode Feynman: ila 7seltou f ch-cher7, l9itou b ddebt chno ma fhemtouch. L'onglet "Cher7oh ntoma" f kol ders mesnou3 l hadchi. ~ طريقة فاينمان: إلا حصلتو فالشرح، لقيتو بالضبط شنو ما فهمتوش. "شرحوه نتوما" فكل درس مصنوع لهادشي.
Explique à voix haute, sans mots compliqués. ~ Explain out loud, no fancy words. ~ Cher7o b sowt 3ali, bla kelmat s3ab. ~ شرحو بصوت عالي، بلا كلمات صعاب.
Note l'endroit exact où tu hésites. ~ Note the exact spot where you hesitate. ~ 3elmo 3la l-blassa fin we7eltou. ~ علمو على البلاصة فين وحلتو.
Retourne au cours pour ce point seulement, puis recommence. ~ Go back to the course for that point only, then start again. ~ Rej3o l le cours ghir l dik n-no9ta, w 3awdo. ~ رجعو للدرس غير لديك النقطة، وعاودو.
doodle teacher 260 270 260 blue
doodle person 640 330 160 black
carrow 380 190 500 110 600 230 green
doodle question 800 200 120 red
# phone tunnel
25 minutes dans le tunnel ~ 25 minutes in the tunnel ~ 25 d9i9a f tunnel ~ 25 دقيقة فالنفق
Le plus dur, c'est de commencer, et la notification qui casse tout. Une seule tâche, un minuteur, le téléphone dans une autre pièce. Le mode tunnel de Fhemti prend tout l'écran et lance le chrono. ~ The hard parts are starting, and the notification that ruins everything. One task, one timer, phone in another room. Fhemti's tunnel mode takes the whole screen and starts the clock. ~ Li s3iba hiya l-bdaya, w la notification li kat-kherbe9 koulchi. 7aja we7da, chrono wa7ed, t-tilifoun f bit akhor. Mode tunnel dyal Fhemti kayakhod l'écran kamel w kaybda l-7sab. ~ اللي صعيبة هي البداية، والنوتيفيكاسيون اللي كتخربق كلشي. حاجة وحدة، كرونو واحد، التيليفون فبيت آخر. وضع النفق ديال فهمتي كياخد الشاشة كاملة وكيبدا الحساب.
Écris l'objectif : « exercice 3 », pas « maths ». ~ Write the goal: "exercise 3", not "maths". ~ Ketbo l-hadaf: "exercice 3", machi "maths". ~ كتبو الهدف: "تمرين 3"، ماشي "رياضيات".
25 minutes, téléphone loin, un seul onglet. ~ 25 minutes, phone away, one tab. ~ 25 d9i9a, t-tilifoun b3id, onglet wa7ed. ~ 25 دقيقة، التيليفون بعيد، حاجة وحدة محلولة.
5 minutes debout. Après 4 tours, une vraie pause. ~ 5 minutes on your feet. After 4 rounds, a real break. ~ 5 d9aye9 wa9fin. Mn be3d 4 dyal l-merrat, ra7a dyal bessa7. ~ 5 دقايق واقفين. من بعد 4 مرات، راحة ديال بصح.
doodle clock 250 260 230 blue
text 250 440 44 blue 25 min
arrow 400 260 560 260 black
doodle glass 680 260 170 green
text 680 440 44 green 5 min
doodle phone 880 150 110 red
line 830 90 930 210 red
# gear taxi
Mélanger les exercices ~ Mix your exercises ~ Khelto les exercices ~ خلطو التمارين
Dix fois le même exercice, c'est confortable… et trompeur : le jour J, personne ne te dit quel chapitre c'est. Dans une étude en maths, les élèves qui mélangeaient ont eu 63 % au test, contre 20 % pour les autres (Rohrer et Taylor, 2007). ~ Ten of the same exercise feels comfortable… and it's misleading: on exam day nobody tells you which chapter it is. In a maths study, students who mixed scored 63% on the test, against 20% for the others (Rohrer and Taylor, 2007). ~ 10 merrat nefs l'exercice, sahla… walakin kat-kdeb 3likom: nhar l'examen 7ta wa7ed ma ghadi ygol likom ina chapitre. F wa7ed d-dirasa f les maths, li khelto jabo 63 %, w l-khrin 20 % (Rohrer w Taylor, 2007). ~ 10 مرات نفس التمرين، ساهلة… ولكن كتكدب عليكم: نهار الامتحان حتى واحد ما غادي يقول ليكم أينا فصل. فواحد الدراسة فالرياضيات، اللي خلطو جابو 63 %، والآخرين 20 % (Rohrer و Taylor، 2007).
Prends 3 chapitres, 2 exercices de chacun. ~ Take 3 chapters, 2 exercises from each. ~ Khodo 3 chapitres, joj exercices mn kol wa7ed. ~ خدو 3 فصول، جوج تمارين من كل واحد.
Mélange l'ordre avant de commencer. ~ Shuffle the order before you start. ~ Khelto t-tertib 9bel ma tbdaw. ~ خلطو الترتيب قبل ما تبداو.
Avant de calculer, dis quelle méthode il faut, et pourquoi. ~ Before computing, say which method fits, and why. ~ 9bel ma t7esbo, golo ina méthode w 3lach. ~ قبل ما تحسبو، گولو أينا طريقة وعلاش.
text 500 60 34 red A A A   B B B   C C C
line 300 60 700 60 red
circle 200 260 50 blue fill
rect 300 210 100 100 green fill
poly red fill 500,205 560,310 440,310
rect 600 210 100 100 green fill
circle 800 260 50 blue fill
text #m 500 420 40 green A C B · B A C · C B A
ring #m green
# star slate
Le palais de la mémoire ~ The memory palace ~ 9sser d-dakira ~ قصر الذاكرة
Ton cerveau oublie les listes, mais il connaît ta maison par cœur. Pose chaque chose à retenir dans une pièce, avec une image absurde. Pour réciter, il suffit de te promener. ~ Your brain forgets lists but knows your home by heart. Put each thing to remember in a room, with a silly picture. To recite, just take a walk. ~ Mokhkom kaynsa les listes, walakin 7afed d-dar. 7etto kol 7aja f bit, b tswira d7k. Bach t-stadherou, ghir tmechaw f d-dar. ~ مخكم كينسى الليستات، ولكن حافظ الدار. حطو كل حاجة فبيت، بتصويرة كضحك. باش تستظهرو، غير تمشاو فالدار.
Choisis un trajet : porte, salon, cuisine, terrasse. ~ Pick a route: door, living room, kitchen, roof. ~ Khtaro tri9: l-bab, s-salon, l-kouzina, s-ste7. ~ ختارو طريق: الباب، الصالون، الكوزينة، السطح.
Une idée par endroit, énorme, drôle, qui bouge. ~ One idea per place: huge, funny, moving. ~ Fikra we7da f kol blassa, kbira, katde7ek, kat-t7errek. ~ فكرة وحدة فكل بلاصة، كبيرة، كتضحك، كتتحرك.
Refais le chemin les yeux fermés, dans les deux sens. ~ Walk it with eyes closed, both ways. ~ 3awdo t-tri9 b 3inin mesdoudin, b joj l-jihat. ~ عاودو الطريق بعينين مسدودين، بجوج الجهات.
doodle door 150 270 170 blue
arrow 245 270 310 270 black
doodle house 410 270 190 red
arrow 520 270 585 270 black
doodle teapot 680 270 160 green
arrow 770 270 830 270 black
doodle sun 900 270 120 yellow
text 500 450 32 black 1 → 2 → 3 → 4
# bed plan
Dormir, c'est réviser ~ Sleeping is studying ~ N-n3as 7ta howa 9raya ~ النعاس حتى هو قراية
Pendant la nuit, le cerveau trie et range ce que tu as appris. Une nuit blanche vole la mémoire du lendemain. Revois 10 minutes avant de dormir, puis laisse la nuit travailler. ~ Overnight, your brain sorts and files what you learned. An all-nighter steals tomorrow's memory. Review for 10 minutes before bed, then let the night do the work. ~ F l-lil, l-mokh kay-retteb dakchi li 9ritou. Lila bla n3as kat-sre9 likom d-dakira dyal ghedda. Raj3o 10 d9aye9 9bel n-n3as, w khelliw l-lil ykhdem. ~ فالليل، المخ كيرتب داكشي اللي قريتو. ليلة بلا نعاس كتسرق ليكم الذاكرة ديال غدا. راجعو 10 دقايق قبل النعاس، وخليو الليل يخدم.
Le plus dur en premier, quand tu es frais. ~ Hardest thing first, while you're fresh. ~ S-s3ib howa l-lewwel, melli ntoma fay9in. ~ الصعيب هو اللول، ملي نتوما فايقين.
10 minutes de cartes avant de dormir, écran éteint ensuite. ~ 10 minutes of cards before bed, then screens off. ~ 10 d9aye9 dyal les cartes 9bel n-n3as, w tfiw l'écran. ~ 10 دقايق ديال البطاقات قبل النعاس، وطفيو الشاشة.
La veille de l'examen : fiches, sac prêt, au lit tôt. ~ Night before the exam: sheets, bag packed, early bed. ~ Lilt l'examen: les fiches, s-sak wajed, n3as bekri. ~ ليلة الامتحان: الخلاصات، الصاك واجد، نعاس بكري.
doodle bed 280 300 300 blue
doodle moon 180 110 110 yellow
arrow 450 260 600 260 green
doodle brain 760 270 230 green
# trophy plan
Le jour de l'examen ~ On exam day ~ Nhar l'examen ~ نهار الامتحان
Beaucoup de points se perdent par la méthode, pas par le cours. Une règle simple : le temps se partage comme les points. Sur 3 heures notées sur 20, un exercice de 4 points a droit à 36 minutes, pas plus. ~ Many marks are lost to method, not knowledge. Simple rule: split time the way marks are split. In a 3-hour paper out of 20, a 4-mark exercise gets 36 minutes, no more. ~ Bezzaf dyal n-no9at kay-dee3o 7it l-méthode, machi 7it le cours. 9a3ida sahla: l-we9t kayt9sem b7al n-no9at. F 3 swaye3 3la 20, exercice dyal 4 no9at 3endo 36 d9i9a, machi kter. ~ بزاف ديال النقط كيضيعو حيت الطريقة، ماشي حيت الدرس. قاعدة ساهلة: الوقت كيتقسم بحال النقط. ف 3 سوايع على 20، تمرين ديال 4 نقط عندو 36 دقيقة، ماشي كتر.
5 minutes pour tout lire, et marquer ce que tu sais faire. ~ 5 minutes to read everything and mark what you can do. ~ 5 d9aye9 t9raw koulchi, w 3elmo 3la li 3arfin. ~ 5 دقايق تقراو كلشي، وعلمو على اللي عارفين.
Commence par le facile : points sûrs, stress qui tombe. ~ Start with the easy ones: safe marks, less stress. ~ Bdaw b s-sahel: no9at madmounin, w stress kayhbet. ~ بداو بالساهل: نقط مضمونين، والستريس كيهبط.
Bloqué 3 minutes ? Laisse de la place, avance. Garde 10 minutes pour relire. ~ Stuck for 3 minutes? Leave space, move on. Keep 10 minutes to check. ~ We7eltou 3 d9aye9? Khelliw blassa, w zido. Khelliw 10 d9aye9 bach traj3o. ~ وحلتو 3 دقايق؟ خليو بلاصة، وزيدو. خليو 10 دقايق باش تراجعو.
text 500 60 34 black 3 h = 180 min → 20 pts
line 100 200 900 200 black
rect 100 170 160 60 green fill
text 180 270 30 green 4 pts | 36 min
rect 260 170 240 60 blue fill
text 380 270 30 blue 6 pts | 54 min
rect 500 170 400 60 red fill
text 700 270 30 red 10 pts | 90 min
doodle check 500 430 110 green
`;
export const TIPS = RAW.trim().split(/^# /m).filter(Boolean).map(b => { const [hd, ti, lead, a, b2, c, ...ops] = b.trim().split('\n'), [ic, go] = hd.split(' '); return { ic, go, title: l10n(ti, true), lead: l10n(lead, true), steps: [a, b2, c].map(x => l10n(x, true)), ops: ops.map(o => parseOp(o, true)) }; });

export function tipsView(host, app, i = 0) {
  let raf = 0, board = null, last = 0;
  const box = h('div.board'), list = h('div.list'), page = h('article.tip'); put(host, h('div.wrap', h('div.tips', list, page)));
  function draw(animate) {
    const l = getLang(), tip = TIPS[i];
    put(list, ...TIPS.map((x, k) => { const b = h('button', { type: 'button', 'aria-current': k === i ? 'true' : null, onclick: () => { i = k; draw(true); host.scrollTop = 0; } }); b.innerHTML = icon(x.ic); b.append(h('span', L(x.title, l))); return b; }));
    put(page, h('h1', L(tip.title, l)), h('p.lead', L(tip.lead, l)), box, h('ol', tip.steps.map(s => h('li', h('span', L(s, l))))), btn(t({ cards: 'nav.cards', home: 'nav.home', tunnel: 'home.tunnel', taxi: 'nav.taxi', slate: 'nav.slate', plan: 'nav.plan' }[tip.go]), () => (tip.go === 'tunnel' ? app.tunnel() : app.go(tip.go)), 'btn.main'));
    box.replaceChildren(); board = new Board(box, { lang: l, katex }); if (animate) board.play(tip.ops, 1.6); else board.stamp(tip.ops);
  }
  const loop = n => { board?.update(Math.min(0.1, (n - (last || n)) / 1000)); last = n; raf = requestAnimationFrame(loop); };
  draw(true); raf = requestAnimationFrame(loop); app.onLang = () => draw(false);
  return () => { cancelAnimationFrame(raf); app.onLang = null; };
}
