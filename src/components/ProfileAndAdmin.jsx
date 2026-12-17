import React from 'react';
import {
  ArrowRight, Award, Bell, BookMarked, BookOpen, CalendarDays,
  ChartNoAxesCombined, ChevronRight, FileText, Settings, ShieldCheck,
  Target, Trophy, Users
} from 'lucide-react';
import { COMPETITIONS, TEACHER_RATINGS, USER_ROLES } from '../data/platformData';

export function ProfilePage({ tab, setTab, saved, testHistory, go, notify }) {
  const tabs = [
    ['overview', 'Umumiy ko‘rinish'],
    ['results', 'Test natijalarim'],
    ['saved', 'Saqlangan materiallar'],
    ['certificates', 'Sertifikatlarim'],
    ['plan', 'O‘quv rejam'],
    ['admin', 'Boshqaruv va rollar'],
    ['settings', 'Sozlamalar'],
  ];

  const totalTests = 24 + testHistory.length;
  const avgScore = testHistory.length
    ? Math.round(testHistory.reduce((s, x) => s + x.percent, 0) / testHistory.length)
    : 85;

  return (
    <div className="inner-page">
      <div className="page-intro">
        <div className="eyebrow"><span className="eyebrow-line"/>SHAXSIY KABINET</div>
        <h1>Xush kelibsiz, ustoz!</h1>
        <p>Shaxsiy rivojlanishingiz, attestatsiya natijalaringiz, sertifikatlar va o‘quv rejangizni bir joyda kuzating.</p>
      </div>

      <div className="profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-person">
            <div className="profile-avatar">DK</div>
            <b>Dilnoza Karimova</b>
            <small>Sarhon tumani · 14-maktab · Rus tili</small>
            <small>Oliy toifali pedagog (Namuna)</small>
            <span className="profile-status"><span/> Faol</span>
          </div>
          {tabs.map(([id, label]) => (
            <button
              key={id}
              className={tab === id ? 'profile-tab active' : 'profile-tab'}
              onClick={() => setTab(id)}
            >
              {label}
              <ChevronRight size={16}/>
            </button>
          ))}
        </aside>

        <div className="profile-main">
          {tab === 'overview' && (
            <>
              <div className="profile-welcome">
                <div>
                  <span>SHAXSIY KO‘RSATKICHLAR</span>
                  <h2>Rivojlanish sari!</h2>
                  <p>Ko‘rsatkichlar namunaviy profil va siz ishlagan testlar asosida yangilanadi.</p>
                </div>
                <Award size={40}/>
              </div>
              <div className="stat-grid">
                <StatCard value={`${avgScore}%`} label="Test natijasi" icon={Target}/>
                <StatCard value={String(totalTests)} label="Ishlangan testlar" icon={FileText}/>
                <StatCard value="12" label="O‘rganilgan mavzular" icon={BookOpen}/>
                <StatCard value="3" label="Platforma sertifikatlari" icon={Award}/>
              </div>
              <div className="profile-progress">
                <div className="progress-heading">
                  <b>Haftalik o‘quv maqsadi</b>
                  <span>4 / 5 soat</span>
                </div>
                <div className="progress-track"><span style={{ width: '80%' }}/></div>
                <small>Yana 1 soat o‘qib, haftalik maqsadingizga erishing.</small>
              </div>
            </>
          )}

          {tab === 'results' && (
            <div className="saved-list">
              <h2>Test natijalarim</h2>
              {testHistory.length ? (
                <div className="history-list">
                  {testHistory.map(item => (
                    <div className="history-row" key={item.id}>
                      <div>
                        <b>{item.subject}</b>
                        <small>{item.mode} · {item.date}</small>
                      </div>
                      <span className="history-score">{item.score}/{item.total} ({item.percent}%)</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <ChartNoAxesCombined size={36}/>
                  <h3>Hali yangi sinov ishlanmagan</h3>
                  <p>Test markazidan sinov topshiring — natijalar bu yerda avtomatik saqlanadi.</p>
                  <button className="btn-primary" onClick={() => go('tests')}>
                    Test ishlash <ArrowRight size={16}/>
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === 'saved' && (
            <div className="saved-list">
              <h2>Saqlangan materiallar</h2>
              {saved.length ? (
                saved.map(x => (
                  <div className="saved-item" key={x}><BookMarked size={18}/>{x}</div>
                ))
              ) : (
                <p>Hozircha saqlangan materiallar yo‘q. Elektron kutubxonadan kerakli materiallarni saqlashingiz mumkin.</p>
              )}
              <button className="btn-secondary" style={{ marginTop: 14 }} onClick={() => go('library')}>
                Kutubxonaga o‘tish
              </button>
            </div>
          )}

          {tab === 'certificates' && (
            <div className="saved-list">
              <h2>Elektron sertifikatlarim</h2>
              <div className="cert-grid">
                {[
                  ['Pedagogik mahorat — O‘rta bosqich', 'RU-2026-0412', '10 Dekabr, 2026'],
                  ['Rus tili metodikasi intensiv kursi', 'RU-2026-0388', '02 Dekabr, 2026'],
                  ['Eng faol pedagog — Sarhon tumani', 'RU-2026-0291', '24 Noyabr, 2026'],
                ].map(([name, code, date]) => (
                  <div className="cert-card" key={code}>
                    <Award size={24}/>
                    <div>
                      <b>{name}</b>
                      <small>ID: {code} · {date}</small>
                    </div>
                    <button className="btn-secondary" onClick={() => notify(`Sertifikat ${code} tekshirildi.`)}>
                      Tekshirish
                    </button>
                  </div>
                ))}
              </div>
              <div className="notice">
                <ShieldCheck size={18}/>
                <p>Platforma sertifikatlari rasmiy malaka toifasi yoki davlat tomonidan beriladigan malaka oshirish hujjati o‘rnini bosmaydi.</p>
              </div>
            </div>
          )}

          {tab === 'plan' && (
            <div className="saved-list">
              <h2>O‘quv rejam</h2>
              <div className="topic-list">
                {[
                  ['Dushanba', 'Pedagogika va psixologiya: 30 ta test', 'Bajarildi'],
                  ['Chorshanba', 'Rus tili grammatikasi: Morfologiya', 'Jarayonda'],
                  ['Juma', 'Pedagogik mahorat: Formativ baholash', 'Rejalashtirilgan'],
                  ['Shanba', '100 savollik attestatsiya sinovi', 'Rejalashtirilgan'],
                ].map(([day, task, st]) => (
                  <div className="topic-row" key={day}>
                    <span>{day}</span>
                    <b>{task}</b>
                    <span className="topic-status">{st}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'admin' && (
            <div className="saved-list">
              <h2>Platforma boshqaruv tizimi va rollar</h2>
              <p>RUSUSTOZ.UZ 5 ta foydalanuvchi darajasi asosida boshqariladi. Har bir fan uchun alohida moderator savollar sifatini tekshiradi.</p>
              <div className="roles-list">
                {USER_ROLES.map(r => (
                  <div className="role-row" key={r.role}>
                    <div>
                      <b>{r.role}</b>
                      <small>{r.desc}</small>
                    </div>
                    <span className="resource-tag">{r.scope}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="empty-state">
              <Settings size={36}/>
              <h3>Kabinet sozlamalari</h3>
              <p>Profil ma’lumotlari, telefon/email tasdiqlash va bildirishnomalar backend ulangandan so‘ng faollashadi.</p>
            </div>
          )}
        </div>
      </div>

      <div className="demo-disclaimer">
        <ShieldCheck size={17}/>
        Shaxsiy kabinet hozircha namoyish rejimida. Haqiqiy hisoblar va markazlashgan statistika uchun backend talab etiladi.
      </div>
    </div>
  );
}

function StatCard({ value, label, icon: Icon }) {
  return (
    <div className="stat-card">
      <span><Icon size={19}/></span>
      <b>{value}</b>
      <small>{label}</small>
    </div>
  );
}

export function RatingsPage({ notify }) {
  return (
    <div className="inner-page">
      <div className="page-intro">
        <div className="eyebrow"><span className="eyebrow-line"/>REYTING VA TANLOVLAR</div>
        <h1>O‘qituvchilar reytingi va olimpiadalar.</h1>
        <p>Oylik faollik reytingi, test natijalari, metodik ishlanmalar tanlovlari va elektron sertifikatlar.</p>
      </div>

      <div className="rating-table-card">
        <div className="editor-header">
          <b>Oylik faollik reytingi (TOP-5 pedagoglar)</b>
          <span>Sarhon tumani va respublika kesimida</span>
        </div>
        <div className="rating-list">
          {TEACHER_RATINGS.map(item => (
            <div className="rating-row" key={item.rank}>
              <span className={item.rank <= 3 ? 'rank-badge top' : 'rank-badge'}>0{item.rank}</span>
              <div className="rating-person">
                <b>{item.name}</b>
                <small>{item.region} · {item.subject}</small>
              </div>
              <span className="resource-tag">{item.badge}</span>
              <div className="rating-score">
                <b>{item.score}%</b>
                <small>{item.tests} ta test</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-heading compact" style={{ marginTop: 50 }}>
        <div className="eyebrow"><span className="eyebrow-line"/>TANLOVLAR VA OLIMPIADALAR</div>
        <h2>Faol bilim bellashuvlari</h2>
      </div>
      <div className="news-grid">
        {COMPETITIONS.map(c => (
          <div className="news-card" key={c.title}>
            <div className="news-card-top">
              <span>{c.status}</span>
              <small>Muddat: {c.deadline}</small>
            </div>
            <h3>{c.title}</h3>
            <small style={{ color: 'var(--muted)', marginBottom: 14 }}>Mukofot: {c.prize}</small>
            <button className="news-read" style={{ border: 0, background: 'none', padding: 0 }} onClick={() => notify('Tanlovga arizalar ro‘yxatdan o‘tgan kabinet orqali qabul qilinadi.')}>
              Ishtirok etish <ArrowRight size={15}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
