export const derivee = String.raw`
ID: derivee
SUBJECT: maths
TITLE: La dérivée ~ The derivative ~ La dérivée (l-mochta9a) ~ المشتقة (la dérivée)
HOOK: La vitesse exacte, à l'instant pile. ~ The exact speed, at this very instant. ~ S-sor3a f had l-la7da b ddebt. ~ السرعة فهاد اللحظة بالضبط.
VIDEO: dérivée d'une fonction explication simple 2 bac ~ derivative explained visually ~ dérivée bac maroc darija شرح ~ شرح الدالة المشتقة بالدارجة

STEP
SAY: Un taxi fait Casa–Marrakech : 240 km en 3 heures. Sa vitesse moyenne est 80 km/h. Mais là, maintenant, son compteur affiche 120. Cette vitesse de l'instant, c'est la dérivée. ~ A taxi drives from Casa to Marrakech: 240 km in 3 hours. Its average speed is 80 km/h. But right now its dial says 120. That speed at one instant is the derivative. ~ Wa7ed taxi mcha mn Casa l Merrakech: 240 km f 3 swaye3. L-moyenne hiya 80 km/h. Walakin daba, f had l-la7da, l-compteur kaygol 120. Had s-sor3a dyal l-la7da hiya la dérivée. ~ واحد الطاكسي مشا من كازا لمراكش: 240 كيلومتر ف 3 سوايع. المتوسط هو 80. ولكن دابا، فهاد اللحظة، الكونتور كيقول 120. هاد السرعة ديال اللحظة هي المشتقة.
ALT: Pense à une vidéo : la moyenne, c'est tout le film. La dérivée, c'est faire pause sur une image et demander « à quelle vitesse ça bouge, ici ? » ~ Think of a video: the average is the whole film. The derivative is hitting pause and asking "how fast is it moving, right here?" ~ T5eylo video: l-moyenne hiya l-film kamel. La dérivée hiya t-dir pause f wa7ed t-tswira w tsewel "ch7al kan ghadi hna b ddebt?" ~ تخيلو فيديو: المتوسط هو الفيلم كامل. المشتقة هي دير بوز فواحد التصويرة وتسول "شحال كان غادي هنا بالضبط؟"
text #ti 500 45 38 blue Casa → Marrakech
line #road 120 330 880 330 black
doodle #taxi taxi 170 285 110 red
text 140 370 24 black Casa
text 860 370 24 black Marrakech
move #taxi 330 0
text 500 420 28 black 240 km ÷ 3 h = 80 km/h
doodle clock 670 170 110 blue
text #now 860 170 34 red 120 km/h
ring #now red

STEP WIPE
SAY: Dessinons une courbe, f(x) = x². Je prends deux points et je les relie. La pente de cette droite, c'est « combien ça monte » divisé par « combien ça avance » : c'est une vitesse moyenne. ~ Let's draw a curve, f(x) = x². I take two points and join them. The slope of that line is "how much it rises" over "how much it moves along": an average speed. ~ Nresmo wa7ed la courbe, f(x) = x². Kan-akhdo joj no9at w kan-rebtohom. La pente hiya "ch7al tla3" 3la "ch7al zad": hadi sor3a moyenne. ~ نرسمو واحد المنحنى، f(x) = x². كناخدو جوج نقاط وكنربطوهم. الميل هو "شحال طلع" على "شحال زاد": هادي سرعة متوسطة.
ALT: C'est un escalier : la pente, c'est la hauteur de la marche divisée par sa longueur. Marche haute et courte = ça grimpe fort. ~ It's a staircase: slope is the height of the step divided by its length. Tall, short step = steep climb. ~ B7al d-drouj: la pente hiya l-3olo dyal d-derja m9soum 3la t-toul dyalha. Derja 3alya w 9sira = tal3a w3ra. ~ بحال الدروج: الميل هو العلو ديال الدرجة مقسوم على الطول ديالها. درجة عالية وقصيرة = طلعة واعرة.
axes #g 90 60 460 420 -1 3.2 -1 9 x y
plot blue x^2
point 1 1 red A
point 2.6 6.76 red B
line #sec 199 505 517 59 red
text #m 780 150 30 black pente ~ slope ~ la pente ~ الميل
formula 780 240 40 blue \frac{\text{↑}}{\text{→}}=\frac{\Delta y}{\Delta x}
formula 780 370 32 black \frac{6{,}76-1}{2{,}6-1}=3{,}6

STEP WIPE
SAY: Maintenant, la magie : on rapproche B de A, encore, encore, jusqu'à presque zéro. La droite ne coupe plus la courbe, elle la frôle : c'est la tangente. Sa pente, c'est f′(a). ~ Now the magic: slide B towards A, closer, closer, until the gap is almost zero. The line stops cutting the curve and just touches it: the tangent. Its slope is f′(a). ~ Daba s-s7er: kan-9erbo B l A, kter w kter, 7ta l-far9 y9reb l zéro. L-mosta9im ma ba9ich kay9te3 la courbe, ghir kay9isha: hadi hiya la tangente. La pente dyalha hiya f′(a). ~ دابا السحر: كنقربو B ل A، كتر وكتر، حتى الفرق يقرب للصفر. المستقيم ما بقاش كيقطع المنحنى، غير كيقيسو: هادي هي المماس. الميل ديالها هو f′(a).
ALT: Zoome très fort sur une courbe avec ton téléphone : elle finit par ressembler à une ligne droite. Cette ligne droite, c'est la tangente. ~ Zoom far into a curve on your phone: in the end it looks like a straight line. That straight line is the tangent. ~ Diro zoom bezzaf 3la la courbe f t-tilifoun: f l-lekher ghadi tban lik khet mosta9im. Dak l-khet hiya la tangente. ~ ديرو زوم بزاف على المنحنى فالتيليفون: فاللخر غادي يبان خط مستقيم. داك الخط هو المماس.
axes #g 90 60 460 420 -1 3.2 -1 9 x y
plot blue x^2
tangent red 2.6 1 x^2
formula 780 200 32 black f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}
text 780 330 28 green h → 0 | on se rapproche ~ h → 0 | getting closer ~ h → 0 | kan-9erbo ~ h → 0 | كنقربو

STEP WIPE
SAY: Pas besoin de refaire la limite à chaque fois. Règle en or : l'exposant descend devant, puis on enlève 1. x² devient 2x, x³ devient 3x², et un nombre seul devient 0. ~ You don't redo the limit every time. Golden rule: the exponent comes down in front, then subtract 1. x² becomes 2x, x³ becomes 3x², and a lone number becomes 0. ~ Machi darori t3awdo la limite kol merra. L-9a3ida d-dahabiya: l'exposant kaynzel l9eddam, w kan-n9so 1. x² katwelli 2x, x³ katwelli 3x², w ra9m bou7do kaywelli 0. ~ ماشي ضروري تعاودو النهاية كل مرة. القاعدة الذهبية: الأس كينزل لقدام، وكننقصو 1. x² كتولي 2x، و x³ كتولي 3x²، والرقم بوحدو كيولي 0.
ALT: L'exposant est un parachutiste : il saute de son étage, atterrit devant le x, et l'étage perd 1. ~ The exponent is a parachutist: it jumps off its floor, lands in front of x, and the floor loses 1. ~ L'exposant b7al parachutiste: kayne99ez mn t-tab9a dyalo, kaynzel 9eddam x, w t-tab9a kat-n9es b 1. ~ الأس بحال المظلي: كينقز من الطبقة ديالو، كينزل قدام x، والطبقة كتنقص ب 1.
formula #r 500 110 52 blue x^{n}\;\longrightarrow\; n\,x^{\,n-1}
ring #r red
formula 260 270 40 black x^2\to 2x
formula 500 270 40 black x^3\to 3x^2
formula 740 270 40 black 7\to 0
text 500 390 30 green l'exposant descend, puis −1 ~ exponent comes down, then −1 ~ l'exposant kaynzel, mn be3d −1 ~ الأس كينزل، ومن بعد −1
formula 500 480 36 red (5x^3-4x)'=15x^2-4

STEP WIPE
SAY: À quoi ça sert ? Dérivée positive : la fonction monte. Négative : elle descend. Zéro : elle est plate, c'est souvent un minimum ou un maximum. C'est tout le tableau de variations ! ~ What is it for? Positive derivative: the function goes up. Negative: it goes down. Zero: it is flat, often a minimum or maximum. That's the whole variation table! ~ L-ach kat-sle7? Dérivée mojaba: la fonction tal3a. Saliba: habta. Zéro: mssewya, ghaliban minimum wla maximum. Hada howa le tableau de variations kamel! ~ لاش كتصلح؟ مشتقة موجبة: الدالة طالعة. سالبة: هابطة. صفر: مسوية، غالبا قيمة دنيا ولا قصوى. هادا هو جدول التغيرات كامل!
ALT: Tu marches en montagne : dérivée positive, tu montes ; négative, tu descends ; zéro, tu es au sommet ou au fond de la vallée. ~ You're hiking: positive derivative, you climb; negative, you go down; zero, you're at the top or the bottom of the valley. ~ Rakom f l-jbel: mojaba, tal3in; saliba, habtin; zéro, rakom f 9emma wla f 9a3 l-wad. ~ راكم فالجبل: موجبة، طالعين؛ سالبة، هابطين؛ صفر، راكم فالقمة ولا فقاع الواد.
axes #g 90 60 460 420 -3 3 -1 9 x y
plot blue x^2
tangent red -2.4 0 x^2
point 0 0 green min
text 780 140 32 red f′ < 0 : ↘
text 780 230 32 green f′ = 0 : min / max
text 780 320 32 blue f′ > 0 : ↗
doodle mountain 780 440 150 black

KEY: La dérivée f′(a) = la pente de la tangente en a = la vitesse de changement à cet instant. ~ The derivative f′(a) = slope of the tangent at a = rate of change at that instant. ~ La dérivée f′(a) = la pente dyal la tangente f a = s-sor3a dyal t-teghyir f dik l-la7da. ~ المشتقة f′(a) = ميل المماس ف a = سرعة التغيير فديك اللحظة.
KEY: (xⁿ)′ = n·xⁿ⁻¹, et la dérivée d'une constante est 0. ~ (xⁿ)′ = n·xⁿ⁻¹, and the derivative of a constant is 0. ~ (xⁿ)′ = n·xⁿ⁻¹, w la dérivée dyal constante hiya 0. ~ (xⁿ)′ = n·xⁿ⁻¹، ومشتقة الثابتة هي 0.
KEY: f′ > 0 ça monte, f′ < 0 ça descend. Extremum : f′ s'annule et change de signe. ~ f′ > 0 goes up, f′ < 0 goes down. Extremum: f′ is zero and changes sign. ~ f′ > 0 tal3a, f′ < 0 habta. Extremum: f′ = 0 w katbeddel l-ichara. ~ f′ > 0 طالعة، f′ < 0 هابطة. القيمة القصوى/الدنيا: f′ = 0 وكتبدل الإشارة.
PLAY: derivee

QUIZ: Quelle est la dérivée de x³ ? ~ What is the derivative of x³? ~ Chno hiya la dérivée dyal x³? ~ شنو هي المشتقة ديال x³؟
- x²
+ 3x²
- 3x³
WHY: Le 3 descend devant et l'exposant perd 1. ~ The 3 comes down in front and the exponent loses 1. ~ 3 kaynzel l9eddam w l'exposant kayn9es b 1. ~ 3 كينزل لقدام والأس كينقص ب 1.
QUIZ: f′(2) = −5. Que fait f en x = 2 ? ~ f′(2) = −5. What is f doing at x = 2? ~ f′(2) = −5. Chno kat-dir f f x = 2? ~ f′(2) = −5. شنو كدير f ف x = 2؟
- Elle monte ~ It goes up ~ Tal3a ~ طالعة
+ Elle descend ~ It goes down ~ Habta ~ هابطة
- Elle vaut −5 ~ It equals −5 ~ Katsawi −5 ~ كتساوي −5
WHY: Le signe de f′ donne le sens de variation, pas la valeur de f. ~ The sign of f′ gives the direction, not the value of f. ~ L-ichara dyal f′ kat-goul l-ittijah, machi l-9ima dyal f. ~ الإشارة ديال f′ كتقول الاتجاه، ماشي القيمة ديال f.
QUIZ: Graphiquement, f′(a) c'est… ~ On the graph, f′(a) is… ~ F le graphe, f′(a) hiya… ~ فالمبيان، f′(a) هي…
+ La pente de la tangente en a ~ The slope of the tangent at a ~ La pente dyal la tangente f a ~ ميل المماس ف a
- La hauteur du point ~ The height of the point ~ L-3olo dyal n-no9ta ~ العلو ديال النقطة
- L'aire sous la courbe ~ The area under the curve ~ L-misa7a te7t la courbe ~ المساحة تحت المنحنى
WHY: L'aire sous la courbe, c'est l'intégrale, l'opération inverse. ~ The area under the curve is the integral, the reverse operation. ~ L-misa7a te7t la courbe hiya l'intégrale, l-3amaliya l-m3aksa. ~ المساحة تحت المنحنى هي التكامل، العملية المعاكسة.
QUIZ: Dérivée de 5x − 9 ? ~ Derivative of 5x − 9? ~ La dérivée dyal 5x − 9? ~ مشتقة 5x − 9؟
+ 5
- 5x
- −4
WHY: 5x donne 5, et la constante −9 donne 0. ~ 5x gives 5, and the constant −9 gives 0. ~ 5x kat3ti 5, w −9 constante kat3ti 0. ~ 5x كتعطي 5، و −9 ثابتة كتعطي 0.

CARD: Dérivée de xⁿ ? ~ Derivative of xⁿ? ~ La dérivée dyal xⁿ? ~ مشتقة xⁿ؟ || n·xⁿ⁻¹
CARD: Que veut dire f′(a) ? ~ What does f′(a) mean? ~ Chno kat3ni f′(a)? ~ شنو كتعني f′(a)؟ || La pente de la tangente au point a ~ The slope of the tangent at a ~ La pente dyal la tangente f a ~ ميل المماس ف a
CARD: f′ < 0 sur un intervalle ? ~ f′ < 0 on an interval? ~ f′ < 0 f wa7ed l'intervalle? ~ f′ < 0 فواحد المجال؟ || f est décroissante (elle descend) ~ f is decreasing ~ f habta (décroissante) ~ f تناقصية (هابطة)
CARD: Dérivée d'une constante ? ~ Derivative of a constant? ~ La dérivée dyal constante? ~ مشتقة ثابتة؟ || 0
`;

export const pythagore = String.raw`
ID: pythagore
SUBJECT: maths
TITLE: Pythagore, vu avec les yeux ~ Pythagoras, seen with your eyes ~ Pythagore, b l-3inin ~ فيتاغورس، بالعينين
HOOK: Quatre triangles qui glissent, et le théorème est prouvé. ~ Slide four triangles and the theorem is proved. ~ 4 dyal les triangles kay-t7erko, w la preuve salat. ~ 4 مثلثات كيتحركو، والبرهان سالا.
VIDEO: théorème de Pythagore démonstration visuelle ~ pythagorean theorem visual proof ~ théorème de pythagore darija ~ مبرهنة فيتاغورس بالدارجة

STEP
SAY: Prends un triangle rectangle : il a un angle droit, comme le coin d'un mur. Les deux côtés du coin s'appellent a et b. Le grand côté en face du coin, c'est l'hypoténuse, c. ~ Take a right triangle: it has a right angle, like the corner of a wall. The two sides at the corner are a and b. The long side facing the corner is the hypotenuse, c. ~ Khodo un triangle rectangle: fih zawya 9a2ima, b7al l-9ent dyal l-7it. J-jwanb li 7da l-9ent homa a w b. J-janb l-kbir li m9abel l-9ent howa l'hypoténuse, c. ~ خدو مثلث قائم الزاوية: فيه زاوية قائمة، بحال القنت ديال الحيط. الجوانب اللي حدا القنت هما a و b. الجانب الكبير اللي مقابل القنت هو الوتر، c.
ALT: Une échelle contre un mur : le mur c'est b, le sol c'est a, et l'échelle penchée, c'est l'hypoténuse. ~ A ladder against a wall: the wall is b, the floor is a, and the leaning ladder is the hypotenuse. ~ Selloum mtekki 3la l-7it: l-7it howa b, l-ard hiya a, w s-selloum l-mayel howa l'hypoténuse. ~ سلوم متكي على الحيط: الحيط هو b، الأرض هي a، والسلوم المايل هو الوتر.
poly #t blue fill 330,420 630,420 330,130
rect 330 390 30 30 black
text 480 450 36 black a
text 300 275 36 black b
text #c 505 255 42 red c
text 760 140 32 red hypoténuse ~ hypotenuse ~ hypoténuse (l-watar) ~ الوتر
carrow 700 165 610 180 530 245 red

STEP WIPE
SAY: Le théorème dit : a² + b² = c². En français simple : le carré construit sur a, plus le carré construit sur b, couvrent exactement le carré construit sur c. ~ The theorem says a² + b² = c². In plain words: the square built on a plus the square built on b cover exactly the square built on c. ~ Le théorème kaygol: a² + b² = c². B l-meftou7: le carré li 3la a, zid 3lih le carré li 3la b, kay3amro b ddebt le carré li 3la c. ~ المبرهنة كتقول: a² + b² = c². بالمفتوح: المربع اللي على a، زيد عليه المربع اللي على b، كيعمرو بالضبط المربع اللي على c.
ALT: Deux petites pizzas carrées, de côtés 3 et 4, donnent exactement la même quantité qu'une seule grande de côté 5. Compte : 9 + 16 = 25. ~ Two small square pizzas with sides 3 and 4 give exactly as much as one big pizza with side 5. Count: 9 + 16 = 25. ~ Joj pizzat mrebb3in, 3 w 4, fihom b ddebt 9ed wa7da kbira dyal 5. 7esbo: 9 + 16 = 25. ~ جوج بيتزات مربعين، 3 و 4، فيهم بالضبط قد وحدة كبيرة ديال 5. حسبو: 9 + 16 = 25.
poly blue 420,300 540,300 420,210
rect #a 420 300 120 120 green fill
rect #b 330 210 90 90 blue fill
poly #c red fill 420,210 540,300 630,180 510,90
text 480 360 32 green 4² = 16
text 375 255 28 blue 3² = 9
text 525 195 32 red 5² = 25
formula #f 800 440 46 black a^2+b^2=c^2
underline #f red

STEP WIPE
SAY: Et pourquoi c'est vrai ? Regarde. Dans ce grand carré, je place 4 triangles identiques. Au milieu, il reste un trou penché : c'est c². ~ And why is it true? Watch. In this big square I place 4 identical triangles. In the middle there's a tilted hole: that's c². ~ W 3lach s7i7a? Chofo. F had le carré l-kbir, kan-7et 4 dyal les triangles b7al b7al. F l-weste kayb9a wa7ed t-to9ba mayla: hadi hiya c². ~ وعلاش صحيحة؟ شوفو. فهاد المربع الكبير، كنحط 4 مثلثات بحال بحال. فالوسط كتبقى واحد التقبة مايلة: هادي هي c².
ALT: Imagine un plateau de thé carré avec 4 parts de msemen triangulaires dans les coins. L'espace vide du milieu, c'est c². ~ Imagine a square tea tray with 4 triangular slices of msemen in the corners. The empty space in the middle is c². ~ T5eylo siniya mrebb3a fiha 4 trayf dyal msemen f l-9nout. L-blassa l-khawya f l-weste hiya c². ~ تخيلو صينية مربعة فيها 4 طرايف ديال المسمن فالقنوت. البلاصة الخاوية فالوسط هي c².
rect 80 120 350 350 black
poly #t1 blue fill 80,120 230,120 80,320
poly #t2 blue fill 230,120 430,120 430,270
poly #t3 blue fill 430,470 280,470 430,270
poly #t4 blue fill 80,470 80,320 280,470
text #cc 255 295 60 red c²
text 155 98 28 black a
text 330 98 28 black b
text #tc 720 200 32 black trou = c² ~ hole = c² ~ t-to9ba = c² ~ التقبة = c²

STEP
SAY: Maintenant je fais glisser les triangles, sans rien couper ni ajouter. Le trou change de forme : il devient deux carrés, a² et b². Même grand carré, mêmes triangles, donc même vide : a² + b² = c². ~ Now I slide the triangles, cutting nothing and adding nothing. The hole changes shape: it becomes two squares, a² and b². Same big square, same triangles, so same empty space: a² + b² = c². ~ Daba kan-7errek les triangles, bla ma n9te3 bla ma nzid. T-to9ba katbeddel: katwelli joj carrés, a² w b². Nefs le carré l-kbir, nefs les triangles, ya3ni nefs l-khwa: a² + b² = c². ~ دابا كنحرك المثلثات، بلا ما نقطع بلا ما نزيد. التقبة كتبدل: كتولي جوج مربعات، a² و b². نفس المربع الكبير، نفس المثلثات، يعني نفس الخوا: a² + b² = c².
ALT: Range ta valise autrement : les mêmes vêtements, la même valise, donc la même place libre, même si elle a changé de forme. ~ Repack your suitcase: same clothes, same suitcase, so same free space, even if its shape changed. ~ 3awdo jm3o l-valiza: nefs l-7wayej, nefs l-valiza, ya3ni nefs l-blassa l-khawya, wakha tbeddel chkelha. ~ عاودو جمعو الفاليزة: نفس الحوايج، نفس الفاليزة، يعني نفس البلاصة الخاوية، واخا تبدل شكلها.
erase #cc
erase #tc
move #t3 -200 -150
move #t2 0 200
move #t4 150 0
text 330 220 60 green b²
text 155 395 50 green a²
formula #ok 720 330 52 red a^2+b^2=c^2
ring #ok red

STEP WIPE
SAY: Exemple d'examen : une échelle de 5 m, son pied est à 3 m du mur. Jusqu'où monte-t-elle ? 5² − 3² = 25 − 9 = 16, et la racine de 16, c'est 4 mètres. ~ Exam example: a 5 m ladder, its foot 3 m from the wall. How high does it reach? 5² − 3² = 25 − 9 = 16, and the square root of 16 is 4 metres. ~ Exemple dyal l'examen: selloum dyal 5 m, rejlih b3ida 3 m 3la l-7it. 7ta l-fin kaywsel? 5² − 3² = 25 − 9 = 16, w la racine dyal 16 hiya 4 mitro. ~ مثال ديال الامتحان: سلوم ديال 5 متر، رجليه بعيدة 3 متر على الحيط. حتى لفين كيوصل؟ 5² − 3² = 25 − 9 = 16، والجذر ديال 16 هو 4 متر.
ALT: Tu cherches l'hypoténuse ? Additionne. Tu cherches un petit côté ? Soustrais. Puis racine carrée, toujours à la fin. ~ Looking for the hypotenuse? Add. Looking for a short side? Subtract. Then square root, always last. ~ Kat9elleb 3la l'hypoténuse? Jme3. 3la janb sghir? N9es. W mn be3d la racine, dima f l-lekher. ~ كتقلب على الوتر؟ جمع. على جانب صغير؟ نقص. ومن بعد الجذر، ديما فاللخر.
line 200 80 200 440 black
line 160 440 460 440 black
line #lad 200 200 380 440 red
text 290 475 30 black 3 m
text 330 300 32 red 5 m
text 160 320 36 green ?
formula 710 160 36 black ?^2 = 5^2-3^2
formula 710 260 36 black = 25-9 = 16
formula #res 710 370 44 green ?=\sqrt{16}=4\text{ m}
ring #res red

KEY: Seulement dans un triangle rectangle : a² + b² = c², c étant l'hypoténuse. ~ Only in a right triangle: a² + b² = c², where c is the hypotenuse. ~ Ghir f un triangle rectangle: a² + b² = c², c hiya l'hypoténuse. ~ غير فالمثلث القائم: a² + b² = c²، و c هي الوتر.
KEY: L'hypoténuse est en face de l'angle droit, c'est toujours le plus grand côté. ~ The hypotenuse faces the right angle and is always the longest side. ~ L'hypoténuse m9abla m3a z-zawya l-9a2ima, w dima hiya l-kbira. ~ الوتر مقابل الزاوية القائمة، وديما هو الكبير.
KEY: Hypoténuse : on additionne. Petit côté : on soustrait. Puis la racine carrée. ~ Hypotenuse: add. Short side: subtract. Then square root. ~ Hypoténuse: jme3. Janb sghir: n9es. Mn be3d la racine. ~ الوتر: جمع. جانب صغير: نقص. ومن بعد الجذر.
PLAY: pythagore

QUIZ: a = 6 et b = 8. Combien vaut l'hypoténuse ? ~ a = 6 and b = 8. What is the hypotenuse? ~ a = 6 w b = 8. Ch7al l'hypoténuse? ~ a = 6 و b = 8. شحال الوتر؟
- 14
+ 10
- 100
WHY: 36 + 64 = 100, et √100 = 10. N'oublie pas la racine ! ~ 36 + 64 = 100, and √100 = 10. Don't forget the root! ~ 36 + 64 = 100, w √100 = 10. Ma tnsawch la racine! ~ 36 + 64 = 100، و √100 = 10. ما تنساوش الجذر!
QUIZ: Où est l'hypoténuse ? ~ Where is the hypotenuse? ~ Fin kayna l'hypoténuse? ~ فين كاين الوتر؟
+ En face de l'angle droit ~ Facing the right angle ~ M9abla m3a z-zawya l-9a2ima ~ مقابل الزاوية القائمة
- C'est le côté vertical ~ It's the vertical side ~ J-janb li wa9ef ~ الجانب اللي واقف
- N'importe quel côté ~ Any side ~ Ay janb ~ أي جانب
WHY: Même si le triangle est tourné, cherche l'angle droit et regarde en face. ~ Even if the triangle is rotated, find the right angle and look across. ~ Wakha le triangle mdewwer, 9elbo 3la z-zawya l-9a2ima w chofo m9abelha. ~ واخا المثلث مدور، قلبو على الزاوية القائمة وشوفو مقابلها.
QUIZ: Un triangle de côtés 2, 3 et 4 est-il rectangle ? ~ Is a triangle with sides 2, 3 and 4 a right triangle? ~ Wach triangle fih 2, 3 w 4 howa rectangle? ~ واش مثلث فيه 2 و 3 و 4 هو قائم؟
- Oui ~ Yes ~ Ah ~ آه
+ Non ~ No ~ La ~ لا
WHY: 2² + 3² = 13, mais 4² = 16. Pas égal, donc pas rectangle. ~ 2² + 3² = 13, but 4² = 16. Not equal, so not a right triangle. ~ 2² + 3² = 13, walakin 4² = 16. Machi 9ed 9ed, ya3ni machi rectangle. ~ 2² + 3² = 13، ولكن 4² = 16. ماشي قد قد، يعني ماشي قائم.

CARD: Théorème de Pythagore ? ~ Pythagorean theorem? ~ Théorème de Pythagore? ~ مبرهنة فيتاغورس؟ || a² + b² = c² (c = hypoténuse) ~ a² + b² = c² (c = hypotenuse) ~ a² + b² = c² (c = hypoténuse) ~ a² + b² = c² (c هو الوتر)
CARD: Trois nombres magiques d'un triangle rectangle ? ~ Three magic numbers of a right triangle? ~ 3 dyal l-ar9am s-s7ryin dyal triangle rectangle? ~ 3 أرقام سحرية ديال مثلث قائم؟ || 3, 4, 5 (et 6, 8, 10) ~ 3, 4, 5 (and 6, 8, 10) ~ 3, 4, 5 (w 6, 8, 10) ~ 3، 4، 5 (و 6، 8، 10)
CARD: On cherche un petit côté : + ou − ? ~ Finding a short side: + or −? ~ Kan-9elbo 3la janb sghir: + wla −? ~ كنقلبو على جانب صغير: + ولا −؟ || − : b² = c² − a²
`;
