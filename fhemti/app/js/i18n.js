// UI strings: French ~ English ~ Darija ~ الدارجة
const RAW = `
nav.home: Cahier ~ Notebook ~ L-kennach ~ الكناش
nav.cards: Réviser ~ Review ~ Raje3 ~ راجع
nav.taxi: Taxi kbir ~ Taxi Kbir ~ Taxi kbir ~ طاكسي كبير
nav.tips: Astuces ~ Study tips ~ Astuces ~ حيل القراية
nav.plan: Plan d'examen ~ Exam plan ~ Plan dyal l'examen ~ برنامج الامتحان
nav.slate: Ardoise ~ Slate ~ L-lo7a ~ اللوحة
nav.set: Réglages ~ Settings ~ Réglages ~ الإعدادات
pen.note: Clique sur le stylo pour changer de langue ~ Click the pen to change language ~ Werko 3la stilo bach tbedlo l-logha ~ وركو على الستيلو باش تبدلو اللغة
pen.label: Langue ~ Language ~ L-logha ~ اللغة
home.q: Qu'est-ce que tu veux comprendre aujourd'hui ? ~ What do you want to understand today? ~ Chno bghitou tfehmo lyoum? ~ شنو بغيتو تفهمو اليوم؟
home.hi: Salut {n}, qu'est-ce que tu veux comprendre ? ~ Hi {n}, what do you want to understand? ~ Salam {n}, chno bghitou tfehmo lyoum? ~ سلام {n}، شنو بغيتو تفهمو اليوم؟
home.ph: La mitose, les intégrales, la guerre froide, un exercice… ~ Mitosis, integrals, the Cold War, an exercise… ~ La mitose, les intégrales, wa7ed l'exercice… ~ الانقسام، التكامل، واحد التمرين…
home.go: Explique-moi ~ Explain it ~ Fehhemni ~ فهمني
home.file: Mon cours (photo, PDF) ~ My course (photo, PDF) ~ Le cours dyali (tswira, PDF) ~ الدرس ديالي (تصويرة، PDF)
home.fileweb: Photo de mon cours ~ Photo of my course ~ Tswira dyal le cours ~ تصويرة ديال الدرس
home.snip: Capturer l'écran ~ Capture my screen ~ Sewwer l'écran ~ صور الشاشة
home.preview: Regarder cette leçon ~ Watch this lesson ~ Tferrjo f had d-ders ~ تفرجو فهاد الدرس
home.shelf: Mes cahiers ~ My notebooks ~ L-knanech dyali ~ الكنانش ديالي
home.shelfsub: Leçons prêtes, sans internet ~ Ready-made lessons, no internet needed ~ Dourous wajdin, bla internet ~ دروس واجدين، بلا أنترنت
home.mine: Mes leçons sur mesure ~ My custom lessons ~ D-dourous li tlebt ~ الدروس اللي طلبت
home.due: cartes à revoir ~ cards to review ~ cartes khasshom mouraja3a ~ بطاقات خاصهم مراجعة
home.streak: jours d'affilée ~ day streak ~ ayam mtab3in ~ أيام متابعين
home.tasks: tâches du plan ~ tasks from the plan ~ 7wayej f le plan ~ حوايج فالبرنامج
home.none: Pas encore commencé ~ Not started yet ~ Mazal ma bdina ~ مازال ما بدينا
home.done: Quiz : {s} ~ Quiz: {s} ~ Quiz: {s} ~ الكويز: {s}
home.go2: Réviser ~ Review ~ Raje3 ~ راجع
home.tunnel: Mode tunnel ~ Tunnel mode ~ Mode tunnel ~ وضع النفق
lvl: Niveau ~ Level ~ L-niveau ~ المستوى
l.board: Tableau ~ Board ~ S-sebboura ~ السبورة
l.sim: À toi de jouer ~ Try it ~ Jerbo ~ جربو
l.quiz: Quiz ~ Quiz ~ Quiz ~ كويز
l.teach: Explique-le ~ Teach it ~ Cher7oh ntoma ~ شرحوه نتوما
l.sheet: Fiche ~ Summary sheet ~ La fiche ~ الخلاصة
l.lost: Ma fhemtch ! ~ I don't get it! ~ Ma fhemtch! ~ ما فهمتش!
l.other: Autrement dit… ~ Put another way… ~ B tari9a khra… ~ بطريقة أخرى…
l.ask: Question ~ Ask ~ Sowlo ~ سولو
l.askph: Pose ta question sur cette étape… ~ Ask about this step… ~ Sowlo 3la had l-mer7ala… ~ سولو على هاد المرحلة…
l.send: Demander ~ Ask ~ Sifet ~ صيفط
l.video: Vidéos ~ Videos ~ Videos ~ فيديوهات
l.pop: Fenêtre à part ~ Separate window ~ Fenêtre bou7dha ~ نافذة بوحدها
l.full: Plein écran ~ Full screen ~ Plein écran ~ الشاشة كاملة
l.voice: Voix ~ Voice ~ S-sowt ~ الصوت
l.speed: Vitesse ~ Speed ~ S-sor3a ~ السرعة
l.play: Lecture ~ Play ~ Khddem ~ خدم
l.pause: Pause ~ Pause ~ W9ef ~ وقف
l.prev: Étape précédente ~ Previous step ~ Li 9bel ~ اللي قبل
l.next: Étape suivante ~ Next step ~ Li mn be3d ~ اللي من بعد
l.step: Étape {n} ~ Step {n} ~ Mer7ala {n} ~ مرحلة {n}
l.think: Le prof prépare une autre explication… ~ The teacher is preparing another explanation… ~ L-ostad kaywejjed wa7ed ch-cher7 akhor… ~ الأستاذ كيوجد واحد الشرح آخر…
l.end: Fini ! On vérifie avec le quiz ? ~ Done! Shall we check with the quiz? ~ Salina! Nchofo wach fhemna b le quiz? ~ سالينا! نشوفو واش فهمنا بالكويز؟
l.goquiz: Faire le quiz ~ Take the quiz ~ Yallah l le quiz ~ يالله للكويز
l.trans: Traduction de la leçon… ~ Translating the lesson… ~ Kan-terjmo d-ders… ~ كنترجمو الدرس…
l.addtr: Traduire cette leçon ~ Translate this lesson ~ Terjmo had d-ders ~ ترجمو هاد الدرس
q.next: Suivant ~ Next ~ Li mn be3d ~ اللي من بعد
q.right: Bravo, c'est ça ! ~ Yes, that's right! ~ Tbarkellah, hiya hadi! ~ تبارك الله، هي هادي!
q.wrong: Pas tout à fait. ~ Not quite. ~ La, machi hakka. ~ لا، ماشي هكا.
q.res: Tes cartes de révision sont prêtes. La première arrive demain. ~ Your review cards are ready. The first one comes back tomorrow. ~ Les cartes dyal l-mouraja3a wajdin. L-lewla ghedda. ~ البطاقات ديال المراجعة واجدين. اللولة غدا.
q.again: Recommencer ~ Try again ~ 3awd ~ عاود
q.more: Encore des questions ~ More questions ~ As2ila khrin ~ أسئلة أخرين
t.title: Maintenant, le prof c'est toi ~ Now you're the teacher ~ Daba ntoma l-ostad ~ دابا نتوما الأستاذ
t.sub: Explique cette leçon comme à un petit de 10 ans, sans regarder. C'est là qu'on voit ce qu'on a vraiment compris. ~ Explain this lesson as if to a 10-year-old, without looking. That's how you see what you really understood. ~ Cher7o had d-ders b7al ila m3a wa7ed 3endo 10 snin, bla ma tchofo. Hna fin kayban chno fhemtou b bessa7. ~ شرحو هاد الدرس بحال إلا مع واحد عندو 10 سنين، بلا ما تشوفو. هنا فين كيبان شنو فهمتو بصح.
t.ph: Alors, imagine que… ~ So, imagine that… ~ Wakha, t5eylo belli… ~ واخا، تخيلو بلي…
t.check: Corriger ~ Check me ~ S7e7 liya ~ صحح ليا
t.key: Coche ce que tu as bien dit : ~ Tick what you covered: ~ 3elmo 3la dakchi li goltou: ~ علمو على داكشي اللي گلتو:
t.mic: Dicter ~ Dictate ~ Hder ~ هضر
f.keys: À retenir ~ Key points ~ L-mohimm ~ المهم
f.cards: Questions flash ~ Flash questions ~ As2ila khfaf ~ أسئلة خفاف
f.pdf: Enregistrer en PDF ~ Save as PDF ~ Sjjel PDF ~ سجل PDF
f.copy: Copier ~ Copy ~ Copier ~ نسخ
f.copied: Copié ! ~ Copied! ~ Tcopia! ~ تنسخ!
c.empty: Rien à revoir pour l'instant ~ Nothing to review right now ~ 7ta 7aja daba ~ حتى حاجة دابا
c.emptysub: Termine le quiz d'une leçon : ses cartes arrivent ici, juste avant que tu ne les oublies. ~ Finish a lesson's quiz: its cards show up here just before you'd forget them. ~ Kemmlo le quiz dyal chi ders: les cartes kayjiw hna 9bel ma tnsaw. ~ كملو الكويز ديال شي درس: البطاقات كيجيو هنا قبل ما تنساو.
c.show: Voir la réponse ~ Show answer ~ Werri l-jawab ~ وري الجواب
c.left: Encore {n} ~ {n} left ~ b9aw {n} ~ بقاو {n}
c.g0: Oublié ~ Forgot ~ Nsit ~ نسيت
c.g1: Difficile ~ Hard ~ S3iba ~ صعيبة
c.g2: Bien ~ Good ~ Mzyan ~ مزيان
c.g3: Facile ~ Easy ~ Sahla ~ ساهلة
c.min: < 10 min ~ < 10 min ~ < 10 min ~ < 10 دقايق
c.day: {n} j ~ {n} d ~ {n} ayam ~ {n} أيام
c.done: C'est tout pour aujourd'hui, bravo ! ~ That's all for today, well done! ~ Safi l lyoum, tbarkellah! ~ صافي لليوم، تبارك الله!
c.all: Tout revoir quand même ~ Review everything anyway ~ Raje3 koulchi ~ راجع كلشي
x.title: Taxi Kbir : Casa → Fès ~ Taxi Kbir: Casa → Fes ~ Taxi Kbir: Casa → Fès ~ طاكسي كبير: كازا → فاس
x.sub: 60 secondes. Chaque bonne réponse appuie sur l'accélérateur, chaque erreur freine. Jusqu'où vas-tu arriver ? ~ 60 seconds. Every right answer hits the gas, every mistake hits the brakes. How far will you get? ~ 60 tanya. Kol jawab s7i7 kayzid f s-sor3a, kol ghalta katfrani. 7ta l-fin ghadi twslo? ~ 60 ثانية. كل جواب صحيح كيزيد فالسرعة، كل غلطة كتفراني. حتى لفين غادي توصلو؟
x.go: Yallah, démarrer ! ~ Yallah, go! ~ Yallah, dimari! ~ يالله، ديماري!
x.best: Record : {n} km ~ Best: {n} km ~ Record: {n} km ~ الريكور: {n} كم
x.ticket: Reçu de course ~ Ride receipt ~ L-bon dyal t-tri9 ~ البون ديال الطريق
x.ans: {a} bonnes réponses sur {b} ~ {a} right out of {b} ~ {a} s7a7 mn {b} ~ {a} صحاح من {b}
x.reach: Dernière ville passée : {c} ~ Last city passed: {c} ~ Akhir mdina: {c} ~ آخر مدينة: {c}
p.title: Le plan qui te dit quoi faire chaque jour ~ A plan that tells you what to do each day ~ Le plan li kaygol lik chno tdir kol nhar ~ برنامج كيقول ليك شنو دير كل نهار
p.name: Examen ~ Exam ~ L'examen ~ الامتحان
p.nameph: Bac blanc, partiel de chimie… ~ Mock exam, chemistry midterm… ~ Bac blanc, partiel… ~ امتحان تجريبي…
p.date: Date de l'examen ~ Exam date ~ T-tarikh dyal l'examen ~ تاريخ الامتحان
p.ch: Chapitres, un par ligne ~ Chapters, one per line ~ Les chapitres, wa7ed f kol ster ~ الفصول، واحد فكل سطر
p.make: Créer mon plan ~ Make my plan ~ Sawb le plan ~ صاوب البرنامج
p.learn: Apprendre ~ Learn ~ 9ra ~ قرا
p.rev: Revoir ~ Review ~ Raje3 ~ راجع
p.mock: Examen blanc, en temps réel ~ Full mock exam, timed ~ Examen blanc, b l-we9t ~ امتحان تجريبي، بالوقت
p.rest: Relire les fiches, dormir tôt ~ Skim the sheets, sleep early ~ Raje3 les fiches, n3es bekri ~ راجع الخلاصات، ونعس بكري
p.days: J−{n} ~ {n} days left ~ b9aw {n} ayam ~ بقاو {n} أيام
p.today: Aujourd'hui ~ Today ~ Lyoum ~ اليوم
p.del: Supprimer ce plan ~ Delete this plan ~ Me7i had le plan ~ محي هاد البرنامج
p.bad: Il faut une date future et au moins un chapitre. ~ Pick a future date and at least one chapter. ~ Khass tarikh jay w 3la l-a9ell chapitre wa7ed. ~ خاص تاريخ جاي وعلى الأقل فصل واحد.
p.empty: Donne ta date et tes chapitres. Le plan place chaque chapitre, puis ses révisions à 1, 3, 7 et 14 jours. ~ Give your date and chapters. The plan places each chapter, then its reviews after 1, 3, 7 and 14 days. ~ 3tiw t-tarikh w les chapitres. Le plan kay7et kol chapitre, w l-mouraja3a mn be3d 1, 3, 7 w 14 yom. ~ عطيو التاريخ والفصول. البرنامج كيحط كل فصل، والمراجعة من بعد 1، 3، 7 و 14 يوم.
s.undo: Annuler ~ Undo ~ Rje3 ~ رجع
s.clear: Effacer ~ Clear ~ Mse7 ~ مسح
s.rub: Éponge ~ Sponge ~ L-bongha ~ البونجة
s.check: Corrige mon travail ~ Check my work ~ S7e7 liya ~ صحح ليا
s.over: Dessiner sur tout l'écran ~ Draw over the whole screen ~ Rsem fo9 l'écran kamel ~ رسم فوق الشاشة كاملة
g.name: Ton prénom ~ Your first name ~ S-smiya dyalk ~ السمية ديالك
g.level: Tu étudies… ~ You are studying… ~ Katqra f… ~ كتقرا ف…
g.lv1: Collège ~ Middle school ~ Collège ~ الإعدادي
g.lv2: Lycée / Bac ~ High school ~ Lycée / Bac ~ الثانوي / الباك
g.lv3: Université ~ University ~ L-fac ~ الجامعة
g.theme: Apparence ~ Appearance ~ Ch-chkel ~ الشكل
g.th0: Automatique ~ Automatic ~ Automatique ~ أوتوماتيك
g.th1: Cahier (jour) ~ Notebook (day) ~ Kennach (n-nhar) ~ كناش (النهار)
g.th2: Tableau (nuit) ~ Chalkboard (night) ~ Sebboura (l-lil) ~ سبورة (الليل)
g.sub: Deuxième sous-titre ~ Second subtitle ~ Sous-titre t-tani ~ السوتيتر الثاني
g.subhint: Écoute en darija, lis les mots de l'examen en français. ~ Listen in Darija, read the exam vocabulary in French. ~ Sme3 b darija, w 9ra l-kelmat dyal l'examen b l-français. ~ سمع بالدارجة، وقرا الكلمات ديال الامتحان بالفرنسية.
g.off: Aucun ~ None ~ Walo ~ والو
g.voice: Voix ~ Voice ~ S-sowt ~ الصوت
g.voiceon: Lire les explications à voix haute ~ Read explanations aloud ~ 9ra ch-cher7 b s-sowt ~ قرا الشرح بالصوت
g.noar: Aucune voix arabe installée sur ce PC : la darija est lue avec une voix française. Pour une vraie voix, ajoute « Arabe » dans Windows › Heure et langue › Voix. ~ No Arabic voice on this PC: Darija is read with a French voice. For a proper one, add "Arabic" in Windows › Time & language › Speech. ~ Ma kayn 7ta sowt 3erbi f had l-PC: d-darija kat-t9ra b sowt français. Zido "Arabe" f Windows › Heure et langue › Voix. ~ ما كاين حتى صوت عربي فهاد البيسي: الدارجة كتقرا بصوت فرنسي. زيدو "العربية" ف Windows › الوقت واللغة › الصوت.
g.novoice: Aucune voix sur cet appareil. Les explications restent écrites, mot par mot. ~ No voices on this device. Explanations still appear word by word. ~ Ma kayn 7ta sowt f had l'appareil. Ch-cher7 kayban mektoub. ~ ما كاين حتى صوت فهاد الجهاز. الشرح كيبان مكتوب.
g.ai: Prof IA : explique n'importe quel sujet ~ AI teacher: explains any topic ~ Prof IA: kaychre7 ay 7aja ~ أستاذ الذكاء الاصطناعي: كيشرح أي حاجة
g.aihint: Colle ta clé API Claude (console.anthropic.com). Elle est chiffrée sur ce PC et envoyée seulement à Anthropic. Chaque leçon coûte quelques centimes. ~ Paste your Claude API key (console.anthropic.com). It is encrypted on this PC and sent only to Anthropic. Each lesson costs a few cents. ~ Collez la clé API Claude (console.anthropic.com). Kat-chiffra f had l-PC w kat-mchi ghir l Anthropic. Kol ders b chi ryalat. ~ لصقو مفتاح Claude API (console.anthropic.com). كيتشفر فهاد البيسي وكيمشي غير ل Anthropic. كل درس بشي ريالات.
g.save: Enregistrer ~ Save ~ Sjjel ~ سجل
g.haskey: Clé enregistrée ~ Key saved ~ La clé msejjla ~ المفتاح مسجل
g.keytmp: Pas de coffre-fort sur ce PC : la clé reste active jusqu'à la fermeture. ~ No keychain on this PC: the key works until you close the app. ~ Had l PC ma fihch keychain: la clé ghatb9a khddama 7ta tseddo l'app. ~ هاد البيسي ما فيهش خزنة المفاتيح: المفتاح غيبقى خدام حتى تسدو التطبيق.
g.delkey: Retirer la clé ~ Remove key ~ 7eyyed la clé ~ حيد المفتاح
g.model: Modèle ~ Model ~ Le modèle ~ الموديل
g.m0: Opus 5.6, le plus fort ~ Opus 5.6, the strongest ~ Opus 5.6, l-9wa ~ Opus 5.6، القوى
g.m1: Sonnet 5.6, moitié prix ~ Sonnet 5.6, half the price ~ Sonnet 5.6, ness t-taman ~ Sonnet 5.6، نص الثمن
g.m2: Haiku 5.5, presque gratuit ~ Haiku 5.5, almost free ~ Haiku 5.5, 9rib fabor ~ Haiku 5.5، قريب فابور
g.keys: Raccourcis qui marchent partout sur le PC ~ Shortcuts that work anywhere on the PC ~ Raccourcis li khddamin f l-PC kamel ~ راكورسيات خدامين فالبيسي كامل
g.k1: Entourer un exercice à l'écran et se le faire expliquer ~ Select an exercise on screen and have it explained ~ 7eddo l'exercice f l'écran w yetchre7 likom ~ حدو التمرين فالشاشة ويتشرح ليكم
g.k2: Dessiner par-dessus n'importe quelle application ~ Draw on top of any app ~ Rsem fo9 ay application ~ رسم فوق أي تطبيق
g.k3: Ouvrir Fhemti ~ Open Fhemti ~ 7ell Fhemti ~ حل فهمتي
g.bg: Garder Fhemti prêt en arrière-plan quand je ferme la fenêtre ~ Keep Fhemti ready in the background when I close the window ~ Khelli Fhemti khddam mn te7t melli nsedd la fenêtre ~ خلي فهمتي خدام من تحت ملي نسد النافذة
g.reset: Effacer toute ma progression ~ Erase all my progress ~ Mse7 l-progression kamla ~ مسح كلشي
g.sure: Tout effacer ? Leçons sur mesure, cartes, plan et série. ~ Erase everything? Custom lessons, cards, plan and streak. ~ Nmes7o koulchi? D-dourous, les cartes, le plan w s-série. ~ نمسحو كلشي؟ الدروس، البطاقات، البرنامج.
g.install: Installer comme application ~ Install as an app ~ Installer b7al application ~ ركبو بحال تطبيق
yes: Oui, effacer ~ Yes, erase ~ Ah, mse7 ~ آه، مسح
no: Annuler ~ Cancel ~ La ~ لا
back: Retour ~ Back ~ Rje3 ~ رجع
close: Fermer ~ Close ~ Sedd ~ سد
u.title: Mode tunnel : le PC pour une seule chose ~ Tunnel mode: one thing on the whole PC ~ Mode tunnel: l-PC l 7aja we7da ~ وضع النفق: البيسي لحاجة وحدة
u.sub: Fhemti prend tout l'écran et passe devant les autres applications jusqu'à la fin. Pour sortir avant, maintiens Échap 2 secondes. ~ Fhemti takes the whole screen and stays in front of other apps until the time is up. To leave early, hold Esc for 2 seconds. ~ Fhemti kayakhod l'écran kamel w kayb9a 9eddam ga3 les applications 7ta ysali l-we9t. Bach tkhorjo 9bel, brko 3la Échap 2 tawani. ~ فهمتي كياخد الشاشة كاملة وكيبقى قدام گاع التطبيقات حتى يسالي الوقت. باش تخرجو قبل، بركو على Esc 2 ثواني.
u.subweb: Le navigateur passe en plein écran. L'application PC, elle, reste devant toutes les autres. ~ The browser goes full screen. The PC app also stays in front of everything else. ~ Le navigateur kaywelli plein écran. L'application dyal l-PC katb9a 9eddam koulchi. ~ المتصفح كيولي شاشة كاملة. تطبيق البيسي كيبقى قدام كلشي.
u.min: {n} min ~ {n} min ~ {n} d9i9a ~ {n} دقيقة
u.snd: Fond sonore ~ Background sound ~ S-sowt ~ الصوت
u.s0: Silence ~ Silence ~ S-skat ~ السكات
u.s1: Pluie ~ Rain ~ Ch-chta ~ الشتا
u.s2: Mer ~ Sea ~ L-b7er ~ البحر
u.s3: Bruit brun ~ Brown noise ~ Bruit brun ~ ضجيج بني
u.go: Entrer dans le tunnel ~ Enter the tunnel ~ Dkhol l tunnel ~ دخل للنفق
u.exit: Sortir (Échap 2 s) ~ Leave (hold Esc) ~ Khroj (Échap 2 s) ~ خرج (Esc)
u.done: Tunnel terminé. Lève-toi, bois de l'eau, 5 minutes de pause. ~ Tunnel complete. Stand up, drink some water, 5-minute break. ~ Sala tunnel. No9fo, chrbo l-ma, 5 d9aye9 dyal r-ra7a. ~ سالا النفق. وقفو، شربو الما، 5 دقايق ديال الراحة.
a.need: Pour les sujets libres, il faut le prof IA. Ajoute ta clé dans Réglages. Les leçons ci-dessous marchent sans rien. ~ Free topics need the AI teacher. Add your key in Settings. The lessons below work without it. ~ L les sujets libres, khass prof IA. Zido la clé f Réglages. D-dourous li te7t khddamin bla walo. ~ للمواضيع الحرة، خاص أستاذ الذكاء الاصطناعي. زيدو المفتاح فالإعدادات. الدروس اللي تحت خدامين بلا والو.
a.needweb: Le prof IA n'est pas disponible dans cette vue. Les leçons ci-dessous marchent quand même. ~ The AI teacher isn't available in this view. The lessons below still work. ~ Prof IA ma kaynch hna. D-dourous li te7t khddamin. ~ أستاذ الذكاء الاصطناعي ما كاينش هنا. الدروس اللي تحت خدامين.
a.prep: Le prof prépare le tableau… ~ The teacher is preparing the board… ~ L-ostad kaywejjed s-sebboura… ~ الأستاذ كيوجد السبورة…
a.prepsub: La leçon démarre dès que la première étape est prête. ~ The lesson starts as soon as the first step is ready. ~ D-ders kaybda melli tkoun l-mer7ala l-lewla wajda. ~ الدرس كيبدا ملي تكون المرحلة اللولة واجدة.
a.err: Le prof n'a pas pu répondre. ~ The teacher couldn't answer. ~ L-ostad ma 9derch yjaweb. ~ الأستاذ ما قدرش يجاوب.
a.badkey: Clé refusée. Vérifie-la dans Réglages. ~ Key refused. Check it in Settings. ~ La clé ma t9eblatch. Chofoha f Réglages. ~ المفتاح ما تقبلش. شوفوه فالإعدادات.
a.credit: Le compte API n'a plus de crédit ou l'accès est refusé. ~ The API account is out of credit or access was refused. ~ Le compte API ma b9ach fih crédit. ~ الحساب ما بقاش فيه الكريدي.
a.rate: Trop de demandes d'un coup. Réessaie dans une minute. ~ Too many requests at once. Try again in a minute. ~ Bezzaf d talabat. 3awdo mn be3d d9i9a. ~ بزاف ديال الطلبات. عاودو من بعد دقيقة.
a.net: Pas de connexion à internet. ~ No internet connection. ~ Ma kaynch l'internet. ~ ما كاينش الأنترنت.
a.refuse: Le prof ne peut pas traiter ce sujet. ~ The teacher can't cover this topic. ~ L-ostad ma y9derch 3la had s-sujet. ~ الأستاذ ما يقدرش على هاد الموضوع.
a.pdfweb: Ici, seules les photos passent. Le PDF marche dans l'application PC. ~ Only photos work here. PDFs work in the PC app. ~ Hna ghir t-tsawer. PDF khddam f l'application dyal l-PC. ~ هنا غير التصاور. PDF خدام فتطبيق البيسي.
a.shot: Explique-moi ce qu'il y a sur cette image. ~ Explain what is in this picture. ~ Chre7 liya chno kayn f had t-tswira. ~ شرح ليا شنو كاين فهاد التصويرة.
`;
export const LANG_NAMES = { fr: 'Français', en: 'English', da: 'Darija (latin)', ar: 'الدارجة' };
export const LOCALE = { fr: 'fr-FR', en: 'en-GB', da: 'fr-FR', ar: 'ar-MA' };
const T = {};
for (const ln of RAW.trim().split('\n')) { const i = ln.indexOf(': '), v = ln.slice(i + 2).split(' ~ '); T[ln.slice(0, i)] = { fr: v[0], en: v[1], da: v[2], ar: v[3] }; }
export const STRINGS = T;
let lang = 'fr';
export const setLang = l => { lang = l; document.documentElement.lang = l === 'da' ? 'ary-Latn' : l; if (l === 'ar') document.documentElement.lang = 'ar'; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; };
export const getLang = () => lang;
export const t = (k, v = {}) => { const s = T[k]?.[lang] ?? k; return s.replace(/\{(\w)\}/g, (_, n) => v[n] ?? ''); };
export const dateStr = (d = new Date()) => {
  if (lang === 'da') { const D = ['L-7edd', 'T-tnin', 'T-tlat', 'L-arb3', 'L-khmis', 'J-jem3a', 'S-sebt']; return `${D[d.getDay()]} ${d.getDate()} ${d.toLocaleDateString('fr-FR', { month: 'long' })}`; }
  const s = new Intl.DateTimeFormat(LOCALE[lang] + (lang === 'ar' ? '-u-nu-latn' : ''), { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
  return s[0].toUpperCase() + s.slice(1);
};
