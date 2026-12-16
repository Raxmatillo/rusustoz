import {useEffect,useState} from 'react';
import bank from './questions.js';
const T={
uz:{h:'Rus tilini o‘rganing, attestatsiyaga tayyor boring',p:'20 savol, 40 daqiqa. Oxirida har bir javob izohi bilan ko‘rsatiladi.',start:'Testni boshlash',resume:'Testni davom ettirish',demo:'Namunaviy savollar, rasmiy imtihon emas.',q:'Savol',prev:'Ortga',next:'Keyingisi',finish:'Yakunlash',sure:'Yakunlansinmi? Javobsiz savollar:',yes:'Ha, yakunlash',no:'Davom etish',res:'Natijangiz',again:'Qayta ishlash',home:'Bosh sahifa',late:'Vaqt tugadi.',right:'To‘g‘ri javob',night:'Tungi rejim'},
ru:{h:'Изучайте русский и идите на аттестацию уверенно',p:'20 вопросов, 40 минут. В конце — разбор каждого ответа.',start:'Начать тест',resume:'Продолжить тест',demo:'Пробные вопросы, не официальный экзамен.',q:'Вопрос',prev:'Назад',next:'Дальше',finish:'Завершить',sure:'Завершить тест? Без ответа:',yes:'Да, завершить',no:'Продолжить',res:'Ваш результат',again:'Пройти снова',home:'На главную',late:'Время вышло.',right:'Правильный ответ',night:'Ночной режим'}};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

export default function App(){
 const [lang,setLang]=useState(()=>load('ru-lang','uz'));
 const [dark,setDark]=useState(()=>load('ru-dark',matchMedia('(prefers-color-scheme: dark)').matches));
 const [exam,setExam]=useState(()=>load('ru-exam2',null));
 const [page,setPage]=useState('home');
 const [i,setI]=useState(0),[ask,setAsk]=useState(false),[now,setNow]=useState(Date.now());
 const t=T[lang];
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';save('ru-dark',dark)},[dark]);
 useEffect(()=>{document.documentElement.lang=lang;save('ru-lang',lang)},[lang]);
 useEffect(()=>save('ru-exam2',exam),[exam]);
 useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(id)},[]);
 const left=exam?Math.max(0,Math.ceil((exam.end-now)/1000)):0;
 const running=exam&&!exam.done&&left>0;
 useEffect(()=>{if(page==='exam'&&exam&&!exam.done&&left===0){setExam({...exam,done:true,late:true});setAsk(false);setPage('result')}},[left,page]);
 const start=()=>{setExam({end:Date.now()+2400e3,ans:{},opts:bank.map(q=>mix(q.slice(1,5))),done:false});setNow(Date.now());setI(0);setPage('exam')};
 const count=exam?Object.keys(exam.ans).length:0;
 const score=exam?bank.filter((q,n)=>exam.ans[n]===q[1]).length:0;
 return <>
 <header>
  <button className="brand" onClick={()=>setPage('home')}><i>Я</i>RusUstoz</button>
  <div><button className="chip" onClick={()=>setLang(lang==='uz'?'ru':'uz')}>{lang==='uz'?'Русский':'O‘zbekcha'}</button>
  <button className="chip" aria-label={t.night} aria-pressed={dark} onClick={()=>setDark(!dark)}>{dark?'☀️':'🌙'}</button></div>
 </header>
 <main>
 {page==='home'&&<section className="hero">
  <div><h1>{t.h}</h1><p>{t.p}</p>
   <button className="main" onClick={running?()=>setPage('exam'):start}>{running?t.resume:t.start}</button>
   <small>{t.demo}</small></div>
  <div className="tiles" aria-hidden="true">{['А','Б','В','Ё','Ж','Я'].map(x=><b key={x}>{x}</b>)}</div>
 </section>}
 {page==='exam'&&exam&&<section className="exam">
  <div className="card">
   <div className="top"><span>{t.q} {i+1} / {bank.length}</span><strong className={left<300?'hot':''}>{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</strong></div>
   <progress max={bank.length} value={count}/>
   <h2 lang="ru">{bank[i][0]}</h2>
   {exam.opts[i].map((o,n)=><button lang="ru" key={o} className="opt" aria-pressed={exam.ans[i]===o} onClick={()=>setExam({...exam,ans:{...exam.ans,[i]:o}})}><i>{'ABCD'[n]}</i>{o}</button>)}
   <div className="row"><button className="chip" disabled={!i} onClick={()=>setI(i-1)}>{t.prev}</button>
   {i<bank.length-1?<button className="main" onClick={()=>setI(i+1)}>{t.next}</button>:<button className="main" onClick={()=>setAsk(true)}>{t.finish}</button>}</div>
  </div>
  <aside className="card">
   <div className="grid">{bank.map((_,n)=><button key={n} className={(exam.ans[n]?'ok ':'')+(n===i?'cur':'')} onClick={()=>setI(n)}>{n+1}</button>)}</div>
   {ask?<><p>{t.sure} {bank.length-count}</p><div className="row"><button className="chip" onClick={()=>setAsk(false)}>{t.no}</button><button className="main" onClick={()=>{setExam({...exam,done:true});setAsk(false);setPage('result')}}>{t.yes}</button></div></>
   :<button className="chip" onClick={()=>setAsk(true)}>{t.finish}</button>}
  </aside>
 </section>}
 {page==='result'&&exam&&<section className="result">
  <div className="score"><span>{t.res}</span><h1>{score} / {bank.length}</h1><span>{score*5}%</span>{exam.late&&<p>{t.late}</p>}</div>
  {bank.map((q,n)=><article key={n} className={'card '+(exam.ans[n]===q[1]?'good':'bad')}>
   <h3>{exam.ans[n]===q[1]?'✓':'✗'} {n+1}. {q[0]}</h3><p>{t.right}: <b>{q[1]}</b></p><p>{q[5]}</p></article>)}
  <div className="row"><button className="chip" onClick={()=>setPage('home')}>{t.home}</button><button className="main" onClick={start}>{t.again}</button></div>
 </section>}
 </main></>;
}
