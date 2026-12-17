import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle, ArrowRight, Check, ChevronLeft, ChevronRight,
  Clock3, RotateCcw, Target, Trophy, X
} from 'lucide-react';
import { QUESTION_BANK, SUBJECTS, TEST_MODES } from '../data/platformData';

export default function TestModal({ initialSubject = 'all', onSaveResult, previousResults = [], close }) {
  const [stage, setStage] = useState('setup'); // setup | active | result
  const [subject, setSubject] = useState(initialSubject);
  const [modeId, setModeId] = useState('quick');
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(300);

  const selectedMode = useMemo(() => TEST_MODES.find(m => m.id === modeId) || TEST_MODES[0], [modeId]);

  const availableQuestions = useMemo(() => {
    const pool = subject === 'all'
      ? QUESTION_BANK
      : QUESTION_BANK.filter(q => q.subject === subject);
    return pool.length ? pool : QUESTION_BANK;
  }, [subject]);

  useEffect(() => {
    if (stage !== 'active') return;
    if (secondsLeft <= 0) {
      finishTest();
      return;
    }
    const timer = setInterval(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [stage, secondsLeft]);

  const startTest = (customList = null) => {
    const list = customList || Array.from(
      { length: selectedMode.count },
      (_, idx) => ({
        ...availableQuestions[idx % availableQuestions.length],
        uid: idx + 1,
      })
    );
    setActiveQuestions(list);
    setQuestionIdx(0);
    setAnswers({});
    setSecondsLeft(selectedMode.minutes * 60);
    setStage('active');
  };

  const finishTest = () => {
    setStage('result');
    const score = activeQuestions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
    const pct = activeQuestions.length ? Math.round((score / activeQuestions.length) * 100) : 0;
    const subjObj = SUBJECTS.find(s => s.id === subject);
    onSaveResult?.({
      id: Date.now(),
      subject: subjObj ? subjObj.name : 'Umumiy attestatsiya',
      mode: selectedMode.level,
      score,
      total: activeQuestions.length,
      percent: pct,
      date: new Date().toLocaleDateString('uz-UZ'),
    });
  };

  const currentQ = activeQuestions[questionIdx];
  const score = activeQuestions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  const percent = activeQuestions.length ? Math.round((score / activeQuestions.length) * 100) : 0;

  const wrongQuestions = activeQuestions.filter((q, i) => answers[i] !== q.correct);

  const topicStats = useMemo(() => {
    const map = {};
    activeQuestions.forEach((q, i) => {
      if (!map[q.topic]) map[q.topic] = { total: 0, ok: 0 };
      map[q.topic].total += 1;
      if (answers[i] === q.correct) map[q.topic].ok += 1;
    });
    return Object.entries(map);
  }, [activeQuestions, answers]);

  const prevBest = previousResults.length
    ? Math.max(...previousResults.map(r => r.percent))
    : null;

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div
      className={stage === 'active' ? 'modal-backdrop fullscreen-backdrop' : 'modal-backdrop'}
      onMouseDown={e => { if (stage !== 'active' && e.target === e.currentTarget) close(); }}
    >
      <div className={stage === 'active' ? 'test-modal test-modal-fullscreen' : 'test-modal'}>
        <div className="modal-head">
          <div>
            <span className="eyebrow"><span className="eyebrow-line"/>ATTESTATSIYA VA TEST MARKAZI</span>
            <h2>
              {stage === 'setup' && 'Sinov parametrlarini tanlang'}
              {stage === 'active' && (SUBJECTS.find(s => s.id === subject)?.name || 'Umumiy attestatsiya sinovi')}
              {stage === 'result' && 'Test natijalari tahlili'}
            </h2>
          </div>
          <div className="modal-head-right">
            {stage === 'active' && (
              <span className={secondsLeft <= 60 ? 'timer-badge urgent' : 'timer-badge'}>
                <Clock3 size={17}/> Qolgan vaqt: {formatTime(secondsLeft)}
              </span>
            )}
            <button className="icon-btn" onClick={close} aria-label="Yopish"><X size={18}/></button>
          </div>
        </div>

        {stage === 'setup' && (
          <div className="test-setup">
            <div className="setup-group">
              <label>Fan yo‘nalishi</label>
              <div className="setup-chips">
                {[
                  ['all', 'Barcha fanlar (Aralash)'],
                  ['pedagogy', 'Pedagogika va psixologiya'],
                  ['mastery', 'Pedagogik mahorat'],
                  ['russian', 'Rus tili'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    className={subject === id ? 'setup-chip active' : 'setup-chip'}
                    onClick={() => setSubject(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="setup-group">
              <label>Sinov darajasi va savollar soni</label>
              <div className="mode-grid">
                {TEST_MODES.map(m => (
                  <button
                    key={m.id}
                    className={modeId === m.id ? 'mode-card active' : 'mode-card'}
                    onClick={() => setModeId(m.id)}
                  >
                    <div className="mode-card-top">
                      <b>{m.count} ta test</b>
                      <span><Clock3 size={13}/> {m.minutes} daq</span>
                    </div>
                    <small>{m.level}</small>
                    <span className="mode-desc">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="notice compact-notice">
              <AlertCircle size={17}/>
              <p>
                Demo bazada hozircha {availableQuestions.length} ta namunaviy savol mavjud. Haqiqiy rejimda tanlangan darajaga mos to‘liq {selectedMode.count} ta savol taqdim etiladi.
              </p>
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={close}>Bekor qilish</button>
              <button className="btn-primary" onClick={() => startTest()}>
                Sinovni boshlash <ArrowRight size={16}/>
              </button>
            </div>
          </div>
        )}

        {stage === 'active' && currentQ && (
          <div className="exam-layout">
            <div className="exam-main">
              <div className="test-progress-label">
                <span>Savol {questionIdx + 1} / {activeQuestions.length} · <b>{currentQ.topic}</b></span>
                <span>Belgilandi: <b>{Object.keys(answers).length}</b> / {activeQuestions.length}</span>
              </div>
              <div className="progress-track">
                <span style={{ width: `${(Object.keys(answers).length / activeQuestions.length) * 100}%` }}/>
              </div>

              <div className="question-area">
                <h3>{questionIdx + 1}. {currentQ.q}</h3>
                <div className="answer-list">
                  {currentQ.a.map((opt, i) => (
                    <button
                      key={opt}
                      className={answers[questionIdx] === i ? 'answer-option selected' : 'answer-option'}
                      onClick={() => setAnswers({ ...answers, [questionIdx]: i })}
                    >
                      <span className="answer-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                      {answers[questionIdx] === i && <Check size={18}/>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn-secondary"
                  disabled={questionIdx === 0}
                  onClick={() => setQuestionIdx(questionIdx - 1)}
                >
                  <ChevronLeft size={17}/> Oldingi
                </button>
                <div className="footer-btn-group">
                  {questionIdx < activeQuestions.length - 1 && (
                    <button
                      className="btn-secondary"
                      onClick={() => setQuestionIdx(questionIdx + 1)}
                    >
                      Keyingi <ChevronRight size={17}/>
                    </button>
                  )}
                  <button
                    className="btn-primary"
                    disabled={Object.keys(answers).length === 0}
                    onClick={finishTest}
                  >
                    Yakunlash ({Object.keys(answers).length}/{activeQuestions.length}) <Check size={17}/>
                  </button>
                </div>
              </div>
            </div>

            <aside className="exam-sidebar" aria-label="Savollar xaritasi">
              <div className="exam-sidebar-head">
                <b>Savollar xaritasi</b>
                <span>{Object.keys(answers).length} / {activeQuestions.length}</span>
              </div>
              <div className="exam-legend">
                <span><i className="legend-dot answered"/> Belgilangan</span>
                <span><i className="legend-dot current"/> Joriy</span>
                <span><i className="legend-dot"/> Belgilanmagan</span>
              </div>
              <div className="question-grid-nav">
                {activeQuestions.map((item, idx) => {
                  const isAnswered = answers[idx] !== undefined;
                  const isCurrent = idx === questionIdx;
                  const cls = [
                    'q-box',
                    isAnswered ? 'answered' : '',
                    isCurrent ? 'current' : '',
                  ].filter(Boolean).join(' ');
                  return (
                    <button
                      key={item.uid || item.id || idx}
                      type="button"
                      className={cls}
                      onClick={() => setQuestionIdx(idx)}
                      title={`${idx + 1}-savol`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {stage === 'result' && (
          <div className="test-result">
            <div className="result-medal"><Trophy size={36}/></div>
            <span className="eyebrow centered"><span className="eyebrow-line"/>SINOV YAKUNLANDI</span>
            <h2>{score} / {activeQuestions.length}</h2>
            <p>
              Natija: <b>{percent}%</b> · To‘g‘ri: <b>{score}</b> · Xato: <b>{wrongQuestions.length}</b>
              {prevBest !== null && ` · Oldingi eng yaxshi natija: ${prevBest}%`}
            </p>

            <div className="topic-breakdown">
              <h4>Mavzular bo‘yicha tahlil</h4>
              <div className="topic-breakdown-list">
                {topicStats.map(([topic, stat]) => {
                  const tp = Math.round((stat.ok / stat.total) * 100);
                  return (
                    <div key={topic} className="topic-stat-row">
                      <span>{topic}</span>
                      <div className="topic-stat-bar"><i style={{ width: `${tp}%` }}/></div>
                      <b>{stat.ok}/{stat.total}</b>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="result-review">
              {activeQuestions.map((x, i) => (
                <div key={x.id || i}>
                  <span className={answers[i] === x.correct ? 'correct-dot' : 'wrong-dot'}>
                    {answers[i] === x.correct ? '✓' : '!'}
                  </span>
                  <div>
                    <b>{`Savol ${i + 1}: ${x.q}`}</b>
                    <small>
                      To‘g‘ri javob: <u>{x.a[x.correct]}</u> — {x.explain}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <div className="footer-btn-group">
                <button className="btn-secondary" onClick={() => setStage('setup')}>
                  <Target size={15}/> Boshqa test
                </button>
                {wrongQuestions.length > 0 && (
                  <button className="btn-secondary" onClick={() => startTest(wrongQuestions)}>
                    <RotateCcw size={15}/> Xatolar ustida ishlash ({wrongQuestions.length})
                  </button>
                )}
              </div>
              <button className="btn-primary" onClick={close}>Yopish <Check size={16}/></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
