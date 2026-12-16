import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowRight, Award, Bell, BookMarked, BookOpen,
  Bookmark, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, FileText, GraduationCap, Globe2, Home,
  Library, LogIn, Menu, Moon, PlayCircle, Search, Settings, ShieldCheck,
  Sparkles, Sun, Target, Trophy, Users, X, Zap, ChartNoAxesCombined
} from 'lucide-react';

const nav = [
  ['home', 'Bosh sahifa', Home],
  ['tests', 'Attestatsiya va testlar', Target],
  ['pedagogy', 'Pedagogika', GraduationCap],
  ['mastery', 'Pedagogik mahorat', Award],
  ['russian', 'Rus tili markazi', Globe2],
  ['library', 'Elektron kutubxona', Library],
  ['videos', 'Video darslar', PlayCircle],
  ['community', 'Hamjamiyat', Users],
  ['news', 'Yangiliklar', FileText],
];

const subjects = [
  { name: 'Pedagogika va psixologiya', count: 248, icon: GraduationCap, color: 'violet', desc: 'Pedagogik yondashuvlar, psixologiya va ta’lim metodikasi' },
  { name: 'Pedagogik mahorat', count: 186, icon: Award, color: 'blue', desc: 'Kasbiy kompetensiya va zamonaviy metodlar' },
  { name: 'Rus tili', count: 320, icon: Globe2, color: 'rose', desc: 'Grammatika, leksika va nutq ko‘nikmalari' },
  { name: 'Ona tili va adabiyot', count: 210, icon: BookOpen, color: 'amber', desc: 'Tilshunoslik, adabiyot va metodika' },
  { name: 'Matematika', count: 195, icon: Activity, color: 'cyan', desc: 'Mantiqiy fikrlash va fan bo‘yicha sinovlar' },
  { name: 'Boshlang‘ich ta’lim', count: 164, icon: BookMarked, color: 'green', desc: 'Boshlang‘ich sinf o‘qituvchilari uchun' },
  { name: 'Informatika', count: 142, icon: Zap, color: 'indigo', desc: 'Raqamli savodxonlik va axborot texnologiyalari' },
  { name: 'Tarix', count: 128, icon: CalendarDays, color: 'orange', desc: 'Jahon va O‘zbekiston tarixi' },
];

const resources = [
  { title: 'Zamonaviy pedagogik texnologiyalar', type: 'Metodik qo‘llanma', category: 'Pedagogika', pages: 84, tag: 'Tavsiya etiladi' },
  { title: 'Attestatsiyaga tayyorgarlik: pedagogika', type: 'Testlar to‘plami', category: 'Testlar', pages: 56, tag: 'Yangi' },
  { title: 'Rus tili grammatikasi: A1–B1', type: 'O‘quv qo‘llanma', category: 'Rus tili', pages: 132, tag: 'Ommabop' },
  { title: 'Dars ishlanmalari namunaviy to‘plami', type: 'Dars ishlanma', category: 'Metodika', pages: 48, tag: 'Foydali' },
];

const questions = [
  { q: 'Ta’lim jarayonida o‘quvchining individual xususiyatlarini hisobga olish qaysi yondashuvga xos?', a: ['Differensial yondashuv', 'Reproduktiv yondashuv', 'Avtoritar yondashuv', 'Faqat frontal yondashuv'], correct: 0, explain: 'Differensial yondashuv o‘quvchilarning qobiliyati, ehtiyoji va o‘zlashtirish sur’atidagi farqlarni hisobga oladi.' },
  { q: 'Formativ baholashning asosiy vazifasi nima?', a: ['Faqat yakuniy baho qo‘yish', 'O‘quv jarayonida rivojlanish uchun qayta aloqa berish', 'O‘quvchilarni saralash', 'Davomatni aniqlash'], correct: 1, explain: 'Formativ baholash o‘qish davomida o‘quvchiga o‘z rivojlanishini tushunish va yaxshilashga yordam beradi.' },
  { q: '“Yaqin rivojlanish zonasi” tushunchasi qaysi olim bilan bog‘liq?', a: ['J. Piaje', 'L. S. Vigotskiy', 'B. Blum', 'A. Maslou'], correct: 1, explain: 'Yaqin rivojlanish zonasi L. S. Vigotskiy tomonidan ishlab chiqilgan tushunchadir.' },
  { q: 'Darsning refleksiya bosqichida asosan nima amalga oshiriladi?', a: ['Yangi mavzu bayoni', 'Uy vazifasini tekshirish', 'O‘quv faoliyati va natijalarini tahlil qilish', 'Davomat olish'], correct: 2, explain: 'Refleksiya bosqichida o‘quvchilar o‘z faoliyati, o‘rganganlari va qiyinchiliklarini tahlil qiladilar.' },
  { q: 'Kompetensiyaviy yondashuv nimaga yo‘naltirilgan?', a: ['Faqat ma’lumot yodlashga', 'Bilimni amaliy vaziyatlarda qo‘llashga', 'Faqat yozma nazoratga', 'Dars vaqtini qisqartirishga'], correct: 1, explain: 'Kompetensiyaviy yondashuv bilim, ko‘nikma va malakalarni real vaziyatlarda qo‘llash qobiliyatini rivojlantiradi.' },
];

const copy = {
  uz: {
    eyebrow: 'O‘ZBEKISTON PEDAGOGLARI UCHUN YAGONA TA’LIM MAKONI',
    heroTitle: 'Bilimli ustoz —',
    heroAccent: 'kelajak bunyodkori.',
    heroText: 'O‘rganing, bilimlaringizni sinang va kasbiy mahoratingizni yangi bosqichga olib chiqing.',
    explore: 'Platformani o‘rganish',
    start: 'Testni boshlash',
    search: 'Kurs, test yoki materialni izlash...',
    platform: 'Platforma imkoniyatlari',
    platformSub: 'Kasbiy rivojlanish uchun barcha zarur vositalar — bir joyda.',
    subjects: 'Bilimingizni sinab ko‘ring',
    subjectsSub: 'Yo‘nalishingizni tanlang va attestatsiyaga puxta tayyorlaning.',
    allSubjects: 'Barcha fanlar',
    library: 'Bilimlar kutubxonasi',
    librarySub: 'Darslaringiz va kasbiy faoliyatingiz uchun saralangan materiallar.',
    allMaterials: 'Barcha materiallar',
    videos: 'Ustozlardan o‘rganing',
    videosSub: 'Tajribali pedagoglar bilan videodarslar va amaliy mashg‘ulotlar.',
    news: 'So‘nggi yangiliklar',
    newsSub: 'Platforma va pedagogik hayotdagi muhim xabarlar.',
    join: 'Kasbiy rivojlanishingizni bugun boshlang',
    joinSub: 'RUSUSTOZ.UZ bilan bilim, tajriba va imkoniyatlar sari bir qadam.',
    create: 'Shaxsiy kabinetga kirish',
  },
  ru: {
    eyebrow: 'ЕДИНОЕ ОБРАЗОВАТЕЛЬНОЕ ПРОСТРАНСТВО ДЛЯ ПЕДАГОГОВ УЗБЕКИСТАНА',
    heroTitle: 'Образованный учитель —',
    heroAccent: 'создатель будущего.',
    heroText: 'Учитесь, проверяйте свои знания и выводите профессиональное мастерство на новый уровень.',
    explore: 'Изучить платформу',
    start: 'Начать тест',
    search: 'Поиск курса, теста или материала...',
    platform: 'Возможности платформы',
    platformSub: 'Все необходимые инструменты для профессионального развития — в одном месте.',
    subjects: 'Проверьте свои знания',
    subjectsSub: 'Выберите направление и подготовьтесь к аттестации.',
    allSubjects: 'Все предметы',
    library: 'Библиотека знаний',
    librarySub: 'Подборка материалов для уроков и профессиональной деятельности.',
    allMaterials: 'Все материалы',
    videos: 'Учитесь у педагогов',
    videosSub: 'Видеоуроки и практические занятия с опытными педагогами.',
    news: 'Последние новости',
    newsSub: 'Важные новости платформы и педагогической жизни.',
    join: 'Начните профессиональное развитие сегодня',
    joinSub: 'С RUSUSTOZ.UZ — к знаниям, опыту и новым возможностям.',
    create: 'Войти в личный кабинет',
  }
};

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ru-theme') || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem('ru-lang') || 'uz');
  const [page, setPage] = useState('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState('');
  const [testOpen, setTestOpen] = useState(false);
  const [question, setQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testDone, setTestDone] = useState(false);
  const [saved, setSaved] = useState([]);
  const [toast, setToast] = useState('');
  const [profileTab, setProfileTab] = useState('overview');
  const [modal, setModal] = useState('');
  const t = copy[lang];

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('ru-theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('ru-lang', lang); }, [lang]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2400); return () => clearTimeout(id); }, [toast]);

  const filteredResources = useMemo(() => resources.filter(x => (x.title + x.category + x.type).toLowerCase().includes(search.toLowerCase())), [search]);
  const go = (id) => { setPage(id); setMobileMenu(false); window.scrollTo({top:0, behavior:'smooth'}); };
  const notify = (msg) => setToast(msg);
  const toggleSaved = (title) => setSaved(old => old.includes(title) ? old.filter(x => x !== title) : [...old, title]);

  const finishTest = () => setTestDone(true);
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  const resetTest = () => { setAnswers({}); setQuestion(0); setTestDone(false); };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button className="brand" onClick={() => go('home')} aria-label="RUSUSTOZ bosh sahifa">
            <span className="brand-mark"><GraduationCap size={23}/></span>
            <span className="brand-copy"><b>RUSUSTOZ<span>.UZ</span></b><small>Yagona pedagogik platforma</small></span>
          </button>
          <nav className="desktop-nav">
            {nav.slice(0,5).map(([id,label]) => <button key={id} className={page===id?'nav-link active':'nav-link'} onClick={()=>go(id)}>{label}</button>)}
            <div className="nav-dropdown">
              <button className="nav-link" onClick={()=>go('library')}>Resurslar <ChevronDown size={14}/></button>
              <div className="dropdown-menu">
                <button onClick={()=>go('library')}>Elektron kutubxona</button>
                <button onClick={()=>go('videos')}>Video darslar</button>
                <button onClick={()=>go('community')}>Pedagogik hamjamiyat</button>
                <button onClick={()=>go('news')}>Yangiliklar</button>
              </div>
            </div>
          </nav>
          <div className="top-actions">
            <button className="icon-btn" title="Tilni almashtirish" onClick={()=>setLang(lang==='uz'?'ru':'uz')}><Globe2 size={18}/><span>{lang.toUpperCase()}</span></button>
            <button className="icon-btn theme-btn" title="Mavzuni almashtirish" onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button>
            <button className="login-btn" onClick={()=>setModal('login')}><LogIn size={16}/> Kirish</button>
            <button className="mobile-menu-btn" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button>
          </div>
        </div>
        {mobileMenu && <div className="mobile-nav">{nav.map(([id,label,Icon])=><button key={id} onClick={()=>go(id)}><Icon size={17}/>{label}</button>)}</div>}
      </header>

      <main>
        {page==='home' && <HomePage t={t} go={go} search={search} setSearch={setSearch} filteredResources={filteredResources} saved={saved} toggleSaved={toggleSaved} openTest={()=>{resetTest();setTestOpen(true)}} notify={notify}/>}
        {page==='tests' && <TestsPage openTest={()=>{resetTest();setTestOpen(true)}} go={go}/>}
        {page==='library' && <LibraryPage search={search} setSearch={setSearch} filteredResources={filteredResources} saved={saved} toggleSaved={toggleSaved}/>}
        {page==='videos' && <VideosPage notify={notify}/>}
        {page==='pedagogy' && <CategoryPage title="Pedagogika va psixologiya" desc="Ta’lim nazariyasi, pedagogik psixologiya va zamonaviy ta’lim yondashuvlari." openTest={()=>{resetTest();setTestOpen(true)}}/>}
        {page==='mastery' && <CategoryPage title="Pedagogik mahorat" desc="Pedagogning kasbiy kompetensiyasi, darsni loyihalash va samarali metodlar." openTest={()=>{resetTest();setTestOpen(true)}}/>}
        {page==='russian' && <CategoryPage title="Rus tili markazi" desc="Rus tili grammatikasi, leksikasi va kommunikativ ko‘nikmalarni rivojlantiring." openTest={()=>{resetTest();setTestOpen(true)}}/>}
        {page==='community' && <CommunityPage notify={notify}/>}
        {page==='news' && <NewsPage/>}
        {page==='profile' && <ProfilePage tab={profileTab} setTab={setProfileTab} saved={saved} go={go}/>}
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><div className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span className="brand-copy"><b>RUSUSTOZ<span>.UZ</span></b><small>Yagona pedagogik platforma</small></span></div><p>O‘zbekiston pedagoglari uchun bilim, tajriba va kasbiy rivojlanish maydoni.</p></div>
          <div><b>Platforma</b><button onClick={()=>go('tests')}>Attestatsiya</button><button onClick={()=>go('library')}>Kutubxona</button><button onClick={()=>go('videos')}>Video darslar</button></div>
          <div><b>Hamjamiyat</b><button onClick={()=>go('community')}>Pedagogik hamjamiyat</button><button onClick={()=>go('news')}>Yangiliklar</button><button onClick={()=>notify('Savol-javob bo‘limi keyingi bosqichda ishga tushadi.')}>Savol-javob</button></div>
          <div><b>Aloqa</b><span>info@rusustoz.uz</span><span>O‘zbekiston</span><span className="footer-note">Demo versiya · 2026</span></div>
        </div>
        <div className="footer-bottom"><span>© 2026 RUSUSTOZ.UZ. Barcha huquqlar himoyalangan.</span><span>Bilimli ustoz — kelajak bunyodkori.</span></div>
      </footer>

      {testOpen && <TestModal question={question} setQuestion={setQuestion} answers={answers} setAnswers={setAnswers} testDone={testDone} finishTest={finishTest} score={score} resetTest={resetTest} close={()=>setTestOpen(false)}/>}
      {modal==='login' && <LoginModal close={()=>setModal('')} onDemo={()=>{setModal('');go('profile');notify('Demo shaxsiy kabinet ochildi.')}}/>}
      {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
      <button className="floating-help" onClick={()=>notify('Yordam markazi tez orada ishga tushadi.')} aria-label="Yordam"><CircleHelp size={21}/></button>
    </div>
  );
}

function HomePage({t,go,search,setSearch,filteredResources,saved,toggleSaved,openTest,notify}) {
  return <>
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div>
          <h1>{t.heroTitle}<br/><em>{t.heroAccent}</em></h1>
          <p>{t.heroText}</p>
          <div className="hero-actions"><button className="btn-primary" onClick={()=>go('tests')}>{t.explore}<ArrowRight size={17}/></button><button className="btn-secondary" onClick={openTest}><PlayCircle size={17}/>{t.start}</button></div>
          <div className="hero-proof"><div className="avatar-stack"><span>U</span><span>M</span><span>F</span><span>+</span></div><div><b>Pedagoglar hamjamiyati</b><small>Birgalikda o‘rganamiz va rivojlanamiz</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"/>
          <div className="hero-image-card">
            <div className="hero-image-top"><span className="live-dot"/> KASBIY RIVOJLANISH</div>
            <div className="hero-illustration">
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
              <div className="book-illustration"><BookOpen size={76} strokeWidth={1.2}/></div>
              <div className="float-card float-card-one"><span className="float-icon blue"><Target size={18}/></span><div><b>Attestatsiya</b><small>Bilimingizni sinang</small></div></div>
              <div className="float-card float-card-two"><span className="float-icon gold"><Award size={18}/></span><div><b>Yangi marralar</b><small>Kasbiy o‘sish sari</small></div></div>
              <div className="float-card float-card-three"><span className="float-icon green"><ChartNoAxesCombined size={18}/></span><div><b>Natijalar tahlili</b><small>Rivojlanishni kuzating</small></div></div>
            </div>
            <div className="hero-image-bottom"><span>RUSUSTOZ.UZ</span><span>01 / 05</span></div>
          </div>
          <div className="hero-stamp"><Sparkles size={17}/><span>Bilim sari<br/>yangi qadam</span></div>
        </div>
      </div>
      <div className="hero-bottom">
        <div><span className="metric-number">08+</span><span className="metric-label">Ta’lim yo‘nalishlari</span></div>
        <div><span className="metric-number">1000+</span><span className="metric-label">O‘quv materiallari</span></div>
        <div><span className="metric-number">24/7</span><span className="metric-label">O‘rganish imkoniyati</span></div>
        <div className="hero-search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search}/><button onClick={()=>go('library')}><ArrowRight size={18}/></button></div>
      </div>
    </section>

    <section className="section section-platform">
      <SectionHeading eyebrow="BIZNING IMKONIYATLAR" title={t.platform} text={t.platformSub}/>
      <div className="feature-grid">
        <FeatureCard icon={Target} number="01" title="Attestatsiya markazi" text="Mavzuli testlar, sinov imtihonlari va bilimlar tahlili." onClick={()=>go('tests')} color="blue"/>
        <FeatureCard icon={GraduationCap} number="02" title="Pedagogik rivojlanish" text="Pedagogika, psixologiya va pedagogik mahorat." onClick={()=>go('pedagogy')} color="violet"/>
        <FeatureCard icon={Library} number="03" title="Elektron kutubxona" text="Metodik qo‘llanmalar, dars ishlanmalar va resurslar." onClick={()=>go('library')} color="green"/>
        <FeatureCard icon={PlayCircle} number="04" title="Video darslar" text="Tajribali ustozlardan amaliy bilim va tavsiyalar." onClick={()=>go('videos')} color="orange"/>
      </div>
    </section>

    <section className="section subjects-section">
      <div className="section-heading-row"><SectionHeading eyebrow="BILIM VA TAJRIBA" title={t.subjects} text={t.subjectsSub}/><button className="text-link" onClick={()=>go('tests')}>{t.allSubjects}<ArrowRight size={16}/></button></div>
      <div className="subject-grid">{subjects.map((s,i)=><button className="subject-card" key={s.name} onClick={()=>go(i===0?'pedagogy':i===1?'mastery':i===2?'russian':'tests')}><span className={'subject-icon '+s.color}><s.icon size={22}/></span><span className="subject-info"><b>{s.name}</b><small>{s.count} ta test va savol</small></span><ArrowUpRightIcon/></button>)}</div>
    </section>

    <section className="section library-section">
      <div className="section-heading-row"><SectionHeading eyebrow="SARALANGAN RESURSLAR" title={t.library} text={t.librarySub}/><button className="text-link" onClick={()=>go('library')}>{t.allMaterials}<ArrowRight size={16}/></button></div>
      <div className="resource-grid">{filteredResources.slice(0,3).map((r,i)=><ResourceCard key={r.title} item={r} index={i} saved={saved.includes(r.title)} toggleSaved={toggleSaved}/>)}</div>
    </section>

    <section className="video-band">
      <div className="video-band-inner"><div><div className="eyebrow light"><span className="eyebrow-line"/>VIDEO TA’LIM</div><h2>{t.videos}</h2><p>{t.videosSub}</p><button className="btn-light" onClick={()=>go('videos')}>Videodarslarni ko‘rish <ArrowRight size={17}/></button></div><div className="video-preview"><div className="video-play"><PlayCircle size={46}/></div><div className="video-caption"><span>METODIK TAVSIYA</span><b>Samarali dars — puxta reja va to‘g‘ri yondashuv</b></div></div></div>
    </section>

    <section className="section news-section"><div className="section-heading-row"><SectionHeading eyebrow="AXBOROT MAYDONI" title={t.news} text={t.newsSub}/><button className="text-link" onClick={()=>go('news')}>Barcha yangiliklar <ArrowRight size={16}/></button></div><div className="news-grid"><NewsCard date="12 DEKABR, 2026" category="PLATFORMA" title="RUSUSTOZ.UZ — pedagoglar uchun yagona bilim maydoni" onClick={()=>go('news')}/><NewsCard date="08 DEKABR, 2026" category="METODIKA" title="Zamonaviy ta’limda pedagogik mahoratning o‘rni" onClick={()=>go('news')}/><NewsCard date="02 DEKABR, 2026" category="TA’LIM" title="Kasbiy rivojlanish: uzluksiz o‘rganish sari" onClick={()=>go('news')}/></div></section>

    <section className="cta-section"><div className="cta-orb orb-a"/><div className="cta-orb orb-b"/><div className="cta-content"><span className="eyebrow light"><span className="eyebrow-line"/>SIZNING RIVOJLANISHINGIZ — BIZNING MAQSADIMIZ</span><h2>{t.join}</h2><p>{t.joinSub}</p><button className="btn-light" onClick={()=>go('profile')}>{t.create}<ArrowRight size={17}/></button></div></section>
  </>;
}

function ArrowUpRightIcon(){return <ArrowDownRight className="subject-arrow" size={18}/>}

function SectionHeading({eyebrow,title,text}) { return <div className="section-heading"><div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div><h2>{title}</h2><p>{text}</p></div>; }

function FeatureCard({icon:Icon,number,title,text,onClick,color}) {return <button className="feature-card" onClick={onClick}><div className="feature-top"><span className={'feature-icon '+color}><Icon size={23}/></span><span className="feature-number">{number}</span></div><h3>{title}</h3><p>{text}</p><span className="feature-link">Batafsil <ArrowRight size={15}/></span></button>}

function ResourceCard({item,index,saved,toggleSaved}) {return <article className="resource-card"><div className={'resource-cover cover-'+index}><div className="cover-brand">RUSUSTOZ<span>.UZ</span></div><div className="cover-art">{index===0?<BookOpen size={55}/>:index===1?<Target size={55}/>:<Globe2 size={55}/>}</div><span className="cover-type">{item.type}</span></div><div className="resource-body"><div className="resource-meta"><span>{item.category}</span><span>·</span><span>{item.pages} bet</span></div><h3>{item.title}</h3><div className="resource-bottom"><span className="resource-tag">{item.tag}</span><button className={saved?'save-btn saved':'save-btn'} onClick={()=>toggleSaved(item.title)} title="Saqlash"><Bookmark size={17} fill={saved?'currentColor':'none'}/></button></div></div></article>}

function NewsCard({date,category,title,onClick}) {return <button className="news-card" onClick={onClick}><div className="news-card-top"><span>{category}</span><small>{date}</small></div><h3>{title}</h3><span className="news-read">Batafsil <ArrowRight size={15}/></span></button>}

function PageIntro({eyebrow,title,text}) {return <div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div><h1>{title}</h1><p>{text}</p></div>}

function TestsPage({openTest,go}) {return <div className="inner-page"><PageIntro eyebrow="ATTESTATSIYAGA TAYYORGARLIK" title="Bilimingizni sinang." text="Fan va yo‘nalishni tanlang. Namunaviy testlar orqali bilimlaringizni mustahkamlang va natijalaringizni tahlil qiling."/><div className="test-highlight"><div><span className="pill-label"><Sparkles size={13}/> TAVSIYA ETILADI</span><h2>Pedagogika va psixologiya</h2><p>Pedagogik nazariya, ta’lim metodikasi va psixologik yondashuvlar bo‘yicha namunaviy sinov.</p><div className="test-details"><span><FileText size={15}/> 50 ta savol</span><span><Clock3 size={15}/> 60 daqiqa</span><span><Target size={15}/> O‘rta daraja</span></div><button className="btn-primary" onClick={openTest}>Sinovni boshlash <ArrowRight size={16}/></button></div><div className="test-highlight-art"><div className="circle-score">50<span>savol</span></div><Target size={86}/></div></div><div className="section-heading compact"><div className="eyebrow"><span className="eyebrow-line"/>FANLAR</div><h2>Yo‘nalishni tanlang</h2><p>Har bir fan bo‘yicha mavzuli testlar va sinov imtihonlari.</p></div><div className="subject-grid">{subjects.map(s=><button className="subject-card" key={s.name} onClick={openTest}><span className={'subject-icon '+s.color}><s.icon size={22}/></span><span className="subject-info"><b>{s.name}</b><small>{s.count} ta test va savol</small></span><ChevronRight size={18}/></button>)}</div><div className="notice"><ShieldCheck size={19}/><p>Ushbu sahifadagi savollar attestatsiyaga tayyorgarlik uchun namunaviy materiallardir. Ular rasmiy imtihon savollari hisoblanmaydi.</p></div></div>}

function LibraryPage({search,setSearch,filteredResources,saved,toggleSaved}) {return <div className="inner-page"><PageIntro eyebrow="ELEKTRON RESURSLAR" title="Bilimlar kutubxonasi." text="Pedagogik faoliyatingizda foydalanish uchun metodik qo‘llanmalar, dars ishlanmalari va o‘quv materiallari."/><div className="library-toolbar"><div className="search-field"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Material nomi yoki yo‘nalish bo‘yicha izlash..."/></div><span className="result-count">{filteredResources.length} ta material</span></div><div className="resource-grid library-results">{filteredResources.map((r,i)=><ResourceCard key={r.title} item={r} index={i%3} saved={saved.includes(r.title)} toggleSaved={toggleSaved}/>)}</div><div className="notice"><BookOpen size={19}/><p>Materiallarni yuklab olish va shaxsiy kabinetda saqlash imkoniyatlari backend ulangandan so‘ng faollashtiriladi. Hozircha bu demo katalog.</p></div></div>}

function VideosPage({notify}) {const vids=[['Darsni samarali rejalashtirish','Metodika · 18:24'],['Formativ baholash usullari','Pedagogika · 22:10'],['Interfaol metodlardan foydalanish','Amaliyot · 16:45']];return <div className="inner-page"><PageIntro eyebrow="VIDEO TA’LIM" title="Ustozlardan o‘rganing." text="Kasbiy mahoratni oshirishga xizmat qiladigan videodarslar va amaliy mashg‘ulotlar."/><div className="video-list">{vids.map((v,i)=><button className="video-row" key={v[0]} onClick={()=>notify('Video darslar katalogi demo holatida. Video fayllar keyingi bosqichda ulanadi.')}><div className={'video-thumb thumb-'+i}><PlayCircle size={35}/></div><div className="video-row-info"><span>0{i+1} · {v[1]}</span><b>{v[0]}</b><small>RUSUSTOZ.UZ metodik media</small></div><ArrowRight size={19}/></button>)}</div></div>}

function CategoryPage({title,desc,openTest}) {return <div className="inner-page"><PageIntro eyebrow="TA’LIM YO‘NALISHI" title={title+'.'} text={desc}/><div className="category-panel"><div className="category-panel-icon"><GraduationCap size={34}/></div><div><h2>O‘rganish va mustahkamlash</h2><p>Mavzular bo‘yicha materiallar, namunaviy testlar va o‘zlashtirishni tekshirish uchun interaktiv sinovlar.</p><button className="btn-primary" onClick={openTest}>Namunaviy testni boshlash <ArrowRight size={16}/></button></div></div><div className="section-heading compact"><div className="eyebrow"><span className="eyebrow-line"/>O‘QUV REJASI</div><h2>Asosiy mavzular</h2></div><div className="topic-list">{['Asosiy tushunchalar va nazariy asoslar','Zamonaviy yondashuvlar va metodlar','Amaliy vaziyatlar tahlili','Mustaqil tayyorgarlik va nazorat'].map((x,i)=><div className="topic-row" key={x}><span>0{i+1}</span><b>{x}</b><span className="topic-status">Materiallar tayyorlanmoqda</span></div>)}</div></div>}

function CommunityPage({notify}) {return <div className="inner-page"><PageIntro eyebrow="BIRGALIKDA RIVOJLANAMIZ" title="Pedagogik hamjamiyat." text="Tajriba almashish, metodik g‘oyalar bilan bo‘lishish va kasbiy savollarga birgalikda yechim topish maydoni."/><div className="community-box"><Users size={42}/><h2>Ustozlar fikri muhim</h2><p>Hamjamiyat, muhokamalar va savol-javob imkoniyatlari keyingi bosqichda ishga tushiriladi.</p><button className="btn-primary" onClick={()=>notify('Hamjamiyat moduli keyingi bosqichda ulanadi.')}>Yangiliklardan xabardor bo‘lish <ArrowRight size={16}/></button></div></div>}

function NewsPage() {return <div className="inner-page"><PageIntro eyebrow="AXBOROT MAYDONI" title="Yangiliklar va e’lonlar." text="RUSUSTOZ.UZ platformasi, pedagogik faoliyat va ta’lim sohasidagi yangiliklar."/><div className="news-grid news-page-grid"><NewsCard date="12 DEKABR, 2026" category="PLATFORMA" title="RUSUSTOZ.UZ — pedagoglar uchun yagona bilim maydoni"/><NewsCard date="08 DEKABR, 2026" category="METODIKA" title="Zamonaviy ta’limda pedagogik mahoratning o‘rni"/><NewsCard date="02 DEKABR, 2026" category="TA’LIM" title="Kasbiy rivojlanish: uzluksiz o‘rganish sari"/></div></div>}

function ProfilePage({tab,setTab,saved,go}) {const tabs=[['overview','Umumiy ko‘rinish'],['results','Test natijalarim'],['saved','Saqlanganlar'],['plan','O‘quv rejam'],['settings','Sozlamalar']];return <div className="inner-page"><PageIntro eyebrow="SHAXSIY KABINET" title="Xush kelibsiz, ustoz!" text="Shaxsiy rivojlanishingiz, test natijalaringiz va o‘quv faoliyatingizni bir joyda kuzating."/><div className="profile-layout"><aside className="profile-sidebar"><div className="profile-person"><div className="profile-avatar">U</div><b>Demo foydalanuvchi</b><small>Pedagog · Demo profil</small><span className="profile-status"><span/> Faol</span></div>{tabs.map(([id,label])=><button key={id} className={tab===id?'profile-tab active':'profile-tab'} onClick={()=>setTab(id)}>{label}<ChevronRight size={16}/></button>)}</aside><div className="profile-main">{tab==='overview'&&<><div className="profile-welcome"><div><span>SHAXSIY KO‘RSATKICHLAR</span><h2>Rivojlanish sari!</h2><p>Bu ko‘rsatkichlar demo ma’lumotlar asosida namoyish etilmoqda.</p></div><Award size={40}/></div><div className="stat-grid"><Stat value="85%" label="Namunaviy natija" icon={Target}/><Stat value="24" label="Ishlangan testlar" icon={FileText}/><Stat value="12" label="O‘rganilgan mavzular" icon={BookOpen}/><Stat value="3" label="Platforma sertifikatlari" icon={Award}/></div><div className="profile-progress"><div className="progress-heading"><b>Haftalik o‘quv maqsadi</b><span>4 / 5 soat</span></div><div className="progress-track"><span style={{width:'80%'}}/></div><small>Yana 1 soat o‘qib, haftalik maqsadingizga erishing.</small></div></>}{tab==='results'&&<div className="empty-state"><ChartNoAxesCombined size={36}/><h3>Test natijalari</h3><p>Hozircha demo profil uchun saqlangan natijalar mavjud emas.</p><button className="btn-primary" onClick={()=>go('tests')}>Test ishlash <ArrowRight size={16}/></button></div>}{tab==='saved'&&<div className="saved-list"><h2>Saqlangan materiallar</h2>{saved.length?saved.map(x=><div className="saved-item" key={x}><BookMarked size={18}/>{x}</div>):<p>Hozircha saqlangan materiallar yo‘q. Kutubxonadan kerakli materiallarni saqlashingiz mumkin.</p>}<button className="btn-secondary" onClick={()=>go('library')}>Kutubxonaga o‘tish</button></div>}{tab==='plan'&&<div className="empty-state"><CalendarDays size={36}/><h3>Shaxsiy o‘quv reja</h3><p>O‘quv rejasini shakllantirish imkoniyati keyingi bosqichda qo‘shiladi.</p></div>}{tab==='settings'&&<div className="empty-state"><Settings size={36}/><h3>Kabinet sozlamalari</h3><p>Profil va xavfsizlik sozlamalari backend ulangandan so‘ng faollashadi.</p></div>}</div></div><div className="demo-disclaimer"><ShieldCheck size={17}/> Shaxsiy kabinet hozircha namoyish rejimida. Haqiqiy hisoblar va ma’lumotlarni saqlash uchun backend talab etiladi.</div></div>}

function Stat({value,label,icon:Icon}){return <div className="stat-card"><span><Icon size={19}/></span><b>{value}</b><small>{label}</small></div>}

function TestModal({question,setQuestion,answers,setAnswers,testDone,finishTest,score,resetTest,close}) {const q=questions[question];return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="test-modal"><div className="modal-head"><div><span className="eyebrow"><span className="eyebrow-line"/>NAMUNAVIY SINOV</span><h2>Pedagogika va psixologiya</h2></div><button className="icon-btn" onClick={close}><X/></button></div>{!testDone?<><div className="test-progress-label"><span>Savol {question+1} / {questions.length}</span><span>{Math.round((Object.keys(answers).length/questions.length)*100)}% bajarildi</span></div><div className="progress-track"><span style={{width:`${((question+1)/questions.length)*100}%`}}/></div><div className="question-area"><h3>{q.q}</h3><div className="answer-list">{q.a.map((a,i)=><button key={a} className={answers[question]===i?'answer-option selected':'answer-option'} onClick={()=>setAnswers({...answers,[question]:i})}><span className="answer-letter">{String.fromCharCode(65+i)}</span>{a}{answers[question]===i&&<Check size={17}/>}</button>)}</div></div><div className="modal-footer"><button className="btn-secondary" disabled={question===0} onClick={()=>setQuestion(question-1)}><ChevronLeft size={16}/> Oldingi</button>{question<questions.length-1?<button className="btn-primary" disabled={answers[question]===undefined} onClick={()=>setQuestion(question+1)}>Keyingi <ChevronRight size={16}/></button>:<button className="btn-primary" disabled={answers[question]===undefined} onClick={finishTest}>Yakunlash <Check size={16}/></button>}</div></>:<div className="test-result"><div className="result-medal"><Trophy size={38}/></div><span className="eyebrow">SINOV YAKUNLANDI</span><h2>{score} / {questions.length}</h2><p>Siz {Math.round(score/questions.length*100)}% natija ko‘rsatdingiz.</p><div className="result-review">{questions.map((x,i)=><div key={i}><span className={answers[i]===x.correct?'correct-dot':'wrong-dot'}>{answers[i]===x.correct?'✓':'!'}</span><div><b>{`Savol ${i+1}: ${x.q}`}</b><small>{x.explain}</small></div></div>)}</div><div className="modal-footer"><button className="btn-secondary" onClick={resetTest}>Qayta ishlash</button><button className="btn-primary" onClick={close}>Yopish <Check size={16}/></button></div></div>}</div></div>}

function LoginModal({close,onDemo}) {return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="login-modal"><button className="modal-close icon-btn" onClick={close}><X/></button><div className="login-logo"><span className="brand-mark"><GraduationCap size={24}/></span></div><div className="eyebrow centered"><span className="eyebrow-line"/>XUSH KELIBSIZ</div><h2>Shaxsiy kabinetga kirish</h2><p>Davom etish uchun hisobingizga kiring.</p><label>Telefon raqam yoki email</label><input className="form-input" placeholder="+998 90 123 45 67 yoki email"/><label>Parol</label><input className="form-input" type="password" placeholder="Parolingiz"/><button className="btn-primary full-btn" onClick={onDemo}>Demo kabinetni ochish <ArrowRight size={16}/></button><small className="login-note">Hozircha haqiqiy autentifikatsiya ulanmagan. Tugma demo kabinetni ochadi.</small></div></div>}

export default App;