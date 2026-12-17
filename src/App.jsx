import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight, ArrowRight, Award, BookMarked, BookOpen, Bookmark,
  ChartNoAxesCombined, ChevronDown, ChevronRight, CircleHelp, Clock3,
  FileText, Globe2, GraduationCap, Home, Library, LogIn, Menu, Moon,
  PlayCircle, Search, Send, ShieldCheck, Sparkles, Sun, Target, Trophy,
  Users, X
} from 'lucide-react';
import {
  CATEGORY_DETAILS, COMMUNITY_GROUPS, COPY, NEWS_ITEMS, QA_ITEMS,
  RESOURCES, SUBJECTS, TEACHER_RATINGS, VIDEOS
} from './data/platformData';
import { Analytics } from '@vercel/analytics/react';
import TestModal from './components/TestModal';
import TelegramPdfPage from './components/TelegramPdfPage';
import { ProfilePage, RatingsPage } from './components/ProfileAndAdmin';

const NAV_ITEMS = [
  ['home', 'Bosh sahifa', Home],
  ['tests', 'Attestatsiya', Target],
  ['pedagogy', 'Pedagogika', GraduationCap],
  ['mastery', 'Pedmahorat', Award],
  ['russian', 'Rus tili', Globe2],
  ['telegram-pdf', 'Telegram → PDF', Send],
  ['library', 'Kutubxona', Library],
  ['videos', 'Videodarslar', PlayCircle],
  ['ratings', 'Reyting', Trophy],
  ['community', 'Hamjamiyat', Users],
  ['news', 'Yangiliklar', FileText],
];

const ROUTE_TITLES = {
  home: 'RUSUSTOZ.UZ — Pedagoglar uchun yagona elektron ta’lim platformasi',
  tests: 'Attestatsiya va test markazi | RUSUSTOZ.UZ',
  pedagogy: 'Pedagogika va psixologiya | RUSUSTOZ.UZ',
  mastery: 'Pedagogik mahorat | RUSUSTOZ.UZ',
  russian: 'Rus tili markazi | RUSUSTOZ.UZ',
  'telegram-pdf': 'Telegram testlarini PDFga aylantirish (@RusUstozPDFBot) | RUSUSTOZ.UZ',
  library: 'Elektron kutubxona | RUSUSTOZ.UZ',
  videos: 'Videodarslar va seminarlar | RUSUSTOZ.UZ',
  ratings: 'O‘qituvchilar reytingi va tanlovlar | RUSUSTOZ.UZ',
  community: 'Pedagoglar hamjamiyati va Savol-javob | RUSUSTOZ.UZ',
  news: 'Yangiliklar va qarorlar | RUSUSTOZ.UZ',
  profile: 'Shaxsiy kabinet | RUSUSTOZ.UZ',
};

const getPageFromPath = () => {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return slug && ROUTE_TITLES[slug] ? slug : 'home';
};

function App() {
  const [theme, setTheme] = useState(() => (localStorage.getItem('ru-theme') === 'dark' ? 'dark' : 'light'));
  const [lang, setLang] = useState(() => (localStorage.getItem('ru-lang') === 'ru' ? 'ru' : 'uz'));
  const [page, setPage] = useState(getPageFromPath);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState('');
  const [testModal, setTestModal] = useState({ open: false, subject: 'all' });
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ru-saved') || '[]'); } catch { return []; }
  });
  const [testHistory, setTestHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ru-history') || '[]'); } catch { return []; }
  });
  const [toast, setToast] = useState('');
  const [profileTab, setProfileTab] = useState('overview');
  const [modal, setModal] = useState('');
  const t = COPY[lang] || COPY.uz;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ru-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ru-lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('ru-saved', JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem('ru-history', JSON.stringify(testHistory));
  }, [testHistory]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    document.title = ROUTE_TITLES[page] || ROUTE_TITLES.home;
  }, [page]);

  useEffect(() => {
    const onPop = () => setPage(getPageFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const filteredResources = useMemo(
    () => RESOURCES.filter(x => (x.title + x.category + x.type + x.format).toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const go = (id) => {
    const targetPath = id === 'home' ? '/' : `/${id}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setPage(id);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const notify = (msg) => setToast(msg);
  const toggleSaved = (title) => {
    setSaved(old => old.includes(title) ? old.filter(x => x !== title) : [...old, title]);
  };

  const openTest = (subject = 'all') => setTestModal({ open: true, subject });
  const saveTestResult = (entry) => setTestHistory(old => [entry, ...old].slice(0, 20));

  return (
    <div className="app-shell">
      <header className="topbar no-print">
        <div className="topbar-inner">
          <button className="brand" onClick={() => go('home')} aria-label="RUSUSTOZ bosh sahifa">
            <span className="brand-mark"><GraduationCap size={23}/></span>
            <span className="brand-copy">
              <b>RUSUSTOZ<span>.UZ</span></b>
              <small>{t.brandSub}</small>
            </span>
          </button>

          <nav className="desktop-nav">
            {NAV_ITEMS.slice(0, 6).map(([id, label]) => (
              <button
                key={id}
                className={page === id ? 'nav-link active' : 'nav-link'}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}
            <div className="nav-dropdown">
              <button className="nav-link" onClick={() => go('library')}>
                Bo‘limlar <ChevronDown size={14}/>
              </button>
              <div className="dropdown-menu">
                <button onClick={() => go('library')}>Elektron kutubxona</button>
                <button onClick={() => go('videos')}>Videodarslar</button>
                <button onClick={() => go('ratings')}>Reyting va tanlovlar</button>
                <button onClick={() => go('community')}>Hamjamiyat va Savol-javob</button>
                <button onClick={() => go('news')}>Yangiliklar</button>
                <button onClick={() => go('profile')}>Shaxsiy kabinet</button>
              </div>
            </div>
          </nav>

          <div className="top-actions">
            <button className="icon-btn" title="Tilni almashtirish" onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')}>
              <Globe2 size={18}/><span>{lang.toUpperCase()}</span>
            </button>
            <button className="icon-btn theme-btn" title="Mavzuni almashtirish" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
            </button>
            <button className="login-btn" onClick={() => setModal('login')}>
              <LogIn size={16}/> Kirish
            </button>
            <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menyu">
              {mobileMenu ? <X/> : <Menu/>}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="mobile-nav">
            {NAV_ITEMS.map(([id, label, Icon]) => (
              <button key={id} onClick={() => go(id)}>
                <Icon size={17}/>{label}
              </button>
            ))}
            <button onClick={() => go('profile')}>
              <ShieldCheck size={17}/>Shaxsiy kabinet
            </button>
          </div>
        )}
      </header>

      <main>
        {page === 'home' && (
          <HomePage
            t={t}
            lang={lang}
            go={go}
            search={search}
            setSearch={setSearch}
            filteredResources={filteredResources}
            saved={saved}
            toggleSaved={toggleSaved}
            openTest={openTest}
          />
        )}
        {page === 'tests' && <TestsPage lang={lang} openTest={openTest}/>}
        {page === 'telegram-pdf' && <TelegramPdfPage notify={notify}/>}
        {page === 'library' && (
          <LibraryPage
            search={search}
            setSearch={setSearch}
            filteredResources={filteredResources}
            saved={saved}
            toggleSaved={toggleSaved}
            notify={notify}
          />
        )}
        {page === 'videos' && <VideosPage notify={notify}/>}
        {(page === 'pedagogy' || page === 'mastery' || page === 'russian') && (
          <CategoryPage
            detail={CATEGORY_DETAILS[page]}
            subjectId={page}
            openTest={openTest}
          />
        )}
        {page === 'ratings' && <RatingsPage notify={notify}/>}
        {page === 'community' && <CommunityPage notify={notify}/>}
        {page === 'news' && <NewsPage/>}
        {page === 'profile' && (
          <ProfilePage
            tab={profileTab}
            setTab={setProfileTab}
            saved={saved}
            testHistory={testHistory}
            go={go}
            notify={notify}
          />
        )}
      </main>

      <footer className="footer no-print">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-mark"><GraduationCap size={22}/></span>
              <span className="brand-copy">
                <b>RUSUSTOZ<span>.UZ</span></b>
                <small>Yagona elektron pedagogik platforma</small>
              </span>
            </div>
            <p>Sarhon tumani tashabbusidan butun O‘zbekiston pedagoglari uchun yagona bilim, attestatsiya va tajriba almashish maydoni.</p>
          </div>
          <div>
            <b>Asosiy bo‘limlar</b>
            <button onClick={() => go('tests')}>Attestatsiya markazi</button>
            <button onClick={() => go('telegram-pdf')}>Telegram → PDF</button>
            <button onClick={() => go('library')}>Elektron kutubxona</button>
            <button onClick={() => go('videos')}>Videodarslar</button>
          </div>
          <div>
            <b>Hamjamiyat</b>
            <button onClick={() => go('ratings')}>O‘qituvchilar reytingi</button>
            <button onClick={() => go('community')}>Metodik birlashmalar</button>
            <button onClick={() => go('news')}>Yangiliklar va qarorlar</button>
            <button onClick={() => go('profile')}>Shaxsiy kabinet</button>
          </div>
          <div>
            <b>Bizning loyihalar</b>
            <a href="https://rususta.uz" target="_blank" rel="noopener noreferrer">rususta.uz</a>
            <a href="https://slovo56.netlify.app/" target="_blank" rel="noopener noreferrer">slovo56.netlify.app</a>
          </div>
          <div>
            <b>Aloqa va Mualliflar</b>
            <span>info@rusustoz.uz</span>
            <span>@RusUstozPDFBot</span>
            <span><a href="https://t.me/domla56">Islombek G'afforov</a></span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 RUSUSTOZ.UZ. Barcha huquqlar himoyalangan.</span>
          <span>Ustoz: Islombek G‘afforov · Dasturchi: Raxmatullo Shermatov</span>
        </div>
      </footer>

      {testModal.open && (
        <TestModal
          initialSubject={testModal.subject}
          previousResults={testHistory}
          onSaveResult={saveTestResult}
          close={() => setTestModal({ open: false, subject: 'all' })}
        />
      )}

      {modal === 'login' && (
        <LoginModal
          close={() => setModal('')}
          onDemo={() => {
            setModal('');
            go('profile');
            notify('Shaxsiy kabinetga muvaffaqiyatli kirdingiz.');
          }}
        />
      )}

      {toast && <div className="toast no-print"><ShieldCheck size={17}/>{toast}</div>}
      <button
        className="floating-help no-print"
        onClick={() => notify('Yordam va AI metodik maslahatchi keyingi bosqichda ishga tushadi.')}
        aria-label="Yordam"
      >
        <CircleHelp size={21}/>
      </button>
      <Analytics />
    </div>
  );
}

function HomePage({ t, lang, go, search, setSearch, filteredResources, saved, toggleSaved, openTest }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div>
            <h1>{t.heroTitle}<br/><em>{t.heroAccent}</em></h1>
            <p>{t.heroText}</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => go('tests')}>{t.explore}<ArrowRight size={17}/></button>
              <button className="btn-secondary" onClick={() => openTest('all')}><PlayCircle size={17}/>{t.start}</button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack"><span>D</span><span>S</span><span>M</span><span>+</span></div>
              <div>
                <b>Pedagoglar hamjamiyati</b>
                <small>Sarhon tumani va butun respublika o‘qituvchilari bir safda</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"/>
            <div className="hero-image-card">
              <div className="hero-image-top">
                <span><span className="live-dot"/>ONLINE PLATFORMA</span>
                <span>RUSUSTOZ.UZ</span>
              </div>
              <div className="hero-illustration">
                <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
                <div className="book-illustration"><BookOpen size={76} strokeWidth={1.2}/></div>
                <div className="float-card float-card-one">
                  <span className="float-icon blue"><Target size={18}/></span>
                  <div><b>Attestatsiya</b><small>20–100 talik testlar</small></div>
                </div>
                <div className="float-card float-card-two">
                  <span className="float-icon gold"><Send size={18}/></span>
                  <div><b>Telegram → PDF</b><small>@RusUstozPDFBot</small></div>
                </div>
                <div className="float-card float-card-three">
                  <span className="float-icon green"><ChartNoAxesCombined size={18}/></span>
                  <div><b>Natijalar tahlili</b><small>Xatolar ustida ishlash</small></div>
                </div>
              </div>
              <div className="hero-image-bottom"><span>14 TA FAN YO‘NALISHI</span><span>UZ / RU</span></div>
            </div>
            <div className="hero-stamp"><Sparkles size={17}/><span>Bilim sari<br/>birgalikda</span></div>
          </div>
        </div>

        <div className="hero-bottom">
          <div><span className="metric-number">14</span><span className="metric-label">Attestatsiya fanlari</span></div>
          <div><span className="metric-number">12+</span><span className="metric-label">Platforma bo‘limlari</span></div>
          <div><span className="metric-number">24/7</span><span className="metric-label">Onlayn tayyorgarlik</span></div>
          <div className="hero-search">
            <Search size={18}/>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search}/>
            <button onClick={() => go('library')} aria-label="Izlash"><ArrowRight size={18}/></button>
          </div>
        </div>
      </section>

      <section className="section section-platform">
        <SectionHeading eyebrow="ASOSIY BO‘LIMLAR" title={t.platform} text={t.platformSub}/>
        <div className="feature-grid">
          <FeatureCard icon={Target} number="01" title="Attestatsiya markazi" text="20, 30, 50 va 100 savollik vaqtli sinovlar hamda xatolar tahlili." onClick={() => go('tests')} color="blue"/>
          <FeatureCard icon={GraduationCap} number="02" title="Pedagogika va mahorat" text="Nazariya, yosh psixologiyasi, STEAM va interfaol dars metodlari." onClick={() => go('pedagogy')} color="violet"/>
          <FeatureCard icon={Send} number="03" title="Telegram → PDF" text="Telegram Quiz testlarini bir zumda rasmiy PDF varaqaga aylantiring." onClick={() => go('telegram-pdf')} color="green"/>
          <FeatureCard icon={Library} number="04" title="Kutubxona va Reyting" text="PDF qo‘llanmalar, Word ishlanmalar, videodarslar va ustozlar reytingi." onClick={() => go('library')} color="orange"/>
        </div>
      </section>

      <section className="section subjects-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow="FANLAR KESIMIDA" title={t.subjects} text={t.subjectsSub}/>
          <button className="text-link" onClick={() => go('tests')}>{t.allSubjects} (14)<ArrowRight size={16}/></button>
        </div>
        <div className="subject-grid">
          {SUBJECTS.slice(0, 8).map((s) => (
            <button
              className="subject-card"
              key={s.id}
              onClick={() => go(s.id === 'pedagogy' || s.id === 'mastery' || s.id === 'russian' ? s.id : 'tests')}
            >
              <span className={'subject-icon ' + s.color}><s.icon size={22}/></span>
              <span className="subject-info">
                <b>{lang === 'ru' ? s.nameRu : s.name}</b>
                <small>{s.count} ta test va savol</small>
              </span>
              <ArrowDownRight className="subject-arrow" size={18}/>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="bot-banner">
          <div className="bot-banner-info">
            <span className="pill-label"><Send size={13}/> YANGI XIZMAT · @RusUstozPDFBot</span>
            <h2>Telegramdagi Quiz testlarini PDF qiling!</h2>
            <p>
              Testlarni qayta terib o‘tirmang: Telegram quizni yuboring yoki nusxalab joylashtiring va o‘quvchilar hamda o‘qituvchilar uchun tayyor PDF oling.
            </p>
          </div>
          <div className="bot-banner-actions">
            <button className="btn-light" onClick={() => go('telegram-pdf')}>
              Konverterni ochish <ArrowRight size={16}/>
            </button>
          </div>
        </div>
      </section>

      <section className="section library-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow="SARALANGAN RESURSLAR" title={t.library} text={t.librarySub}/>
          <button className="text-link" onClick={() => go('library')}>{t.allMaterials}<ArrowRight size={16}/></button>
        </div>
        <div className="resource-grid">
          {filteredResources.slice(0, 3).map((r, i) => (
            <ResourceCard key={r.id} item={r} index={i} saved={saved.includes(r.title)} toggleSaved={toggleSaved}/>
          ))}
        </div>
      </section>

      <section className="video-band">
        <div className="video-band-inner">
          <div>
            <div className="eyebrow light"><span className="eyebrow-line"/>VIDEO TA’LIM</div>
            <h2>{t.videos}</h2>
            <p>{t.videosSub}</p>
            <button className="btn-light" onClick={() => go('videos')}>Videodarslarni ko‘rish <ArrowRight size={17}/></button>
          </div>
          <div className="video-preview" onClick={() => go('videos')} style={{ cursor: 'pointer' }}>
            <div className="video-play"><PlayCircle size={46}/></div>
            <div className="video-caption">
              <span>METODIK TAVSIYA</span>
              <b>Samarali dars — puxta reja va to‘g‘ri yondashuv</b>
            </div>
          </div>
        </div>
      </section>

      <section className="section news-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow="AXBOROT MAYDONI" title={t.news} text={t.newsSub}/>
          <button className="text-link" onClick={() => go('news')}>Barcha yangiliklar <ArrowRight size={16}/></button>
        </div>
        <div className="news-grid">
          {NEWS_ITEMS.slice(0, 3).map(n => (
            <NewsCard key={n.title} date={n.date} category={n.category} title={n.title} onClick={() => go('news')}/>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-orb orb-a"/><div className="cta-orb orb-b"/>
        <div className="cta-content">
          <span className="eyebrow light"><span className="eyebrow-line"/>SHAXSIY KABINET VA REYTING</span>
          <h2>{t.join}</h2>
          <p>{t.joinSub}</p>
          <button className="btn-light" onClick={() => go('profile')}>{t.create}<ArrowRight size={17}/></button>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, number, title, text, onClick, color }) {
  return (
    <button className="feature-card" onClick={onClick}>
      <div className="feature-top">
        <span className={'feature-icon ' + color}><Icon size={23}/></span>
        <span className="feature-number">{number}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="feature-link">Batafsil <ArrowRight size={15}/></span>
    </button>
  );
}

function ResourceCard({ item, index, saved, toggleSaved }) {
  return (
    <article className="resource-card">
      <div className={'resource-cover cover-' + (index % 3)}>
        <div className="cover-brand">RUSUSTOZ<span>.UZ</span></div>
        <div className="cover-art">
          {index % 3 === 0 ? <BookOpen size={52}/> : index % 3 === 1 ? <Target size={52}/> : <Globe2 size={52}/>}
        </div>
        <span className="cover-type">{item.format} · {item.type}</span>
      </div>
      <div className="resource-body">
        <div className="resource-meta">
          <span>{item.category}</span><span>·</span><span>{item.pages} bet</span><span>·</span><span>{item.downloads} yuklab olish</span>
        </div>
        <h3>{item.title}</h3>
        <div className="resource-bottom">
          <span className="resource-tag">{item.tag}</span>
          <button className={saved ? 'save-btn saved' : 'save-btn'} onClick={() => toggleSaved(item.title)} title="Saqlash">
            <Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/>
          </button>
        </div>
      </div>
    </article>
  );
}

function NewsCard({ date, category, title, onClick }) {
  return (
    <button className="news-card" onClick={onClick}>
      <div className="news-card-top"><span>{category}</span><small>{date}</small></div>
      <h3>{title}</h3>
      <span className="news-read">Batafsil <ArrowRight size={15}/></span>
    </button>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <div className="page-intro">
      <div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}

function TestsPage({ lang, openTest }) {
  return (
    <div className="inner-page">
      <PageIntro
        eyebrow="A. ATTESTATSIYA VA TEST MARKAZI"
        title="Bilimingizni sinang."
        text="14 ta fan yo‘nalishi bo‘yicha 20, 30, 50 va 100 savollik vaqtli sinovlar, javoblar tahlili hamda xatolar ustida ishlash tizimi."
      />
      <div className="test-highlight">
        <div>
          <span className="pill-label"><Sparkles size={13}/> ATTESTATSIYA SIMULYATORI</span>
          <h2>Pedagogika, Mahorat va Rus tili</h2>
          <p>Darajangizni tanlang: boshlang‘ich (20), o‘rta (30), murakkab (50) yoki to‘liq attestatsiya imtihoni (100 savol).</p>
          <div className="test-details">
            <span><FileText size={15}/> 20 / 30 / 50 / 100 savol</span>
            <span><Clock3 size={15}/> Vaqt chegaralangan</span>
            <span><Target size={15}/> Xatolar ustida ishlash</span>
          </div>
          <button className="btn-primary" onClick={() => openTest('all')}>
            Sinovni boshlash <ArrowRight size={16}/>
          </button>
        </div>
        <div className="test-highlight-art">
          <div className="circle-score">100<span>savolgacha</span></div>
          <Target size={86}/>
        </div>
      </div>

      <div className="section-heading compact">
        <div className="eyebrow"><span className="eyebrow-line"/>BARCHA 14 TA FAN</div>
        <h2>Yo‘nalishni tanlang</h2>
        <p>Har bir fan bo‘yicha mavzuli testlar va attestatsiya sinovlari.</p>
      </div>
      <div className="subject-grid">
        {SUBJECTS.map(s => (
          <button className="subject-card" key={s.id} onClick={() => openTest(s.id)}>
            <span className={'subject-icon ' + s.color}><s.icon size={22}/></span>
            <span className="subject-info">
              <b>{lang === 'ru' ? s.nameRu : s.name}</b>
              <small>{s.count} ta test va savol</small>
            </span>
            <ChevronRight size={18}/>
          </button>
        ))}
      </div>

      <div className="notice">
        <ShieldCheck size={19}/>
        <p>Muhim: attestatsiyaga tayyorgarlik testlari rasmiy imtihon savollaridan alohida namunaviy mashqlar sifatida taqdim etiladi.</p>
      </div>
    </div>
  );
}

function LibraryPage({ search, setSearch, filteredResources, saved, toggleSaved, notify }) {
  const [format, setFormat] = useState('Barchasi');
  const shown = filteredResources.filter(r => format === 'Barchasi' || r.format === format);

  return (
    <div className="inner-page">
      <PageIntro
        eyebrow="E. ELEKTRON KUTUBXONA"
        title="Bilimlar kutubxonasi."
        text="PDF kitoblar, Word formatidagi dars ishlanmalari, PowerPoint taqdimotlar, metodik qo‘llanmalar va normativ-huquqiy hujjatlar."
      />
      <div className="library-toolbar">
        <div className="search-field">
          <Search size={18}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Material nomi, format yoki fan bo‘yicha izlash..."/>
        </div>
        <div className="setup-chips">
          {['Barchasi', 'PDF', 'Word', 'PPTX'].map(f => (
            <button key={f} className={format === f ? 'setup-chip active' : 'setup-chip'} onClick={() => setFormat(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="resource-grid library-results">
        {shown.map((r, i) => (
          <ResourceCard key={r.id} item={r} index={i} saved={saved.includes(r.title)} toggleSaved={toggleSaved}/>
        ))}
      </div>

      <div className="notice">
        <BookOpen size={19}/>
        <p>
          Materiallarni saqlash tugmasi orqali shaxsiy kabinetingizga qo‘shishingiz mumkin. To‘liq fayllarni yuklab olish server ulangandan so‘ng faollashadi.
        </p>
      </div>
    </div>
  );
}

function VideosPage({ notify }) {
  return (
    <div className="inner-page">
      <PageIntro
        eyebrow="F. VIDEODARSLAR VA SEMINARLAR"
        title="Ustozlardan o‘rganing."
        text="Tajribali o‘qituvchilarning ochiq darslari, attestatsiya bo‘yicha tushuntirishlar, pedagogik mahorat va jonli vebinar yozuvlari."
      />
      <div className="video-list">
        {VIDEOS.map((v, i) => (
          <button
            className="video-row"
            key={v.id}
            onClick={() => notify(`«${v.title}» video pleyeri tez orada ulanadi.`)}
          >
            <div className={'video-thumb thumb-' + (i % 3)}><PlayCircle size={35}/></div>
            <div className="video-row-info">
              <span>0{i + 1} · {v.category} · {v.duration}</span>
              <b>{v.title}</b>
              <small>{v.speaker} · {v.views} ko‘rish</small>
            </div>
            <ArrowRight size={19}/>
          </button>
        ))}
      </div>
    </div>
  );
}

function CategoryPage({ detail, subjectId, openTest }) {
  return (
    <div className="inner-page">
      <PageIntro eyebrow={detail.eyebrow} title={detail.title + '.'} text={detail.desc}/>
      <div className="category-panel">
        <div className="category-panel-icon"><GraduationCap size={34}/></div>
        <div>
          <h2>O‘rganish va amaliy sinov</h2>
          <p>Mavzular bo‘yicha nazariy materiallar, metodik qo‘llanmalar va bilimingizni tekshirish uchun testlar.</p>
          <button className="btn-primary" onClick={() => openTest(subjectId)}>
            {detail.title} testini boshlash <ArrowRight size={16}/>
          </button>
        </div>
      </div>

      <div className="section-heading compact">
        <div className="eyebrow"><span className="eyebrow-line"/>O‘QUV DASTURI</div>
        <h2>Asosiy bo‘lim va mavzular</h2>
      </div>
      <div className="topic-list">
        {detail.topics.map((x, i) => (
          <div className="topic-row" key={x}>
            <span>0{i + 1}</span>
            <b>{x}</b>
            <span className="topic-status">Test va materiallar mavjud</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CommunityPage({ notify }) {
  return (
    <div className="inner-page">
      <PageIntro
        eyebrow="G. PEDAGOGLAR HAMJAMIYATI"
        title="Metodik birlashmalar va Savol-javob."
        text="Sayt faqat test ishlash joyi emas — bu tuman, shahar va respublika o‘qituvchilari o‘rtasida tajriba almashish maydoni."
      />

      <div className="section-heading compact">
        <div className="eyebrow"><span className="eyebrow-line"/>METODIK BIRLASHMALAR</div>
        <h2>Fanlar bo‘yicha guruhlar</h2>
      </div>
      <div className="subject-grid" style={{ marginBottom: 45 }}>
        {COMMUNITY_GROUPS.map(g => (
          <button className="subject-card" key={g.name} onClick={() => notify(`«${g.name}» guruhiga qo‘shilish backend bilan faollashadi.`)}>
            <span className="subject-icon blue"><Users size={21}/></span>
            <span className="subject-info">
              <b>{g.name}</b>
              <small>{g.members} · {g.active}</small>
            </span>
            <ChevronRight size={18}/>
          </button>
        ))}
      </div>

      <div className="section-heading compact">
        <div className="eyebrow"><span className="eyebrow-line"/>SAVOL-JAVOB</div>
        <h2>Mutaxassislar javoblari</h2>
      </div>
      <div className="qa-list">
        {QA_ITEMS.map(item => (
          <div className="qa-card" key={item.q}>
            <div className="qa-q">
              <b>{item.q}</b>
              <small>{item.author} · {item.role}</small>
            </div>
            <div className="qa-a">
              <p>{item.answer}</p>
              <span>Javob berdi: {item.expert}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsPage() {
  return (
    <div className="inner-page">
      <PageIntro
        eyebrow="AXBOROT MAYDONI"
        title="Yangiliklar, buyruqlar va qarorlar."
        text="RUSUSTOZ.UZ platformasi yangilanishlari, tanlovlar va ta’lim sohasidagi muhim me’yoriy xabarlar."
      />
      <div className="news-grid news-page-grid">
        {NEWS_ITEMS.map(n => (
          <div className="news-card" key={n.title}>
            <div className="news-card-top"><span>{n.category}</span><small>{n.date}</small></div>
            <h3>{n.title}</h3>
            <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.65, margin: 0 }}>{n.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoginModal({ close, onDemo }) {
  const [mode, setMode] = useState('login');
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="login-modal">
        <button className="modal-close icon-btn" onClick={close} aria-label="Yopish"><X size={18}/></button>
        <div className="login-logo"><span className="brand-mark"><GraduationCap size={24}/></span></div>
        <div className="eyebrow centered"><span className="eyebrow-line"/>RUSUSTOZ.UZ</div>
        <h2>{mode === 'login' ? 'Platformaga kirish' : 'Ro‘yxatdan o‘tish'}</h2>
        <p>Telefon raqam yoki elektron pochta orqali shaxsiy kabinetingizga kiring.</p>

        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Kirish</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Ro‘yxatdan o‘tish</button>
        </div>

        {mode === 'register' && (
          <>
            <label>F.I.Sh. va ta’lim muassasasi</label>
            <input className="form-input" placeholder="Masalan: Karimova Dilnoza, Sarhon tumani 14-maktab"/>
          </>
        )}
        <label>Telefon raqam yoki email</label>
        <input className="form-input" placeholder="+998 90 123 45 67 yoki email"/>
        <label>Parol</label>
        <input className="form-input" type="password" placeholder="Parolingiz"/>

        <button className="btn-primary full-btn" onClick={onDemo}>
          {mode === 'login' ? 'Shaxsiy kabinetni ochish' : 'Demo ro‘yxatdan o‘tish'} <ArrowRight size={16}/>
        </button>
        <small className="login-note">
          Demo rejim: tugma namunaviy o‘qituvchi kabinetini ochadi. Haqiqiy SMS/Email tasdiqlash backend bilan ulanadi.
        </small>
      </div>
    </div>
  );
}

export default App;
