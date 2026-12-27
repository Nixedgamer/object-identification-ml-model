export const marche = String.raw`
ID: marche
SUBJECT: eco
TITLE: L'offre et la demande ~ Supply and demand ~ L'offre w la demande ~ العرض والطلب
HOOK: Pourquoi la tomate change de prix au souk. ~ Why tomatoes change price at the souk. ~ 3lach maticha katbeddel t-taman f s-sou9. ~ علاش مطيشة كتبدل الثمن فالسوق.
VIDEO: offre et demande prix d'équilibre explication ~ supply and demand explained ~ l'offre et la demande darija économie ~ العرض والطلب بالدارجة

STEP
SAY: Au souk, les acheteurs suivent une règle : plus c'est cher, moins on achète. La tomate à 4 dirhams, tu en prends 3 kilos. À 15 dirhams, tu en prends une demie. C'est la courbe de demande : elle descend. ~ At the souk, buyers follow a rule: the dearer it is, the less they buy. Tomatoes at 4 dirhams, you take 3 kilos. At 15, half a kilo. That's the demand curve: it slopes down. ~ F s-sou9, li kaychri 3endo 9a3ida: ma 7ed ghali, kaychri 9ell. Maticha b 4 drahem, kat-akhdo 3 kilo. B 15, ness kilo. Hadi hiya la courbe dyal la demande: habta. ~ فالسوق، اللي كيشري عندو قاعدة: ما حد غالي، كيشري قل. مطيشة ب 4 دراهم، كتاخدو 3 كيلو. ب 15، نص كيلو. هادي هي منحنى الطلب: هابطة.
ALT: Les soldes ! Prix en baisse, magasin plein. Prix en hausse, magasin vide. ~ Sales! Prices down, shop full. Prices up, shop empty. ~ Les soldes! T-taman hbet, l-7anout 3amer. T-taman tla3, l-7anout khawi. ~ الصولد! الثمن هبط، الحانوت عامر. الثمن طلع، الحانوت خاوي.
axes #g 100 60 480 420 0 10 0 10 Q P
plot #d blue 9 - 0.8*x
text #dl 800 420 32 blue Demande ~ Demand ~ La demande ~ الطلب
doodle basket 790 190 190 blue
arrow 700 420 570 440 blue

STEP
SAY: Les vendeurs, eux, font l'inverse : plus le prix est haut, plus ils ont envie d'apporter de la marchandise. C'est la courbe d'offre : elle monte. ~ Sellers do the opposite: the higher the price, the more goods they want to bring. That's the supply curve: it slopes up. ~ Li kaybi3o kay-diro l-3eks: ma 7ed t-taman 3ali, bghaw yjibo sel3a kter. Hadi hiya la courbe dyal l'offre: tal3a. ~ اللي كيبيعو كيديرو العكس: ما حد الثمن عالي، بغاو يجيبو سلعة كتر. هادي هي منحنى العرض: طالعة.
ALT: Si le lavage de voitures est payé 200 dirhams, tout le quartier devient laveur. À 5 dirhams, plus personne. ~ If washing cars pays 200 dirhams, the whole neighbourhood washes cars. At 5 dirhams, nobody does. ~ Ila ghsil t-tomobil b 200 derhem, d-derb kamel ghadi yghsel. B 5 drahem, 7ta wa7ed. ~ إلا غسيل الطوموبيل ب 200 درهم، الدرب كامل غادي يغسل. ب 5 دراهم، حتى واحد.
plot #s red 1 + 0.8*x
text 800 90 32 red Offre ~ Supply ~ L'offre ~ العرض
arrow 730 95 555 115 red

STEP
SAY: Là où les deux courbes se croisent, tout le monde est d'accord : c'est le prix d'équilibre. Il ne reste ni tomates invendues, ni clients déçus. ~ Where the two curves cross, everyone agrees: that's the equilibrium price. No unsold tomatoes, no disappointed customers. ~ Fin kay-t9at3o joj l-courbat, koulchi mttafe9: hada howa le prix d'équilibre. Ma kayb9a la maticha bayta, la klian ma l9ach. ~ فين كيتقاطعو جوج المنحنيات، كلشي متافق: هادا هو ثمن التوازن. ما كيبقى لا مطيشة بايتة، لا كليان ما لقاش.
ALT: C'est la fin du marchandage : le vendeur dit 10, tu dis 4, vous tapez dans la main à 6. ~ It's the end of haggling: the seller says 10, you say 4, you shake hands on 6. ~ Hadi hiya l-lekhra dyal ch-chtara: moul s-sel3a gal 10, ntoma goltou 4, w tfahemtou f 6. ~ هادي هي اللخرة ديال الشطارة: مول السلعة گال 10، نتوما گلتو 4، وتفاهمتو ف 6.
point 5 5 green équilibre ~ equilibrium ~ équilibre ~ التوازن
line 100 270 340 270 green dashed
line 340 270 340 480 green dashed
text 72 270 28 green P*
text 340 508 28 green Q*

STEP WIPE
SAY: Avant l'Aïd, tout le monde veut un mouton, au même moment. La demande se déplace vers la droite. Résultat : le prix monte, et la quantité vendue aussi. ~ Before Eid, everyone wants a sheep at the same time. Demand shifts to the right. Result: the price goes up, and so does the quantity sold. ~ 9bel l-3id, koulchi bgha l-7awli f nefs l-we9t. La demande kat-t7errek l l-imen. N-natija: t-taman kaytla3, w l-kemmiya li kat-tba3 7ta hiya. ~ قبل العيد، كلشي بغا الحولي فنفس الوقت. الطلب كيتحرك لليمن. النتيجة: الثمن كيطلع، والكمية اللي كتباع حتى هي.
ALT: Le parapluie quand il pleut : hier 30 dirhams, aujourd'hui 50, et le vendeur sourit. ~ Umbrellas when it rains: 30 dirhams yesterday, 50 today, and the seller is smiling. ~ L-mdel f ch-chta: lbare7 30 derhem, lyoum 50, w moulah kayde7ek. ~ المضل فالشتا: البارح 30 درهم، اليوم 50، ومولاه كيضحك.
axes #g 100 60 480 420 0 10 0 10 Q P
plot #s red 1 + 0.8*x
plot #d blue 7 - 0.8*x
point 3.75 4 black E1
wait 0.5
plot #d2 blue 9.8 - 0.8*x
arrow 260 330 330 330 blue
point 5.5 5.4 green E2
doodle #sh sheep 790 180 220 black
text 790 360 34 red P ↑   Q ↑
text 790 420 28 blue demande → ~ demand → ~ la demande → ~ الطلب →

STEP WIPE
SAY: Et si la sécheresse détruit les récoltes ? Cette fois c'est l'offre qui recule vers la gauche. Le prix monte, mais la quantité baisse. Même prix en hausse, mais pas la même cause ! ~ And if drought ruins the crops? This time supply shifts left. The price rises, but the quantity falls. Same rising price, different cause! ~ W ila j-jfaf 9da 3la l-ghella? Had l-merra l'offre hiya li kat-rje3 l l-iser. T-taman kaytla3, walakin l-kemmiya kat-hbet. T-taman tla3 b joj, walakin s-sabab machi howa howa! ~ وإلا الجفاف قضا على الغلة؟ هاد المرة العرض هو اللي كيرجع لليسر. الثمن كيطلع، ولكن الكمية كتهبط. الثمن طلع بجوج، ولكن السبب ماشي هو هو!
ALT: Un seul boulanger ouvert dans le quartier : la queue est longue, le pain est rare, et il peut le vendre plus cher. ~ Only one bakery open in the neighbourhood: long queue, scarce bread, and it can charge more. ~ Farran wa7ed me7loul f d-derb: s-serbis twil, l-khobz 9lil, w y9der yzid f t-taman. ~ فران واحد محلول فالدرب: السربيس طويل، الخبز قليل، ويقدر يزيد فالثمن.
axes #g 100 60 480 420 0 10 0 10 Q P
plot #d blue 9 - 0.8*x
plot #s red 1 + 0.8*x
point 5 5 black E1
wait 0.5
plot #s2 red 4 + 0.8*x
arrow 400 180 330 180 red
point 3.1 6.5 green E2
doodle sun 790 150 170 yellow
text 790 300 34 red P ↑   Q ↓
text 790 370 28 red ← offre ~ ← supply ~ ← l'offre ~ العرض ←

KEY: Demande : prix ↑ → quantité ↓. Offre : prix ↑ → quantité ↑. ~ Demand: price ↑ → quantity ↓. Supply: price ↑ → quantity ↑. ~ La demande: t-taman ↑ → l-kemmiya ↓. L'offre: t-taman ↑ → l-kemmiya ↑. ~ الطلب: الثمن ↑ الكمية ↓. العرض: الثمن ↑ الكمية ↑.
KEY: L'équilibre est au croisement des deux courbes. ~ Equilibrium is where the two curves cross. ~ L'équilibre fin kay-t9at3o joj l-courbat. ~ التوازن فين كيتقاطعو جوج المنحنيات.
KEY: Avant de répondre, demande-toi : qui a bougé, l'acheteur ou le vendeur ? ~ Before answering ask: who moved, the buyer or the seller? ~ 9bel ma tjawbo, sewlo: chkoun t7errek, li kaychri wla li kaybi3? ~ قبل ما تجاوبو، سولو: شكون تحرك، اللي كيشري ولا اللي كيبيع؟
PLAY: marche

QUIZ: Un nouveau téléphone devient très à la mode. Que se passe-t-il ? ~ A new phone becomes very trendy. What happens? ~ Wa7ed t-tilifoun jdid wella 3lih l-hedra. Chno kay-w9e3? ~ واحد التيليفون جديد ولات عليه الهضرة. شنو كيوقع؟
+ La demande se déplace à droite, le prix monte ~ Demand shifts right, price rises ~ La demande katzid l l-imen, t-taman kaytla3 ~ الطلب كيزيد لليمن، الثمن كيطلع
- L'offre se déplace à gauche ~ Supply shifts left ~ L'offre kat-rje3 l l-iser ~ العرض كيرجع لليسر
- Le prix baisse ~ The price falls ~ T-taman kayhbet ~ الثمن كيهبط
WHY: Ce sont les goûts des acheteurs qui changent, donc la demande. ~ It's buyers' tastes that change, so it's demand. ~ D-daw9 dyal li kaychri howa li tbeddel, ya3ni la demande. ~ الذوق ديال اللي كيشري هو اللي تبدل، يعني الطلب.
QUIZ: Le prix est au-dessus de l'équilibre. Alors il y a… ~ The price is above equilibrium. So there is… ~ T-taman fo9 l'équilibre. Ya3ni kayn… ~ الثمن فوق التوازن. يعني كاين…
- Une pénurie ~ A shortage ~ Khsas ~ خصاص
+ Un surplus ~ A surplus ~ Fa2id (sel3a bayta) ~ فائض (سلعة بايتة)
- Rien ~ Nothing ~ Walo ~ والو
WHY: Trop cher : beaucoup de vendeurs, peu d'acheteurs. Les tomates restent. ~ Too dear: many sellers, few buyers. Tomatoes pile up. ~ Ghali: bezzaf li kaybi3, 9lal li kaychri. Maticha kat-bat. ~ غالي: بزاف اللي كيبيع، قلال اللي كيشري. مطيشة كتبات.
QUIZ: Prix ↑ et quantité ↓ : quelle est la cause ? ~ Price ↑ and quantity ↓: what is the cause? ~ T-taman ↑ w l-kemmiya ↓: chno s-sabab? ~ الثمن ↑ والكمية ↓: شنو السبب؟
- La demande augmente ~ Demand rises ~ La demande zadet ~ الطلب زاد
+ L'offre diminue ~ Supply falls ~ L'offre n9sat ~ العرض نقص
- L'offre augmente ~ Supply rises ~ L'offre zadet ~ العرض زاد
WHY: Seul un recul de l'offre fait monter P et baisser Q en même temps. ~ Only a drop in supply raises P and lowers Q together. ~ Ghir ila n9sat l'offre, P kaytla3 w Q kat-hbet f nefs l-we9t. ~ غير إلا نقص العرض، P كيطلع و Q كتهبط فنفس الوقت.

CARD: Loi de la demande ? ~ Law of demand? ~ La loi dyal la demande? ~ قانون الطلب؟ || Prix ↑ → quantité demandée ↓ ~ Price ↑ → quantity demanded ↓ ~ T-taman ↑ → l-kemmiya l-metlouba ↓ ~ الثمن ↑ الكمية المطلوبة ↓
CARD: Prix au-dessus de l'équilibre ? ~ Price above equilibrium? ~ T-taman fo9 l'équilibre? ~ الثمن فوق التوازن؟ || Surplus (invendus) ~ Surplus (unsold goods) ~ Surplus (sel3a bayta) ~ فائض (سلعة بايتة)
CARD: Sécheresse : quelle courbe bouge ? ~ Drought: which curve moves? ~ J-jfaf: ina courbe kat-t7errek? ~ الجفاف: أينا منحنى كيتحرك؟ || L'offre, vers la gauche ~ Supply, to the left ~ L'offre, l l-iser ~ العرض، لليسر
`;

export const participe = String.raw`
ID: participe
SUBJECT: francais
TITLE: L'accord du participe passé ~ French past participle agreement ~ L'accord dyal participe passé ~ مطابقة participe passé
HOOK: Deux questions, et tu ne te trompes plus jamais. ~ Two questions and you'll never get it wrong again. ~ Joj as2ila, w 3mmerkom ma tghelto. ~ جوج أسئلة، وعمركم ما تغلطو.
VIDEO: accord du participe passé avec avoir et être ~ french past participle agreement ~ accord participe passé darija ~ participe passé بالدارجة

STEP
SAY: Première question, toujours la même : quel est l'auxiliaire, être ou avoir ? Tout dépend de ça. C'est un carrefour avec deux routes. ~ First question, always the same: which auxiliary, être or avoir? Everything depends on it. It's a crossroads with two roads. ~ S-sou2al l-lewwel, dima howa howa: ina auxiliaire, être wla avoir? Koulchi wa9ef 3lih. B7al carrefour fih joj tor9an. ~ السؤال الأول، ديما هو هو: أينا auxiliaire، être ولا avoir؟ كلشي واقف عليه. بحال كارفور فيه جوج طرقان.
ALT: Être et avoir, c'est comme deux profs : l'un est strict sur l'accord, l'autre s'en fiche… sauf dans un cas. ~ Être and avoir are like two teachers: one is strict about agreement, the other doesn't care… except in one case. ~ Être w avoir b7al joj asatida: wa7ed m3e99ed f l'accord, l-akhor ma m-sew9ch… ghir f 7ala we7da. ~ être و avoir بحال جوج أساتذة: واحد معقد فالمطابقة، والآخر ما مسوقش… غير فحالة وحدة.
text #q 500 70 44 black être ou avoir ? ~ être or avoir? ~ être wla avoir? ~ être ولا avoir؟
arrow 420 110 260 210 blue
arrow 580 110 740 210 red
text #e 240 260 56 blue être
text #a 760 260 56 red avoir
text 240 350 30 blue elle est partie
text 760 350 30 red elle a mangé
doodle check 240 450 90 green
doodle question 760 450 90 red

STEP WIPE
SAY: Avec être, c'est simple : le participe s'accorde avec le sujet, comme un adjectif. Elle est partie : e. Ils sont partis : s. Elles sont parties : e et s. ~ With être it's simple: the participle agrees with the subject, like an adjective. Elle est partie: add e. Ils sont partis: add s. Elles sont parties: add e and s. ~ M3a être, sahla: le participe kaytbe3 le sujet, b7al l'adjectif. Elle est partie: e. Ils sont partis: s. Elles sont parties: e w s. ~ مع être، ساهلة: participe كيتبع sujet، بحال الصفة. Elle est partie: زيد e. Ils sont partis: زيد s. Elles sont parties: زيد e و s.
ALT: Avec être, le participe est un miroir : il montre qui est le sujet. ~ With être, the participle is a mirror: it shows who the subject is. ~ M3a être, le participe howa mraya: kaywerri chkoun howa le sujet. ~ مع être، participe هو مراية: كيوري شكون هو sujet.
text 500 60 40 blue être → sujet ~ être → subject ~ être → le sujet ~ être → sujet
text #s1 330 170 40 black Elle est parti
text #x1 480 170 48 red e
text #s2 330 270 40 black Ils sont parti
text #x2 480 270 48 red s
text #s3 330 370 40 black Elles sont parti
text #x3 508 370 48 red es
carrow 210 145 340 95 470 140 blue
pulse #x1
pulse #x2
pulse #x3
doodle person 770 260 200 blue

STEP WIPE
SAY: Avec avoir, jamais d'accord avec le sujet. Elle a mangé une pomme : pas de e, même si c'est « elle ». Rien. Le verbe avoir ignore complètement le sujet. ~ With avoir, never agree with the subject. Elle a mangé une pomme: no e, even though it's "elle". Nothing. Avoir completely ignores the subject. ~ M3a avoir, 3mmer l'accord ma ykoun m3a le sujet. Elle a mangé une pomme: bla e, wakha "elle". Walo. Avoir ma mseww9ch ga3 l le sujet. ~ مع avoir، عمر المطابقة ما تكون مع sujet. Elle a mangé une pomme: بلا e، واخا "elle". والو. avoir ما مسوقش گاع ل sujet.
ALT: Avoir n'a pas vu qui a mangé. Il s'intéresse seulement à ce qui a été mangé… s'il l'a déjà vu passer. ~ Avoir didn't see who ate. It only cares about what was eaten… if it has already seen it go by. ~ Avoir ma chafch chkoun kla. Kayhemmo ghir chno tkla… ila chafo daz 9bel. ~ avoir ما شافش شكون كلا. كيهمو غير شنو تكلا… إلا شافو داز قبل.
text 500 70 40 red avoir ≠ sujet ~ avoir ≠ subject ~ avoir ≠ le sujet ~ avoir ≠ sujet
text #p 500 200 48 black Elle a mangé une pomme.
underline #p blue
text #no 390 300 40 red mangée
line 315 300 465 300 red
doodle apple 700 380 160 green
doodle check 500 400 80 green

STEP WIPE
SAY: L'exception : le COD placé avant. Demande « quoi ? » après le verbe. Elle a mangé quoi ? La pomme. La pomme est-elle déjà écrite avant ? Oui : « la pomme qu'elle a mangée ». Alors on accorde avec elle : e. ~ The exception: a direct object placed before. Ask "what?" after the verb. She ate what? The apple. Is the apple already written before? Yes: "la pomme qu'elle a mangée". Then agree with it: add e. ~ L'exception: le COD jay 9bel. Sewlo "chno?" mn be3d le verbe. Klat chno? La pomme. Wach la pomme mktouba 9bel? Ah: "la pomme qu'elle a mangée". Ya3ni kan-accordiw m3aha: e. ~ الاستثناء: COD جاي قبل. سولو "شنو؟" من بعد الفعل. كلات شنو؟ la pomme. واش la pomme مكتوبة قبل؟ آه: "la pomme qu'elle a mangée". يعني كنطابقو معاها: زيد e.
ALT: Quand tu écris « mangé », as-tu déjà croisé la pomme dans la phrase ? Oui → tu sais qu'elle est féminine, tu l'accordes. Non → tu ne peux pas savoir, tu laisses. ~ When you write "mangé", have you already met the apple in the sentence? Yes → you know it's feminine, agree. No → you can't know yet, leave it. ~ Melli kat-ketbo "mangé", wach deja t-la9ito m3a la pomme f la phrase? Ah → 3reftou belli féminin, accordiw. La → mazal ma 3reftouch, khelliwha. ~ ملي كتكتبو "mangé"، واش ديجا تلاقيتو مع la pomme فالجملة؟ آه ← عرفتو بلي مؤنث، طابقو. لا ← مازال ما عرفتوش، خليوها.
doodle apple 110 110 110 green
text #c 285 210 46 green La pomme
text 600 210 46 black qu'elle a mangé
text #x 800 210 54 red e
carrow 790 165 560 40 340 165 red
text 560 60 28 red quoi ? la pomme ! ~ what? the apple! ~ chno? la pomme! ~ شنو؟ la pomme!
pulse #x
text 500 350 34 blue COD avant → accord ~ object before → agree ~ COD 9bel → accord ~ COD قبل ← accord
text 500 420 34 black COD après → rien ~ object after → nothing ~ COD mn be3d → walo ~ COD من بعد ← والو

STEP WIPE
SAY: Résumé, la méthode en 2 questions. Un : être ou avoir ? Si être, accorde avec le sujet. Si avoir, deux : le COD est-il avant ? Oui, accorde avec lui. Non, tu ne touches à rien. ~ Summary, the 2-question method. One: être or avoir? If être, agree with the subject. If avoir, two: is the object before? Yes, agree with it. No, touch nothing. ~ L-khoulasa, joj as2ila. Wa7ed: être wla avoir? Ila être, accordiw m3a le sujet. Ila avoir, joj: wach le COD 9bel? Ah, accordiw m3ah. La, ma t9isso walo. ~ الخلاصة، جوج أسئلة. واحد: être ولا avoir؟ إلا être، طابقو مع sujet. إلا avoir، جوج: واش COD قبل؟ آه، طابقو معاه. لا، ما تقيسو والو.
ALT: Comme un portier : « Tu es avec être ? Entre avec le sujet. Avec avoir ? Montre-moi ton COD… il est devant toi ? OK, entre avec lui. » ~ Like a doorman: "With être? Go in with the subject. With avoir? Show me your object… it's in front of you? Fine, go in with it." ~ B7al l-3essas: "Nta m3a être? Dkhol m3a le sujet. M3a avoir? Werrini le COD… 9eddamek? Wakha, dkhol m3ah." ~ بحال العساس: "مع être؟ دخل مع sujet. مع avoir؟ وريني COD… قدامك؟ واخا، دخل معاه."
text 500 50 36 black 1. être / avoir ?
arrow 430 80 280 150 blue
arrow 570 80 700 150 red
rect 130 160 260 80 blue
text 260 200 28 blue être → sujet ~ être → subject ~ être → le sujet ~ être → sujet
text 730 190 32 red 2. COD avant ? ~ 2. object before? ~ 2. le COD 9bel? ~ 2. COD قبل؟
arrow 680 225 590 320 green
arrow 780 225 860 320 black
rect 440 330 260 80 green
text 570 370 28 green accord avec COD ~ agree with object ~ accord m3a COD ~ accord مع COD
rect 750 330 220 80 black
text 860 370 28 black rien ~ nothing ~ walo ~ والو
text 570 460 24 green les lettres que j'ai écrites
text 860 460 24 black j'ai écrit deux lettres

KEY: Être → accord avec le sujet. ~ Être → agree with the subject. ~ Être → l'accord m3a le sujet. ~ être ← المطابقة مع sujet.
KEY: Avoir → accord avec le COD, seulement s'il est placé avant. ~ Avoir → agree with the direct object, only if it comes before. ~ Avoir → l'accord m3a le COD, ghir ila kan 9bel. ~ avoir ← المطابقة مع COD، غير إلا كان قبل.
KEY: Trouve le COD avec « qui ? » ou « quoi ? » après le verbe. ~ Find the direct object by asking "who?" or "what?" after the verb. ~ L9aw le COD b "chkoun?" wla "chno?" mn be3d le verbe. ~ لقاو COD ب "شكون؟" ولا "شنو؟" من بعد الفعل.

QUIZ: Les filles sont … ce matin. ~ Choose: Les filles sont … ce matin. ~ Khtaro: Les filles sont … ce matin. ~ ختارو: Les filles sont … ce matin.
- arrivé
- arrivés
+ arrivées
WHY: Être → accord avec « les filles » : féminin pluriel. ~ Être → agree with "les filles": feminine plural. ~ Être → m3a "les filles": féminin pluriel. ~ être ← مع "les filles": مؤنث جمع.
QUIZ: Les photos que j'ai … ~ Choose: Les photos que j'ai … ~ Khtaro: Les photos que j'ai … ~ ختارو: Les photos que j'ai …
- pris
+ prises
- prise
WHY: Pris quoi ? Les photos, et elles sont avant : féminin pluriel. ~ Took what? The photos, and they come before: feminine plural. ~ Pris chno? Les photos, w homa 9bel: féminin pluriel. ~ pris شنو؟ les photos، وهما قبل: مؤنث جمع.
QUIZ: Elle a … ses clés. ~ Choose: Elle a … ses clés. ~ Khtaro: Elle a … ses clés. ~ ختارو: Elle a … ses clés.
+ perdu
- perdue
- perdues
WHY: Avec avoir, le COD « ses clés » est après : on ne touche à rien. ~ With avoir, the object "ses clés" comes after: touch nothing. ~ M3a avoir, le COD "ses clés" mn be3d: walo. ~ مع avoir، COD "ses clés" من بعد: والو.

CARD: Participe passé avec être ? ~ Past participle with être? ~ Participe passé m3a être? ~ participe passé مع être؟ || Accord avec le sujet ~ Agrees with the subject ~ L'accord m3a le sujet ~ المطابقة مع sujet
CARD: Participe passé avec avoir ? ~ Past participle with avoir? ~ Participe passé m3a avoir? ~ participe passé مع avoir؟ || Accord avec le COD s'il est avant ~ Agrees with the object if it comes before ~ L'accord m3a le COD ila kan 9bel ~ المطابقة مع COD إلا كان قبل
CARD: La lettre que j'ai écri… || écrite
`;

export const perfect = String.raw`
ID: perfect
SUBJECT: anglais
TITLE: Present perfect ou past simple ? ~ Present perfect or past simple? ~ Present perfect wla past simple? ~ Present perfect ولا past simple؟
HOOK: Porte fermée, porte ouverte. ~ Closed door, open door. ~ Bab mesdoud, bab me7loul. ~ باب مسدود، باب محلول.
VIDEO: present perfect past simple différence explication ~ present perfect vs past simple ~ present perfect past simple darija ~ present perfect past simple بالدارجة

STEP
SAY: Le past simple, c'est une porte fermée : l'action est finie, à un moment précis. « I visited Fes in 2019. » 2019 est terminé, on ferme la porte. ~ The past simple is a closed door: the action is finished, at a precise time. "I visited Fes in 2019." 2019 is over, the door is shut. ~ Le past simple howa bab mesdoud: l-7aja salat, f we9t m7edded. "I visited Fes in 2019." 2019 salat, sedd l-bab. ~ past simple هو باب مسدود: الحاجة سالات، فوقت محدد. "I visited Fes in 2019." 2019 سالات، سد الباب.
ALT: C'est une photo dans un album : une date est écrite dessous. ~ It's a photo in an album, with a date written under it. ~ B7al tswira f l'album: mktoub te7tha t-tarikh. ~ بحال تصويرة فالألبوم: مكتوب تحتها التاريخ.
line #tl 100 300 900 300 black
arrow 880 300 920 300 black
text 880 350 28 black now ~ now ~ now (daba) ~ now (دابا)
doodle #d door 300 190 170 red
line 300 290 300 312 red
text 300 350 32 red 2019
text #s 500 460 42 blue I visited Fes in 2019.
underline #s red

STEP WIPE
SAY: Le present perfect, c'est une porte ouverte entre le passé et maintenant. « I have lost my keys » : je les ai perdues, et maintenant je suis bloqué dehors. Le résultat compte encore. ~ The present perfect is an open door between the past and now. "I have lost my keys": I lost them, and now I'm stuck outside. The result still matters. ~ Le present perfect howa bab me7loul bin l-madi w daba. "I have lost my keys": dda3o liya s-swaret, w daba ana 3la berra. N-natija mazal kat-hemm. ~ present perfect هو باب محلول بين الماضي ودابا. "I have lost my keys": ضاعو ليا السوارت، ودابا أنا على برا. النتيجة مازال كتهم.
ALT: C'est une story encore visible, pas une vieille photo : ça touche ton présent. ~ It's a story that's still up, not an old photo: it touches your present. ~ B7al story mazala bayna, machi tswira 9dima: katmess l-7ader dyalkom. ~ بحال ستوري مازالا باينة، ماشي تصويرة قديمة: كتمس الحاضر ديالكم.
line 100 300 900 300 black
text 880 350 28 black now
doodle key 260 210 120 green
carrow #lk 300 180 580 40 850 280 green
flow #lk green 7 1.4
doodle sad 880 190 100 black
text #s 500 460 42 blue I have lost my keys.
text #f 500 520 28 green have / has + participe passé ~ have / has + past participle ~ have / has + participe passé ~ have / has + participe passé

STEP WIPE
SAY: Les mots magiques. Yesterday, ago, last week, in 2019 : date finie, donc past simple. Since, for, already, yet, ever, never, just : lien avec maintenant, donc present perfect. ~ The magic words. Yesterday, ago, last week, in 2019: finished time, so past simple. Since, for, already, yet, ever, never, just: linked to now, so present perfect. ~ L-kelmat s-s7ryin. Yesterday, ago, last week, in 2019: we9t sala, ya3ni past simple. Since, for, already, yet, ever, never, just: mrebtin b daba, ya3ni present perfect. ~ الكلمات السحرية. yesterday، ago، last week، in 2019: وقت سالا، يعني past simple. since، for، already، yet، ever، never، just: مربوطين بدابا، يعني present perfect.
ALT: Si tu peux répondre à « quand exactement ? », past simple. Sinon, present perfect. ~ If you can answer "when exactly?", past simple. If not, present perfect. ~ Ila n9edro njawbo 3la "imta b ddebt?", past simple. Ila la, present perfect. ~ إلا نقدرو نجاوبو على "إمتى بالضبط؟"، past simple. إلا لا، present perfect.
text #a 260 60 36 red past simple
text #b 740 60 36 green present perfect
line 500 40 500 520 black dashed
text 260 160 32 black yesterday
text 260 230 32 black two days ago
text 260 300 32 black last week
text 260 370 32 black in 2019
text 740 160 32 black since / for
text 740 230 32 black already / yet
text 740 300 32 black ever / never
text 740 370 32 black just
doodle lock 260 460 90 red
doodle door 740 460 100 green

STEP WIPE
SAY: Since ou for ? Since donne le point de départ : since 2020. For donne la durée : for 5 years. En français et en darija c'est le même mot, « depuis », « hadi », alors attention ! ~ Since or for? Since gives the starting point: since 2020. For gives the length: for 5 years. French and Darija use one word for both, so watch out! ~ Since wla for? Since kat3ti l-bdaya: since 2020 (mn 2020). For kat3ti l-modda: for 5 years (hadi 5 snin). F l-français "depuis" l joj, rdo l-bal! ~ since ولا for؟ since كتعطي البداية: since 2020 (من 2020). for كتعطي المدة: for 5 years (هادي 5 سنين). فالفرنسية "depuis" لجوج، ردو البال!
ALT: Since = un point sur la ligne. For = un morceau de ficelle mesuré. ~ Since = a pin on the line. For = a measured piece of string. ~ Since = no9ta f l-khet. For = tarf dyal l-khit m3ebber. ~ since = نقطة فالخط. for = طرف ديال الخيط معبر.
line 120 280 880 280 black
text 880 330 28 black now
circle #p 260 280 12 red fill
text 260 330 32 red 2020
text #s 260 190 40 red since 2020
line #dur 262 240 870 240 green
flow #dur green 6 1
text 600 195 40 green for 5 years
text 500 450 42 blue I have lived here since 2020.
ring #s red

STEP WIPE
SAY: À toi de comparer. « Did you eat yesterday? » : hier, fini. « Have you eaten yet? » : est-ce que tu as faim maintenant ? Même verbe, deux portes différentes. ~ Compare them yourself. "Did you eat yesterday?": yesterday, over. "Have you eaten yet?": are you hungry now? Same verb, two different doors. ~ 9arno daba. "Did you eat yesterday?": lbare7, sala. "Have you eaten yet?": wach jou3 daba? Nefs le verbe, joj bwab mkhtalfin. ~ قارنو دابا. "Did you eat yesterday?": البارح، سالا. "Have you eaten yet?": واش الجوع دابا؟ نفس الفعل، جوج بواب مختالفين.
ALT: La mère demande « have you eaten? » : elle ne veut pas une histoire, elle veut savoir si elle doit remplir ton assiette maintenant. ~ When your mum asks "have you eaten?", she doesn't want a story, she wants to know whether to fill your plate now. ~ Mmi melli kat-gol "have you eaten?": ma bghatch l-9essa, bghat t3ref wach t3emmer t-tebsil daba. ~ مي ملي كتگول "have you eaten?": ما بغاتش القصة، بغات تعرف واش تعمر الطبسيل دابا.
doodle lock 200 150 130 red
text #a 580 150 42 red Did you eat yesterday?
line 100 270 900 270 black dashed
doodle door 200 400 150 green
text #b 580 400 42 green Have you eaten yet?
underline #a red
underline #b green

KEY: Moment précis et fini → past simple. ~ Precise, finished time → past simple. ~ We9t m7edded w sala → past simple. ~ وقت محدد وسالا ← past simple.
KEY: Lien avec maintenant (résultat, expérience, durée) → present perfect. ~ Link with now (result, experience, duration) → present perfect. ~ Mrbout b daba (natija, tejriba, modda) → present perfect. ~ مربوط بدابا (نتيجة، تجربة، مدة) ← present perfect.
KEY: Since + point de départ, for + durée. ~ Since + starting point, for + duration. ~ Since + l-bdaya, for + l-modda. ~ since + البداية، for + المدة.

QUIZ: I … my homework two hours ago.
+ finished
- have finished
- has finished
WHY: « Ago » = moment fini → past simple. ~ "Ago" = finished time → past simple. ~ "Ago" = we9t sala → past simple. ~ "ago" = وقت سالا ← past simple.
QUIZ: She … in Rabat since 2018.
- lived
- lives
+ has lived
WHY: Since : ça a commencé en 2018 et ça continue. ~ Since: it began in 2018 and continues. ~ Since: bda f 2018 w mazal. ~ since: بدا ف 2018 ومازال.
QUIZ: … you ever … couscous?
- Did / eat
+ Have / eaten
- Do / eaten
WHY: « Ever » parle d'expérience de vie, sans date. ~ "Ever" is about life experience, with no date. ~ "Ever" kat-hder 3la tejriba f l-7ayat, bla tarikh. ~ "ever" كتهضر على تجربة فالحياة، بلا تاريخ.
QUIZ: We have been friends … ten years.
- since
+ for
- ago
WHY: Dix ans est une durée → for. ~ Ten years is a duration → for. ~ 10 snin modda → for. ~ 10 سنين مدة ← for.

CARD: yesterday, ago, last… → ? || past simple
CARD: since / for / already / yet → ? || present perfect
CARD: Since ou for : « 3 months » ? ~ Since or for: "3 months"? ~ Since wla for: "3 months"? ~ since ولا for: "3 months"؟ || for 3 months
CARD: Forme du present perfect ? ~ Form of the present perfect? ~ Kifach kay-tsawb present perfect? ~ كيفاش كيتصاوب present perfect؟ || have / has + participe passé (eaten, lost, gone) ~ have / has + past participle (eaten, lost, gone) ~ have / has + participe passé (eaten, lost, gone) ~ have / has + participe passé (eaten, lost, gone)
`;
