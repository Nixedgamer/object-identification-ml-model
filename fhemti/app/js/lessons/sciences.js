export const ohm = String.raw`
ID: ohm
SUBJECT: physique
TITLE: La loi d'Ohm ~ Ohm's law ~ La loi d'Ohm ~ قانون أوم
HOOK: L'électricité, c'est de l'eau dans un tuyau. ~ Electricity is water in a pipe. ~ D-dow b7al l-ma f t-tiyyou. ~ الضو بحال الما فالتييو.
VIDEO: loi d'Ohm explication simple ~ ohm's law explained animation ~ loi d'ohm darija ~ قانون أوم بالدارجة

STEP
SAY: Imagine un château d'eau. Plus il est haut, plus l'eau pousse fort. Cette poussée, c'est la tension U, en volts. ~ Picture a water tower. The higher it is, the harder the water pushes. That push is the voltage U, in volts. ~ T5eylo wa7ed château d'eau. Ma 7ed howa 3ali, l-ma kaydfe3 b jehd. Had d-def3a hiya la tension U, b les volts. ~ تخيلو واحد خزان الما عالي. ما حد هو عالي، الما كيدفع بجهد. هاد الدفعة هي التوتر U، بالفولت.
ALT: La tension, c'est l'envie de passer. À la sortie du stade, plus la foule pousse, plus la « tension » est grande. ~ Voltage is how badly it wants to get through. At the stadium exit, the harder the crowd pushes, the higher the "voltage". ~ La tension hiya ch7al bghaw ydouzo. F l-khorja dyal stade, ma 7ed n-nas kaydef3o, la tension kbira. ~ التوتر هو شحال بغاو يدوزو. فالخرجة ديال التيران، ما حد الناس كيدفعو، التوتر كبير.
rect #tank 120 70 180 110 blue fill
line 150 180 150 430 black
line 270 180 270 430 black
curve #pipe 210 180 210 440 640 430 blue
flow #pipe blue 9 1.6
arrow 60 430 60 80 red
text 60 465 36 red U
text #u 700 150 36 red tension U | (volts, V) ~ voltage U | (volts, V) ~ la tension U | (volts, V) ~ التوتر U | (فولت، V)
doodle drop 720 420 90 blue

STEP WIPE
SAY: Le débit, la quantité d'eau qui passe chaque seconde, c'est l'intensité I, en ampères. Et la résistance R, c'est un tuyau serré qui gêne le passage, en ohms. ~ The flow, how much passes each second, is the current I, in amperes. And the resistance R is a tight pipe that gets in the way, in ohms. ~ Ch7al dyal l-ma kaydouz f kol tanya, hiya l'intensité I, b les ampères. W la résistance R hiya tiyyou mziyyer li kay3e99el d-douzan, b les ohms. ~ شحال ديال الما كيدوز فكل ثانية، هي شدة التيار I، بالأمبير. والمقاومة R هي تييو مزير اللي كيعقل الدوزان، بالأوم.
ALT: Une route : I, c'est le nombre de voitures qui passent ; R, c'est le péage avec un seul guichet ouvert. ~ A road: I is how many cars go by; R is the toll with only one booth open. ~ Tri9: I hiya ch7al mn tomobil kat-douz; R howa l-péage fih guichet wa7ed me7loul. ~ طريق: I هي شحال من طوموبيل كتدوز؛ R هو البياج فيه شباك واحد محلول.
line 80 160 400 160 black
line 80 300 400 300 black
line 400 160 440 205 black
line 400 300 440 255 black
line 440 205 600 205 red
line 440 255 600 255 red
line 600 205 640 160 black
line 600 255 640 300 black
line 640 160 920 160 black
line 640 300 920 300 black
line #mid 80 230 920 230 blue dashed
flow #mid blue 14 1.4
text 230 110 34 blue I (ampères, A) ~ I (amperes, A) ~ I (ampères, A) ~ I (أمبير، A)
text 520 350 34 red R (ohms, Ω) ~ R (ohms, Ω) ~ R (ohms, Ω) ~ R (أوم، Ω)
text 500 450 28 black serré = résistance ~ tight = resistance ~ mziyyer = résistance ~ مزير = مقاومة

STEP WIPE
SAY: Dans un vrai circuit : la pile pousse, les électrons tournent, la lampe résiste et s'allume. Les trois sont liés par une seule formule : U = R × I. ~ In a real circuit: the battery pushes, the electrons go round, the lamp resists and lights up. One formula ties all three: U = R × I. ~ F un circuit d bessa7: la pile katdfe3, les électrons kay-douro, la lampe kat9awem w katche3el. B tlata mrebtin b formule we7da: U = R × I. ~ فدارة بصح: البيل كتدفع، الإلكترونات كيدورو، اللامبة كتقاوم وكتشعل. بتلاتة مربوطين بصيغة وحدة: U = R × I.
ALT: Pousse plus fort (U monte), il en passe plus (I monte). Serre le tuyau (R monte), il en passe moins (I baisse). ~ Push harder (U up), more gets through (I up). Tighten the pipe (R up), less gets through (I down). ~ Dfe3 b jehd (U tal3a), kaydouz kter (I tal3a). Ziyyer t-tiyyou (R tal3a), kaydouz 9ell (I habta). ~ دفع بجهد (U طالعة)، كيدوز كتر (I طالعة). زير التييو (R طالعة)، كيدوز قل (I هابطة).
poly #wire black open 232,410 120,410 120,130 540,130 540,410 326,410
doodle battery 280 409 110 red
doodle lamp 330 130 110 yellow
flow #wire blue 14 1.5
text 280 480 30 red U
text 330 215 30 black R
text 580 270 34 blue I
formula #f 780 260 60 black U=R\times I
ring #f red

STEP WIPE
SAY: L'astuce du triangle : cache ce que tu cherches avec ton doigt. Tu caches I ? Il reste U sur R. Tu caches R ? U sur I. Tu caches U ? R fois I. ~ The triangle trick: cover what you're looking for with your finger. Cover I? You see U over R. Cover R? U over I. Cover U? R times I. ~ L-astuce dyal le triangle: ghetti b seb3ek dakchi li kat9elleb 3lih. Ghettiti I? Kayb9a U 3la R. Ghettiti R? U 3la I. Ghettiti U? R f I. ~ الحيلة ديال المثلث: غطي بصبعك داكشي اللي كتقلب عليه. غطيتي I؟ كيبقى U على R. غطيتي R؟ U على I. غطيتي U؟ R ف I.
ALT: Retiens « U est Unique en haut », et R et I partagent la même chambre en bas. ~ Remember: U sits alone upstairs, and R and I share the room downstairs. ~ 39elo: U sakna bou7dha l-fo9, w R w I sharkin l-bit l-te7t. ~ عقلو: U ساكنة بوحدها الفوق، و R و I شاركين البيت لتحت.
poly #tri blue 300,80 110,420 490,420
line 205 250 395 250 blue
line 300 250 300 420 blue
text #tu 300 180 64 red U
text #tr 215 340 60 black R
text #tip 390 340 60 green I
pulse #tip
formula 760 140 42 green I=\frac{U}{R}
formula 760 280 42 black R=\frac{U}{I}
formula 760 410 42 red U=R\times I

STEP WIPE
SAY: Exemple : une pile de 12 V et une résistance de 6 Ω. I = 12 ÷ 6 = 2 ampères. Et si R devient presque 0 ? I explose : c'est le court-circuit, voilà pourquoi ça brûle. ~ Example: a 12 V battery and a 6 Ω resistor. I = 12 ÷ 6 = 2 amperes. And if R drops to almost 0? I explodes: that's a short circuit, and that's why things burn. ~ Exemple: pile dyal 12 V w résistance dyal 6 Ω. I = 12 ÷ 6 = 2 ampères. W ila R wellat 9rib 0? I kat-tla3 bezzaf: hada howa le court-circuit, 3la dakchi kat7re9. ~ مثال: بيل ديال 12 فولت ومقاومة ديال 6 أوم. I = 12 ÷ 6 = 2 أمبير. وإلا R ولات قريب 0؟ I كتطلع بزاف: هادا هو الكورسيركوي، على داكشي كتحرق.
ALT: Court-circuit = quelqu'un a enlevé le péage : toutes les voitures foncent en même temps, et ça crashe. ~ Short circuit = someone removed the toll: every car rushes at once, and it crashes. ~ Court-circuit = chi wa7ed 7eyyed l-péage: ga3 t-tomobilat daw da9a we7da, w wa9e3 l-accident. ~ كورسيركوي = شي واحد حيد البياج: گاع الطوموبيلات داو دقة وحدة، وكتوقع الكسيدة.
formula 300 120 42 black I=\frac{U}{R}=\frac{12}{6}
formula #r 300 260 50 green I=2\text{ A}
ring #r red
line 540 60 540 480 black dashed
formula 770 120 38 red R\to 0
formula 770 210 38 red I\to\infty
doodle fire 770 360 150 red
text 770 475 28 red court-circuit ! ~ short circuit! ~ court-circuit! ~ كورسيركوي!

KEY: U = R × I : tension (V) = résistance (Ω) × intensité (A). ~ U = R × I: voltage (V) = resistance (Ω) × current (A). ~ U = R × I: la tension (V) = la résistance (Ω) × l'intensité (A). ~ U = R × I: التوتر (V) = المقاومة (Ω) × شدة التيار (A).
KEY: À U constante, si R double, I est divisée par 2. ~ At constant U, if R doubles, I is halved. ~ Ila U ma tbeddlatch, w R tdeblat, I kat-n9es l ness. ~ إلا U ما تبدلاتش، و R تدوبلات، I كتنقص للنص.
KEY: Convertis toujours en V, Ω et A avant de calculer (20 mA = 0,02 A). ~ Always convert to V, Ω and A before computing (20 mA = 0.02 A). ~ Dima 7ewlo l V, Ω w A 9bel ma t7esbo (20 mA = 0,02 A). ~ ديما حولو ل V و Ω و A قبل ما تحسبو (20 mA = 0,02 A).
PLAY: ohm

QUIZ: U = 24 V, R = 8 Ω. I = ?
+ 3 A
- 192 A
- 0,33 A
WHY: On cache I : U ÷ R = 24 ÷ 8 = 3. ~ Cover I: U ÷ R = 24 ÷ 8 = 3. ~ Ghetti I: U ÷ R = 24 ÷ 8 = 3. ~ غطي I: U ÷ R = 24 ÷ 8 = 3.
QUIZ: On garde la même pile et on double R. Que fait I ? ~ Same battery, R doubled. What does I do? ~ Nefs la pile, w R doublina. Chno kat-dir I? ~ نفس البيل، و R دوبلناها. شنو كدير I؟
- Elle double ~ It doubles ~ Kat-double ~ كتدوبل
+ Elle est divisée par 2 ~ It is halved ~ Kat-9sem 3la 2 ~ كتقسم على 2
- Elle ne change pas ~ No change ~ Ma katbeddelch ~ ما كتبدلش
WHY: I = U/R : si le bas double, le résultat est divisé par 2. ~ I = U/R: double the bottom, halve the result. ~ I = U/R: ila l-te7t tdebla, n-natija kat-9sem 3la 2. ~ I = U/R: إلا التحت تدوبل، النتيجة كتقسم على 2.
QUIZ: Un court-circuit, c'est… ~ A short circuit is… ~ Court-circuit howa… ~ كورسيركوي هو…
- Une résistance très grande ~ A very large resistance ~ Résistance kbira bezzaf ~ مقاومة كبيرة بزاف
+ Une résistance presque nulle ~ An almost zero resistance ~ Résistance 9riba l 0 ~ مقاومة قريبة ل 0
- Une pile vide ~ A dead battery ~ Pile khawya ~ بيل خاوية
WHY: R ≈ 0 donc I = U/R devient énorme : échauffement et danger. ~ R ≈ 0 so I = U/R becomes huge: heat and danger. ~ R ≈ 0 ya3ni I = U/R katwelli kbira bezzaf: skhana w khatar. ~ R ≈ 0 يعني I = U/R كتولي كبيرة بزاف: سخانة وخطر.

CARD: Loi d'Ohm ? ~ Ohm's law? ~ La loi d'Ohm? ~ قانون أوم؟ || U = R × I
CARD: Unité de la résistance ? ~ Unit of resistance? ~ L'unité dyal la résistance? ~ الوحدة ديال المقاومة؟ || L'ohm (Ω) ~ The ohm (Ω) ~ L'ohm (Ω) ~ الأوم (Ω)
CARD: I = ? (triangle ~ I = ? (triangle) ~ I = ? (triangle) ~ I = ؟ (المثلث) || U ÷ R
CARD: 1 A = … mA || 1000 mA
`.replace('(triangle ~ I', '(triangle) ~ I');

export const photosynthese = String.raw`
ID: photosynthese
SUBJECT: svt
TITLE: La photosynthèse ~ Photosynthesis ~ La photosynthèse (t-terkib d-daw2i) ~ التركيب الضوئي
HOOK: Comment une plante cuisine avec du soleil. ~ How a plant cooks with sunlight. ~ Kifach n-nebta kat-tiyeb b ch-chems. ~ كيفاش النبتة كطيب بالشمس.
VIDEO: photosynthèse explication animation ~ photosynthesis animation ~ photosynthèse darija svt ~ التركيب الضوئي بالدارجة

STEP
SAY: Un tajine, il faut des ingrédients et du feu. La plante fait pareil : ses ingrédients sont l'eau et le gaz carbonique, et son feu, c'est la lumière du soleil. ~ A tajine needs ingredients and fire. A plant is the same: its ingredients are water and carbon dioxide, and its fire is sunlight. ~ T-tajine khasso l-9wam w l-3afya. N-nebta b7al b7al: l-9wam dyalha l-ma w le CO₂, w l-3afya dyalha hiya d-dow dyal ch-chems. ~ الطاجين خاصو القوام والعافية. النبتة بحال بحال: القوام ديالها الما و CO₂، والعافية ديالها هي الضو ديال الشمس.
ALT: Pense à un panneau solaire qui, au lieu de charger une batterie, fabrique du sucre. ~ Think of a solar panel that makes sugar instead of charging a battery. ~ T5eylo panneau solaire li f blast ma ychargi batterie, kaysne3 s-sokker. ~ تخيلو بانو سولير اللي فبلاصت ما يشارجي باطري، كيصنع السكر.
doodle #sun sun 170 120 170 yellow
doodle #pl plant 500 320 300 green
arrow #ray 260 175 420 250 yellow
text 170 235 28 yellow lumière ~ light ~ d-dow ~ الضو
text 800 120 32 blue CO₂
arrow 760 145 610 235 blue
text 575 505 32 blue H₂O (eau ~ H₂O (water) ~ H₂O (l-ma) ~ H₂O (الما)
arrow 440 500 480 460 blue

STEP WIPE
SAY: Zoom dans la feuille. L'eau arrive par les racines, le CO₂ entre par de petites bouches, les stomates. Le vert, c'est la chlorophylle, dans les chloroplastes : c'est elle qui attrape la lumière. ~ Zoom into the leaf. Water comes up from the roots, CO₂ enters through tiny mouths called stomata. The green is chlorophyll, in the chloroplasts: it catches the light. ~ Zoom f l-wer9a. L-ma jay mn j-jdour, w le CO₂ kaydkhol mn fwame sghar, les stomates. L-khdar howa la chlorophylle, f les chloroplastes: hiya li katched d-dow. ~ زوم فالورقة. الما جاي من الجدور، و CO₂ كيدخل من فوام صغار، الثغور. الخضر هو اليخضور (الكلوروفيل)، فالبلاستيدات: هو اللي كيشد الضو.
ALT: La feuille est une cuisine : les stomates sont les fenêtres, les racines la plomberie, et la chlorophylle, la plaque de cuisson. ~ The leaf is a kitchen: stomata are the windows, roots the plumbing, chlorophyll the stove. ~ L-wer9a hiya kouzina: les stomates homa ch-chrajem, j-jdour homa r-robini, w la chlorophylle hiya l-bouta. ~ الورقة هي كوزينة: الثغور هما الشراجم، الجدور هما الروبيني، واليخضور هو البوطة.
doodle #leaf leaf 330 290 420 green
ellipse #ch 330 260 60 32 green fill
text 700 100 30 green chlorophylle | (attrape la lumière) ~ chlorophyll | (catches light) ~ la chlorophylle | (katched d-dow) ~ اليخضور | (كيشد الضو)
carrow 580 120 470 140 385 235 green
arrow 760 330 520 300 blue
text 850 330 32 blue CO₂
text 850 370 24 black stomates ~ stomata ~ les stomates ~ الثغور
arrow 90 490 170 445 blue
text 60 515 28 blue H₂O

STEP WIPE
SAY: Le plat est prêt ! La plante sort deux choses : le glucose, du sucre qu'elle garde pour grandir, et l'oxygène O₂, qu'elle rejette… et que nous respirons. ~ Dinner is ready! The plant makes two things: glucose, a sugar it keeps to grow, and oxygen O₂, which it releases… and which we breathe. ~ L-makla wejdat! N-nebta kat-khrrej joj 7wayej: le glucose, sokker kat-khellih bach tekber, w l'oxygène O₂ li kat-lo7o… w 7na kan-tnefso bih. ~ الماكلة وجدات! النبتة كتخرج جوج حوايج: الگليكوز، سكر كتخليه باش تكبر، والأكسجين O₂ اللي كتلوحو… وحنا كنتنفسو بيه.
ALT: Le glucose, c'est le tajine ; l'oxygène, c'est la vapeur qui s'échappe. La vapeur de la plante, c'est notre air ! ~ Glucose is the tajine; oxygen is the steam that escapes. The plant's steam is our air! ~ Le glucose howa t-tajine; l'oxygène howa l-bkhar li kayhreb. L-bkhar dyal n-nebta howa l-hwa dyalna! ~ الگليكوز هو الطاجين؛ الأكسجين هو البخار اللي كيهرب. البخار ديال النبتة هو الهوا ديالنا!
doodle plant 300 320 280 green
arrow 390 240 560 150 red
text #o 640 135 46 red O₂
arrow 640 170 760 270 red
doodle person 800 350 180 black
text 800 470 26 black on respire ~ we breathe ~ kan-tnefso ~ كنتنفسو
text #g 300 510 34 green glucose C₆H₁₂O₆ ~ glucose C₆H₁₂O₆ ~ glucose C₆H₁₂O₆ ~ الگليكوز C₆H₁₂O₆
underline #g red

STEP WIPE
SAY: L'équation bilan à connaître par cœur : 6 CO₂ + 6 H₂O, avec la lumière, donnent C₆H₁₂O₆ + 6 O₂. Astuce : 6, 6, puis 1 sucre, puis encore 6. ~ The equation to know by heart: 6 CO₂ + 6 H₂O, with light, give C₆H₁₂O₆ + 6 O₂. Trick: 6, 6, then 1 sugar, then 6 again. ~ L'équation li khassha t7fed: 6 CO₂ + 6 H₂O, m3a d-dow, kay3tiw C₆H₁₂O₆ + 6 O₂. Astuce: 6, 6, mn be3d sokkra we7da, mn be3d 6. ~ المعادلة اللي خاصها تحفظ: 6 CO₂ + 6 H₂O، مع الضو، كيعطيو C₆H₁₂O₆ + 6 O₂. الحيلة: 6، 6، من بعد سكرة وحدة، من بعد 6.
ALT: Compte les atomes : 6 carbones à gauche, 6 à droite. Rien ne disparaît, tout change de place. ~ Count the atoms: 6 carbons on the left, 6 on the right. Nothing vanishes, everything just moves. ~ 7esbo les atomes: 6 carbones f l-iser, 6 f l-imen. 7ta 7aja ma kat-ghber, ghir kat-beddel l-blassa. ~ حسبو الذرات: 6 كاربون فاليسر، 6 فاليمن. حتى حاجة ما كتغبر، غير كتبدل البلاصة.
formula #e 500 170 44 black 6\,CO_2+6\,H_2O\;\xrightarrow{\;\text{☀}\;}\;C_6H_{12}O_6+6\,O_2
line 130 260 400 260 blue
text 265 300 28 blue entre ~ goes in ~ kaydkhol ~ كيدخل
line 580 260 880 260 green
text 730 300 28 green sort ~ comes out ~ kaykhroj ~ كيخرج
text #tr 500 420 56 red 6 · 6 · 1 · 6
ring #tr red

STEP WIPE
SAY: Le piège classique : la plante respire aussi, jour ET nuit. Le jour, la photosynthèse est plus forte, donc elle libère de l'O₂. La nuit, sans lumière, il ne reste que la respiration. ~ The classic trap: plants breathe too, day AND night. By day photosynthesis is stronger, so they release O₂. At night, with no light, only respiration is left. ~ L-fekh l-ma3rouf: n-nebta 7ta hiya kat-tnefes, n-nhar w l-lil. N-nhar, la photosynthèse 9wa, 3la dakchi katkhrrej O₂. F l-lil, bla dow, katb9a ghir la respiration. ~ الفخ المعروف: النبتة حتى هي كتنفس، النهار والليل. النهار، التركيب الضوئي قوى، على داكشي كتخرج O₂. فالليل، بلا ضو، كيبقى غير التنفس.
ALT: Le jour, la cuisine produit plus qu'on ne mange. La nuit, la cuisine est fermée, mais on continue à manger. ~ By day the kitchen makes more than gets eaten. At night the kitchen is closed, but eating goes on. ~ N-nhar, l-kouzina kat-tiyeb kter ma kan-aklo. F l-lil, l-kouzina mesdouda, walakin mazal kan-aklo. ~ النهار، الكوزينة كطيب كتر ما كناكلو. فالليل، الكوزينة مسدودة، ولكن مازال كناكلو.
line 500 60 500 500 black dashed
doodle sun 250 120 120 yellow
doodle plant 250 320 180 green
text #j 250 470 30 green ↑ O₂  ↓ CO₂
doodle moon 750 120 110 blue
doodle plant 750 320 180 green
text #n 750 470 30 red ↓ O₂  ↑ CO₂
ring #n red

KEY: 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂ ~ 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂ ~ 6 CO₂ + 6 H₂O + d-dow → C₆H₁₂O₆ + 6 O₂ ~ 6 CO₂ + 6 H₂O + الضو → C₆H₁₂O₆ + 6 O₂
KEY: Ça se passe dans les chloroplastes, grâce à la chlorophylle. ~ It happens in the chloroplasts, thanks to chlorophyll. ~ Kat-w9e3 f les chloroplastes, b la chlorophylle. ~ كتوقع فالبلاستيدات الخضراء، باليخضور.
KEY: La respiration continue jour et nuit ; la photosynthèse a besoin de lumière. ~ Respiration goes on day and night; photosynthesis needs light. ~ La respiration khddama n-nhar w l-lil; la photosynthèse khassha d-dow. ~ التنفس خدام النهار والليل؛ التركيب الضوئي خاصو الضو.
PLAY: photo

QUIZ: Quel gaz la plante absorbe-t-elle pour la photosynthèse ? ~ Which gas does the plant take in for photosynthesis? ~ Ina gaz katched n-nebta l la photosynthèse? ~ أينا غاز كتشد النبتة للتركيب الضوئي؟
- O₂
+ CO₂
- N₂
WHY: Le CO₂ est l'ingrédient, l'O₂ est rejeté. ~ CO₂ is the ingredient, O₂ is released. ~ Le CO₂ howa l-9wam, w l'O₂ kaykhroj. ~ CO₂ هو القوام، و O₂ كيخرج.
QUIZ: La nuit, la plante… ~ At night, the plant… ~ F l-lil, n-nebta… ~ فالليل، النبتة…
+ Respire seulement ~ Only respires ~ Kat-tnefes ghir ~ كتنفس غير
- Fait plus de photosynthèse ~ Does more photosynthesis ~ Kat-dir la photosynthèse kter ~ كدير التركيب الضوئي كتر
- Ne fait rien ~ Does nothing ~ Ma kat-dir walo ~ ما كدير والو
WHY: Pas de lumière, pas de photosynthèse. Mais la respiration ne s'arrête jamais. ~ No light, no photosynthesis. But respiration never stops. ~ Bla dow, bla photosynthèse. Walakin la respiration 3mmerha ma kat-we9ef. ~ بلا ضو، بلا تركيب ضوئي. ولكن التنفس عمرو ما كيوقف.
QUIZ: Pourquoi les feuilles sont-elles vertes ? ~ Why are leaves green? ~ 3lach l-wra9 khdar? ~ علاش الوراق خضر؟
- La chlorophylle absorbe surtout le vert ~ Chlorophyll absorbs mostly green ~ La chlorophylle katched l-khdar ~ اليخضور كيشد الخضر
+ La chlorophylle absorbe surtout le rouge et le bleu, et renvoie du vert ~ Chlorophyll absorbs mostly red and blue and sends back green ~ La chlorophylle katched l-7mer w z-zre9, w katrejje3 l-khdar ~ اليخضور كيشد الحمر والزرق، وكيرجع الخضر
- L'eau est verte ~ Water is green ~ L-ma khder ~ الما خضر
WHY: On voit la couleur qui est renvoyée, pas celle qui est absorbée. ~ We see the colour that is sent back, not the one absorbed. ~ Kan-chofo l-lown li kayrje3, machi li katched. ~ كنشوفو اللون اللي كيرجع، ماشي اللي كيتشد.

CARD: Équation de la photosynthèse ? ~ Photosynthesis equation? ~ L'équation dyal la photosynthèse? ~ معادلة التركيب الضوئي؟ || 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂
CARD: Où a lieu la photosynthèse ? ~ Where does photosynthesis happen? ~ Fin kat-w9e3 la photosynthèse? ~ فين كيوقع التركيب الضوئي؟ || Dans les chloroplastes ~ In the chloroplasts ~ F les chloroplastes ~ فالبلاستيدات الخضراء
CARD: Rôle des stomates ? ~ What do stomata do? ~ Chno kay-diro les stomates? ~ شنو كيديرو الثغور؟ || Laisser entrer le CO₂ et sortir l'O₂ et la vapeur d'eau ~ Let CO₂ in, and O₂ and water vapour out ~ Kaydkhlo CO₂ w kaykhrrjo O₂ w l-bkhar ~ كيدخلو CO₂ وكيخرجو O₂ والبخار
`.replace('H₂O (eau ~', 'H₂O (eau) ~');

export const mole = String.raw`
ID: mole
SUBJECT: chimie
TITLE: La mole, enfin claire ~ The mole, finally clear ~ La mole, daba wad7a ~ المول، دابا واضحة
HOOK: Une « douzaine » de chimiste, mais en très, très grand. ~ A chemist's "dozen", only much, much bigger. ~ "Tezzina" dyal chimiste, walakin kbiiira. ~ "طزينة" ديال الكيميائي، ولكن كبييرة.
VIDEO: la mole chimie explication simple ~ the mole chemistry explained ~ la mole chimie darija ~ المول كيمياء بالدارجة

STEP
SAY: Tu dis « une douzaine d'œufs », pas « douze œufs séparés ». Une douzaine, c'est un paquet de 12. La mole, c'est exactement la même idée : un paquet, mais d'atomes. ~ You say "a dozen eggs". A dozen is a pack of 12. A mole is exactly the same idea: a pack, but of atoms. ~ Kat-golo "tezzina dyal l-bid". Tezzina hiya paquet fih 12. La mole nefs l-fikra b ddebt: paquet, walakin dyal les atomes. ~ كتقولو "طزينة ديال البيض". الطزينة هي باكية فيها 12. المول نفس الفكرة بالضبط: باكية، ولكن ديال الذرات.
ALT: Une paire = 2, une douzaine = 12, une ramette = 500 feuilles, une mole = un nombre géant. Juste un nom de paquet ! ~ A pair = 2, a dozen = 12, a ream = 500 sheets, a mole = a giant number. Just the name of a pack! ~ Zouja = 2, tezzina = 12, rama dyal l-wra9 = 500, mole = ra9m kbir bezzaf. Ghir smiya dyal paquet! ~ زوجة = 2، طزينة = 12، راما ديال الوراق = 500، مول = رقم كبير بزاف. غير سمية ديال باكية!
doodle egg 130 150 90 yellow
doodle egg 210 150 90 yellow
doodle egg 290 150 90 yellow
doodle egg 370 150 90 yellow
text 250 240 34 black … × 12 = 1 douzaine ~ … × 12 = 1 dozen ~ … × 12 = 1 tezzina ~ طزينة وحدة = 12 بيضة
line 100 300 900 300 black dashed
circle 130 390 16 blue fill
circle 190 420 16 blue fill
circle 250 380 16 blue fill
circle 310 425 16 blue fill
circle 370 390 16 blue fill
text #m 680 400 36 red paquet géant = 1 mole ~ giant pack = 1 mole ~ paquet kbir = 1 mole ~ باكية كبيرة = 1 مول
ring #m red

STEP WIPE
SAY: Ce paquet contient 6,02 × 10²³ particules. C'est le nombre d'Avogadro. Pourquoi si grand ? Parce que les atomes sont minuscules : il en faut autant pour avoir quelques grammes. ~ That pack holds 6.02 × 10²³ particles. It's Avogadro's number. Why so big? Because atoms are tiny: you need that many to get a few grams. ~ Had l-paquet fih 6,02 × 10²³. Smito le nombre d'Avogadro. 3lach kbir hakka? 7it les atomes sghar bezzaf: khass had l-3adad bach yjiw chi gramat. ~ هاد الباكية فيها 6,02 × 10²³. سميتو عدد أفوغادرو. علاش كبير هكا؟ حيت الذرات صغار بزاف: خاص هاد العدد باش يجيو شي گرامات.
ALT: Avec une mole de grains de blé, on recouvrirait tout le Maroc d'une couche plus haute que l'Everest. ~ With a mole of wheat grains you could bury all of Morocco under a layer taller than Everest. ~ B mole we7da dyal l-7boub dyal z-zre3, n9edro nghettiw l-Meghrib kamel b tab9a 3la mn l'Everest. ~ بمول وحدة ديال الحبوب ديال الزرع، نقدرو نغطيو المغرب كامل بطبقة على من الإيفريست.
formula #n 500 150 60 blue N_A=6{,}02\times10^{23}
underline #n red
text 500 260 30 black = 602 000 000 000 000 000 000 000
doodle atom 220 420 150 blue
text 380 420 40 black × N =
doodle flask 540 420 150 green
text 760 420 32 green quelques grammes ~ a few grams ~ chi gramat ~ شي گرامات

STEP WIPE
SAY: Comment compter ce qu'on ne voit pas ? On pèse ! Comme l'épicier : il ne compte pas les lentilles, il les pèse. Le poids d'une mole, c'est la masse molaire M, en g/mol, sur le tableau périodique. ~ How do you count what you can't see? You weigh it! Like the grocer: he doesn't count lentils, he weighs them. The mass of one mole is the molar mass M, in g/mol, from the periodic table. ~ Kifach n7esbo li ma kan-chofoch? Kan-wzno! B7al moul l-7anout: ma kay7sebch l-3des 7ebba 7ebba, kaywezno. L-wzen dyal mole we7da howa la masse molaire M, b g/mol, mn le tableau périodique. ~ كيفاش نحسبو اللي ما كنشوفوش؟ كنوزنو! بحال مول الحانوت: ما كيحسبش العدس حبة حبة، كيوزنو. الوزن ديال مول وحدة هو الكتلة المولية M، ب g/mol، من الجدول الدوري.
ALT: Si une douzaine d'œufs pèse 720 g et que ton panier pèse 1440 g, tu sais sans ouvrir : 2 douzaines. ~ If a dozen eggs weighs 720 g and your basket weighs 1440 g, you know without looking: 2 dozen. ~ Ila tezzina dyal l-bid kat-wzen 720 g, w s-sella dyalkom fiha 1440 g, 3reftou bla ma t7ello: 2 tezzinat. ~ إلا طزينة ديال البيض كتوزن 720 گ، والسلة ديالكم فيها 1440 گ، عرفتو بلا ما تحلو: 2 طزينات.
doodle scale 250 240 300 black
text 250 440 32 black on pèse ! ~ weigh it! ~ kan-wzno! ~ كنوزنو!
text 720 90 34 blue H₂O
formula 720 180 34 black 2\times1+16
formula #m 720 270 42 red M=18\text{ g/mol}
ring #m red
text 720 390 28 green 1 mole d'eau = 18 g ~ 1 mole of water = 18 g ~ 1 mole dyal l-ma = 18 g ~ 1 مول ديال الما = 18 گ

STEP WIPE
SAY: La formule : n = m ÷ M. Nombre de paquets = masse totale divisée par le poids d'un paquet. Exemple : 36 g d'eau, 36 ÷ 18 = 2 moles. ~ The formula: n = m ÷ M. Number of packs = total mass divided by the mass of one pack. Example: 36 g of water, 36 ÷ 18 = 2 moles. ~ La formule: n = m ÷ M. Ch7al mn paquet = l-wzen kamel m9soum 3la l-wzen dyal paquet wa7ed. Exemple: 36 g dyal l-ma, 36 ÷ 18 = 2 moles. ~ الصيغة: n = m ÷ M. شحال من باكية = الوزن كامل مقسوم على الوزن ديال باكية وحدة. مثال: 36 گ ديال الما، 36 ÷ 18 = 2 مول.
ALT: Tu as 36 dirhams et un paquet coûte 18 : combien de paquets ? 2. Tu viens de faire de la chimie. ~ You have 36 dirhams and a pack costs 18: how many packs? 2. You just did chemistry. ~ 3endkom 36 derhem w l-paquet b 18: ch7al mn paquet? 2. Rakom derto la chimie daba. ~ عندكم 36 درهم والباكية ب 18: شحال من باكية؟ 2. راكم درتو الكيمياء دابا.
formula #f 500 120 64 blue n=\frac{m}{M}
text 250 100 28 black moles
text 740 90 28 black grammes ~ grams ~ grammes ~ گرام
text 740 150 28 black g/mol
line 200 230 800 230 black dashed
doodle glass 230 370 160 blue
text 230 475 28 blue 36 g
arrow 330 370 440 370 black
formula #r 680 370 46 green n=\frac{36}{18}=2\text{ mol}
ring #r red

KEY: 1 mole = 6,02 × 10²³ particules (nombre d'Avogadro). ~ 1 mole = 6.02 × 10²³ particles (Avogadro's number). ~ 1 mole = 6,02 × 10²³ (le nombre d'Avogadro). ~ 1 مول = 6,02 × 10²³ (عدد أفوغادرو).
KEY: n = m / M, avec m en g et M en g/mol. ~ n = m / M, with m in g and M in g/mol. ~ n = m / M, m b g w M b g/mol. ~ n = m / M، m بالگرام و M ب g/mol.
KEY: La masse molaire d'une molécule = la somme des masses de ses atomes. ~ A molecule's molar mass = the sum of its atoms' masses. ~ La masse molaire dyal molécule = l-mejmou3 dyal les atomes dyalha. ~ الكتلة المولية ديال الجزيئة = المجموع ديال الذرات ديالها.
PLAY: mole

QUIZ: Combien de moles dans 54 g d'eau (M = 18 g/mol) ? ~ How many moles in 54 g of water (M = 18 g/mol)? ~ Ch7al mn mole f 54 g dyal l-ma (M = 18 g/mol)? ~ شحال من مول ف 54 گ ديال الما (M = 18 g/mol)؟
- 36
+ 3
- 972
WHY: 54 ÷ 18 = 3 paquets. ~ 54 ÷ 18 = 3 packs. ~ 54 ÷ 18 = 3 paquets. ~ 54 ÷ 18 = 3 باكيات.
QUIZ: La mole, c'est… ~ A mole is… ~ La mole hiya… ~ المول هي…
- Une masse ~ A mass ~ Wzen ~ وزن
+ Un nombre de particules ~ A number of particles ~ 3adad dyal les particules ~ عدد ديال الدقائق
- Un volume ~ A volume ~ 7ejm ~ حجم
WHY: Comme la douzaine : c'est un nombre, un paquet. ~ Like a dozen: it's a number, a pack. ~ B7al tezzina: 3adad, paquet. ~ بحال الطزينة: عدد، باكية.
QUIZ: M(C) = 12, M(O) = 16. Masse molaire de CO₂ ? ~ M(C) = 12, M(O) = 16. Molar mass of CO₂? ~ M(C) = 12, M(O) = 16. La masse molaire dyal CO₂? ~ M(C) = 12، M(O) = 16. الكتلة المولية ديال CO₂؟
- 28 g/mol
+ 44 g/mol
- 192 g/mol
WHY: 12 + 2 × 16 = 44. Il y a deux oxygènes ! ~ 12 + 2 × 16 = 44. There are two oxygens! ~ 12 + 2 × 16 = 44. Kaynin joj oxygènes! ~ 12 + 2 × 16 = 44. كاينين جوج أكسجين!

CARD: Nombre d'Avogadro ? ~ Avogadro's number? ~ Le nombre d'Avogadro? ~ عدد أفوغادرو؟ || 6,02 × 10²³ mol⁻¹
CARD: Formule de n avec m et M ? ~ Formula for n using m and M? ~ La formule dyal n b m w M? ~ صيغة n ب m و M؟ || n = m / M
CARD: Masse molaire de H₂O ? ~ Molar mass of H₂O? ~ La masse molaire dyal H₂O? ~ الكتلة المولية ديال H₂O؟ || 18 g/mol
`;
