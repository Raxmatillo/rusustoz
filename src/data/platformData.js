import {
  Activity, Atom, Award, BookMarked, BookOpen, Calculator, CalendarDays,
  Cpu, Dna, Globe2, GraduationCap, Languages, Landmark, Sparkles
} from 'lucide-react';

export const SUBJECTS = [
  { id: 'pedagogy', name: 'Pedagogika va psixologiya', nameRu: 'Педагогика и психология', count: 248, icon: GraduationCap, color: 'violet', desc: 'Pedagogik nazariya, ta’lim tamoyillari va yosh psixologiyasi' },
  { id: 'mastery', name: 'Pedagogik mahorat', nameRu: 'Педагогическое мастерство', count: 186, icon: Award, color: 'blue', desc: 'Interfaol metodlar, STEAM va zamonaviy dars tahlili' },
  { id: 'russian', name: 'Rus tili', nameRu: 'Русский язык', count: 320, icon: Globe2, color: 'rose', desc: 'Grammatika, leksika, morfologiya, sintaksis va metodika' },
  { id: 'uzbek', name: 'Ona tili va adabiyot', nameRu: 'Родной язык и литература', count: 210, icon: BookOpen, color: 'amber', desc: 'Tilshunoslik, badiiy tahlil va o‘qitish metodikasi' },
  { id: 'math', name: 'Matematika', nameRu: 'Математика', count: 195, icon: Calculator, color: 'cyan', desc: 'Algebra, geometriya va mantiqiy masala yechish' },
  { id: 'primary', name: 'Boshlang‘ich ta’lim', nameRu: 'Начальное образование', count: 164, icon: BookMarked, color: 'green', desc: 'Boshlang‘ich sinflarda integratsiyalashgan ta’lim' },
  { id: 'history', name: 'Tarix', nameRu: 'История', count: 128, icon: Landmark, color: 'orange', desc: 'O‘zbekiston va jahon tarixi bo‘yicha testlar' },
  { id: 'english', name: 'Ingliz tili', nameRu: 'Английский язык', count: 174, icon: Languages, color: 'indigo', desc: 'Grammar, reading, listening va CEFR metodikasi' },
  { id: 'biology', name: 'Biologiya', nameRu: 'Биология', count: 138, icon: Dna, color: 'green', desc: 'Sitologiya, genetika, ekologiya va anatomiya' },
  { id: 'chemistry', name: 'Kimyo', nameRu: 'Химия', count: 122, icon: Sparkles, color: 'violet', desc: 'Anorganik va organik kimyo, masala yechish' },
  { id: 'physics', name: 'Fizika', nameRu: 'Физика', count: 130, icon: Atom, color: 'blue', desc: 'Mexanika, elektr, optika va kvant fizikasi' },
  { id: 'geography', name: 'Geografiya', nameRu: 'География', count: 112, icon: Globe2, color: 'cyan', desc: 'Tabiiy va iqtisodiy geografiya asoslari' },
  { id: 'informatics', name: 'Informatika', nameRu: 'Информатика', count: 142, icon: Cpu, color: 'indigo', desc: 'Algoritmlar, dasturlash va raqamli savodxonlik' },
  { id: 'other', name: 'Boshqa fanlar', nameRu: 'Другие предметы', count: 96, icon: Activity, color: 'amber', desc: 'Musiqa, tasviriy san’at, texnologiya va jismoniy tarbiya' },
];

export const TEST_MODES = [
  { id: 'quick', count: 5, minutes: 5, level: 'Tezkor demo', desc: 'Platforma sinovi uchun qisqa mashq' },
  { id: 'beginner', count: 20, minutes: 20, level: 'Boshlang‘ich daraja', desc: 'Mavzuni mustahkamlash uchun' },
  { id: 'medium', count: 30, minutes: 35, level: 'O‘rta daraja', desc: 'Bilimni chuqurroq tekshirish' },
  { id: 'hard', count: 50, minutes: 60, level: 'Murakkab daraja', desc: 'Toifa sinoviga tayyorgarlik' },
  { id: 'attestation', count: 100, minutes: 90, level: 'Attestatsiya sinovi', desc: 'To‘liq vaqt chegaralangan imtihon' },
];

export const QUESTION_BANK = [
  {
    id: 1,
    subject: 'pedagogy',
    topic: 'Ta’lim yondashuvlari',
    q: 'Ta’lim jarayonida o‘quvchining individual xususiyatlarini hisobga olish qaysi yondashuvga xos?',
    a: ['Differensial yondashuv', 'Reproduktiv yondashuv', 'Avtoritar yondashuv', 'Faqat frontal yondashuv'],
    correct: 0,
    explain: 'Differensial yondashuv o‘quvchilarning qobiliyati, ehtiyoji va o‘zlashtirish sur’atidagi farqlarni hisobga oladi.'
  },
  {
    id: 2,
    subject: 'mastery',
    topic: 'Baholash tizimi',
    q: 'Formativ baholashning asosiy vazifasi nima?',
    a: ['Faqat yakuniy baho qo‘yish', 'O‘quv jarayonida rivojlanish uchun qayta aloqa berish', 'O‘quvchilarni saralash', 'Davomatni aniqlash'],
    correct: 1,
    explain: 'Formativ baholash o‘qish davomida o‘quvchiga o‘z rivojlanishini tushunish va yaxshilashga yordam beradi.'
  },
  {
    id: 3,
    subject: 'pedagogy',
    topic: 'Yosh psixologiyasi',
    q: '“Yaqin rivojlanish zonasi” tushunchasi qaysi olim bilan bog‘liq?',
    a: ['J. Piaje', 'L. S. Vigotskiy', 'B. Blum', 'A. Maslou'],
    correct: 1,
    explain: 'Yaqin rivojlanish zonasi L. S. Vigotskiy tomonidan ishlab chiqilgan bo‘lib, o‘quvchining ko‘mak bilan bajara oladigan imkoniyatlarini anglatadi.'
  },
  {
    id: 4,
    subject: 'mastery',
    topic: 'Dars bosqichlari',
    q: 'Darsning refleksiya bosqichida asosan nima amalga oshiriladi?',
    a: ['Yangi mavzu bayoni', 'Uy vazifasini tekshirish', 'O‘quv faoliyati va natijalarini tahlil qilish', 'Davomat olish'],
    correct: 2,
    explain: 'Refleksiya bosqichida o‘quvchilar o‘z faoliyati, o‘rganganlari va qiyinchiliklarini tahlil qiladilar.'
  },
  {
    id: 5,
    subject: 'mastery',
    topic: 'Kompetensiyaviy yondashuv',
    q: 'Kompetensiyaviy yondashuv nimaga yo‘naltirilgan?',
    a: ['Faqat ma’lumot yodlashga', 'Bilimni amaliy vaziyatlarda qo‘llashga', 'Faqat yozma nazoratga', 'Dars vaqtini qisqartirishga'],
    correct: 1,
    explain: 'Kompetensiyaviy yondashuv bilim, ko‘nikma va malakalarni real hayotiy vaziyatlarda qo‘llash qobiliyatini rivojlantiradi.'
  },
  {
    id: 6,
    subject: 'russian',
    topic: 'Tilshunoslik asoslari',
    q: 'Как называется наука о языке?',
    a: ['Литература', 'Лингвистика', 'История', 'Педагогика'],
    correct: 1,
    explain: 'Лингвистика (языкознание) — наука, изучающая языки, их строение и функционирование.'
  },
  {
    id: 7,
    subject: 'russian',
    topic: 'Morfologiya',
    q: 'Какая часть речи обозначает предмет и отвечает на вопросы кто? что?',
    a: ['Глагол', 'Наречие', 'Существительное', 'Прилагательное'],
    correct: 2,
    explain: 'Имя существительное обозначает предмет и отвечает на вопросы кто? или что?.'
  },
  {
    id: 8,
    subject: 'russian',
    topic: 'Fonetika',
    q: 'Сколько гласных звуков в русском языке?',
    a: ['10', '6', '8', '12'],
    correct: 1,
    explain: 'В русском языке 10 гласных букв, но 6 основных гласных звуков: [а], [о], [у], [э], [и], [ы].'
  },
  {
    id: 9,
    subject: 'russian',
    topic: 'Sintaksis',
    q: 'Укажите грамматическую основу предложения: «Учитель объясняет новую тему».',
    a: ['объясняет тему', 'новую тему', 'Учитель объясняет', 'Учитель тему'],
    correct: 2,
    explain: 'Подлежащее — «Учитель» (кто?), сказуемое — «объясняет» (что делает?).'
  },
  {
    id: 10,
    subject: 'pedagogy',
    topic: 'Didaktika tamoyillari',
    q: 'O‘quv materialini oddiydan murakkabga qarab bayon qilish qaysi didaktik tamoyilga kiradi?',
    a: ['Ko‘rgazmalilik tamoyili', 'Izchillik va tizimlilik tamoyili', 'Onglilik tamoyili', 'Mustaqillik tamoyili'],
    correct: 1,
    explain: 'Izchillik va tizimlilik tamoyili bilimlarning mantiqiy ketma-ketlikda, oddiydan murakkabga o‘tib berilishini ta’minlaydi.'
  },
];

export const RESOURCES = [
  { id: 1, title: 'Zamonaviy pedagogik texnologiyalar', type: 'PDF kitob', format: 'PDF', category: 'Pedagogika', pages: 84, tag: 'Tavsiya etiladi', downloads: 1240 },
  { id: 2, title: 'Attestatsiyaga tayyorgarlik: pedagogika', type: 'Test to‘plami', format: 'PDF', category: 'Testlar', pages: 56, tag: 'Yangi', downloads: 980 },
  { id: 3, title: 'Rus tili grammatikasi: A1–B1', type: 'Metodik qo‘llanma', format: 'PDF', category: 'Rus tili', pages: 132, tag: 'Ommabop', downloads: 1620 },
  { id: 4, title: 'Dars ishlanmalari namunaviy to‘plami', type: 'Dars ishlanma', format: 'Word', category: 'Metodika', pages: 48, tag: 'Foydali', downloads: 870 },
  { id: 5, title: 'STEAM ta’limi va interfaol metodlar', type: 'Taqdimot', format: 'PPTX', category: 'Pedagogik mahorat', pages: 34, tag: 'Ochiq dars', downloads: 745 },
  { id: 6, title: 'Pedagogik kadrlar attestatsiyasi nizomi', type: 'Normativ hujjat', format: 'PDF', category: 'Hujjatlar', pages: 28, tag: 'Rasmiy', downloads: 2150 },
];

export const VIDEOS = [
  { id: 1, title: 'Darsni samarali rejalashtirish va maqsad qo‘yish', category: 'Pedagogik mahorat', duration: '18:24', speaker: 'Dilnoza Karimova · Oliy toifali pedagog', views: '2.4k' },
  { id: 2, title: 'Formativ va summativ baholash usullari', category: 'Pedagogika', duration: '22:10', speaker: 'Rustam Alimov · Tuman metodisti', views: '1.9k' },
  { id: 3, title: 'Rus tili darslarida kommunikativ yondashuv', category: 'Rus tili markazi', duration: '25:40', speaker: 'Elena Petrova · Rus tili eksperti', views: '3.1k' },
  { id: 4, title: 'Attestatsiya testlaridagi murakkab vaziyatlar tahlili', category: 'Attestatsiya', duration: '31:15', speaker: 'RUSUSTOZ Metodika Markazi', views: '4.2k' },
];

export const TEACHER_RATINGS = [
  { rank: 1, name: 'Karimova Dilnoza', region: 'Sarhon tumani · 14-maktab', subject: 'Rus tili', score: 98, tests: 46, badge: 'Oylik yetakchi' },
  { rank: 2, name: 'Toshmatov Sardor', region: 'Toshkent sh. · 110-maktab', subject: 'Matematika', score: 96, tests: 42, badge: 'Faol pedagog' },
  { rank: 3, name: 'Nazarova Malika', region: 'Samarqand · 22-maktab', subject: 'Pedagogika', score: 94, tests: 39, badge: 'Ekspert' },
  { rank: 4, name: 'Raximov Jasur', region: 'Buxoro · 8-maktab', subject: 'Informatika', score: 92, tests: 35, badge: 'Mentor' },
  { rank: 5, name: 'Umarova Gulnora', region: 'Farg‘ona · 5-maktab', subject: 'Boshlang‘ich ta’lim', score: 91, tests: 33, badge: 'Faol ishtirokchi' },
];

export const COMPETITIONS = [
  { title: 'Eng yaxshi ochiq dars ishlanmasi — 2026', deadline: '25 Dekabr', prize: 'Elektron sertifikat + Reyting bali', status: 'Qabul ochiq' },
  { title: 'Rus tili o‘qituvchilari onlayn olimpiadasi', deadline: '30 Dekabr', prize: 'I, II, III darajali diplomlar', status: 'Ro‘yxatdan o‘tish' },
  { title: 'Eng faol metodik birlashma tanlovi', deadline: '10 Yanvar', prize: 'Hududiy e’tirof va sertifikat', status: 'Tez kunda' },
];

export const COMMUNITY_GROUPS = [
  { name: 'Rus tili metodik birlashmasi', members: '1 240 pedagog', active: 'Bugun 18 ta muhokama' },
  { name: 'Boshlang‘ich ta’lim ustozlari', members: '2 110 pedagog', active: 'Bugun 24 ta muhokama' },
  { name: 'Matematika va aniq fanlar', members: '980 pedagog', active: 'Bugun 11 ta muhokama' },
  { name: 'Tarix va ijtimoiy fanlar', members: '760 pedagog', active: 'Bugun 9 ta muhokama' },
];

export const QA_ITEMS = [
  { q: 'Attestatsiya sinovida pedagogika va mutaxassislik savollari nisbati qanday?', author: 'M. Qodirova', role: 'O‘qituvchi', answer: 'Platformadagi tayyorgarlik testlarida pedagogik mahorat, mutaxassislik fani va qonunchilik savollari alohida bo‘limlarda hamda aralash 100 talik rejimda beriladi.', expert: 'Tuman metodisti' },
  { q: 'Telegramdagi Quiz testlarini qanday qilib tezda PDF qilish mumkin?', author: 'S. Ergashev', role: 'Rus tili o‘qituvchisi', answer: 'Saytimizdagi «Telegram → PDF» bo‘limiga kiring yoki @RusUstozPDFBot ga testni yuboring — tizim o‘quvchi va o‘qituvchi variantini avtomatik tayyorlaydi.', expert: 'RUSUSTOZ Jamoasi' },
];

export const NEWS_ITEMS = [
  { date: '15 DEKABR, 2026', category: 'PLATFORMA', title: 'RUSUSTOZ.UZ platformasida Telegram testlarini PDFga aylantirish xizmati ishga tushdi', summary: 'Endi o‘qituvchilar @RusUstozPDFBot va veb-konverter orqali Quiz testlarini bir zumda chop etishga tayyor PDF ko‘rinishiga keltira oladilar.' },
  { date: '12 DEKABR, 2026', category: 'QAROR VA HUJJATLAR', title: 'Pedagog kadrlarni attestatsiyadan o‘tkazish jarayoniga tayyorgarlik bo‘yicha metodik tavsiyalar', summary: 'Barcha fanlar kesimida 20, 30, 50 va 100 savollik sinov rejimlari yangilandi.' },
  { date: '08 DEKABR, 2026', category: 'METODIKA', title: 'Zamonaviy ta’limda pedagogik mahorat va STEAM yondashuvining o‘rni', summary: 'Ochiq darslar bankiga 40 dan ortiq yangi dars ishlanmalari va videodarslar qo‘shildi.' },
  { date: '02 DEKABR, 2026', category: 'TANLOV', title: '«Eng faol pedagog — 2026» oylik reytingi natijalari e’lon qilindi', summary: 'Sarhon tumani va respublika hududlaridan eng faol ustozlar elektron sertifikatlar bilan taqdirlandi.' },
];

export const CATEGORY_DETAILS = {
  pedagogy: {
    eyebrow: 'B. PEDAGOGIKA VA PSIXOLOGIYA',
    title: 'Pedagogika va psixologiya',
    desc: 'Pedagogika nazariyasi, ta’lim tamoyillari, tarbiya metodlari, yosh psixologiyasi va zamonaviy ta’lim texnologiyalari.',
    topics: [
      'Pedagogika nazariyasi va ta’lim tamoyillari',
      'Tarbiya metodlari va sinf rahbarligi',
      'Yosh va pedagogik psixologiya',
      'Davlat ta’lim standartlari va me’yoriy asoslar',
      'Zamonaviy ta’lim texnologiyalari va amaliy mashqlar',
    ],
  },
  mastery: {
    eyebrow: 'C. PEDAGOGIK MAHORAT',
    title: 'Pedagogik mahorat',
    desc: 'Darsni samarali tashkil qilish, interfaol metodlar, STEAM ta’limi, kompetensiyaviy yondashuv va baholash tizimi.',
    topics: [
      'Darsni samarali tashkil qilish va rejalashtirish',
      'Interfaol metodlar va STEAM ta’limi',
      'Kompetensiyaviy yondashuv asoslari',
      'Formativ va summativ baholash tizimi',
      'Dars tahlili va ochiq dars ishlanmalari',
    ],
  },
  russian: {
    eyebrow: 'D. RUS TILI MARKAZI',
    title: 'Rus tili markazi',
    desc: 'Rus tili grammatikasi, leksikologiya, fonetika, morfologiya, sintaksis, o‘qitish metodikasi hamda audio-video mashg‘ulotlar.',
    topics: [
      'Rus tili grammatikasi va fonetika',
      'Leksikologiya, morfologiya va sintaksis',
      'Rus tilini o‘qitish metodikasi',
      'Matnlar bilan ishlash va nutq madaniyati',
      'Rus tili fanidan attestatsiya testlari va mashqlar',
    ],
  },
};

export const USER_ROLES = [
  { role: 'Bosh administrator', scope: 'Butun tizim', desc: 'Butun saytni boshqaradi, barcha bo‘limlar, foydalanuvchilar va zaxira nusxalariga kirish huquqiga ega.' },
  { role: 'Respublika boshqaruvchisi', scope: 'Respublika', desc: 'Umumiy kontent, hududlar kesimidagi statistika va platforma faoliyatini nazorat qiladi.' },
  { role: 'Hududiy administrator', scope: 'Viloyat / Tuman', desc: 'Sarhon tumani va boshqa hududlar kesimida o‘qituvchilar faolligi va tadbirlarni boshqaradi.' },
  { role: 'Fan moderatori', scope: 'Alohida fan', desc: 'O‘z faniga (masalan, rus tili yoki pedagogika) tegishli test savollari va materiallarni tekshiradi.' },
  { role: 'O‘qituvchi', scope: 'Shaxsiy kabinet', desc: 'Test ishlaydi, videodars ko‘radi, materiallardan foydalanadi, sertifikat va reyting oladi.' },
];

export const TELEGRAM_SAMPLES = {
  russian: {
    label: 'Rus tili Quiz namunasi',
    title: 'RUS TILI FANIDAN TESTLAR',
    subtitle: 'Attestatsiyaga tayyorgarlik',
    text: `1. Как называется наука о языке?
A) Литература
B) Лингвистика ✅
C) История
D) Педагогика

2. Какая часть речи обозначает предмет?
A) Глагол
B) Наречие
C) Существительное ✅
D) Прилагательное

3. Сколько гласных звуков в русском языке?
A) 10
B) 6 ✅
C) 8
D) 12

4. Укажите грамматическую основу: «Учитель объясняет тему».
A) объясняет тему
B) новую тему
C) Учитель объясняет ✅
D) Учитель тему`
  },
  pedagogy: {
    label: 'Pedagogika Quiz namunasi',
    title: 'PEDAGOGIKA VA PSIXOLOGIYA',
    subtitle: 'Sinov testlari to‘plami',
    text: `1. Ta’lim jarayonida o‘quvchining individual xususiyatlarini hisobga olish qaysi yondashuvga xos?
A) Differensial yondashuv ✅
B) Reproduktiv yondashuv
C) Avtoritar yondashuv
D) Frontal yondashuv

2. Formativ baholashning asosiy vazifasi nima?
A) Yakuniy baho qo‘yish
B) Rivojlanish uchun qayta aloqa berish ✅
C) O‘quvchilarni saralash
D) Davomatni aniqlash

3. «Yaqin rivojlanish zonasi» tushunchasi kimga tegishli?
A) J. Piaje
B) L. S. Vigotskiy ✅
C) B. Blum
D) A. Maslou`
  }
};

export const COPY = {
  uz: {
    brandSub: 'Yagona elektron pedagogik platforma',
    eyebrow: 'O‘ZBEKISTON PEDAGOGLARI UCHUN YAGONA TA’LIM MAKONI',
    heroTitle: 'Bilimli ustoz —',
    heroAccent: 'kelajak bunyodkori.',
    heroText: 'Attestatsiyaga tayyorlaning, testlar ishlang, Telegram quizlarni PDFga aylantiring va zamonaviy pedagogik bilimlarni egallang.',
    explore: 'Test markaziga o‘tish',
    start: 'Namunaviy testni boshlash',
    search: 'Kerakli kurs, test yoki materialni izlash...',
    platform: 'Platforma imkoniyatlari',
    platformSub: 'Sarhon tumanidan butun O‘zbekistongacha — pedagoglar uchun yagona tizim.',
    subjects: 'Attestatsiya va fanlar markazi',
    subjectsSub: '14 ta fan yo‘nalishi, 20/30/50/100 talik test rejimlari va xatolar tahlili.',
    allSubjects: 'Barcha fanlar',
    library: 'Elektron kutubxona',
    librarySub: 'PDF kitoblar, Word dars ishlanmalari, taqdimotlar va normativ hujjatlar.',
    allMaterials: 'Barcha materiallar',
    videos: 'Videodarslar va seminarlar',
    videosSub: 'Tajribali ustozlar darslari, attestatsiya tushuntirishlari va jonli vebinarlar.',
    news: 'Yangiliklar va qarorlar',
    newsSub: 'Ta’lim sohasidagi muhim yangiliklar, buyruqlar va platforma yangilanishlari.',
    join: 'Shaxsiy kabinetingizni oching',
    joinSub: 'Test natijalari, xatolar ustida ishlash, saqlangan materiallar va elektron sertifikatlar — bir joyda.',
    create: 'Shaxsiy kabinetga kirish',
  },
  ru: {
    brandSub: 'Единая электронная педагогическая платформа',
    eyebrow: 'ЕДИНОЕ ОБРАЗОВАТЕЛЬНОЕ ПРОСТРАНСТВО ДЛЯ ПЕДАГОГОВ УЗБЕКИСТАНА',
    heroTitle: 'Образованный учитель —',
    heroAccent: 'создатель будущего.',
    heroText: 'Готовьтесь к аттестации, проходите тесты, конвертируйте Telegram-викторины в PDF и развивайте педагогическое мастерство.',
    explore: 'Центр тестирования',
    start: 'Начать пробный тест',
    search: 'Поиск курса, теста или материала...',
    platform: 'Возможности платформы',
    platformSub: 'Единая система для педагогов — от районной инициативы до всей республики.',
    subjects: 'Аттестация и предметы',
    subjectsSub: '14 предметов, режимы по 20/30/50/100 вопросов и работа над ошибками.',
    allSubjects: 'Все предметы',
    library: 'Электронная библиотека',
    librarySub: 'PDF-книги, планы уроков в Word, презентации и нормативные документы.',
    allMaterials: 'Все материалы',
    videos: 'Видеоуроки и семинары',
    videosSub: 'Уроки опытных педагогов, разборы аттестации и онлайн-вебинары.',
    news: 'Новости и приказы',
    newsSub: 'Важные новости образования, нормативные акты и обновления платформы.',
    join: 'Откройте личный кабинет',
    joinSub: 'Результаты тестов, анализ ошибок, сохранённые материалы и электронные сертификаты — в одном месте.',
    create: 'Войти в личный кабинет',
  }
};
