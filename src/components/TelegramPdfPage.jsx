import React, { useMemo, useState } from 'react';
import {
  CheckCircle2, FileText, KeyRound, Printer, Send, Shuffle, Sparkles
} from 'lucide-react';
import { TELEGRAM_SAMPLES } from '../data/platformData';

function parseQuizText(raw) {
  const blocks = raw
    .trim()
    .split(/\n\s*\n/)
    .map(b => b.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    const questionLine = lines[0]?.replace(/^\d+[.)]\s*/, '') || `Savol ${idx + 1}`;
    const options = [];
    let correctIndex = null;

    lines.slice(1).forEach((line, optIdx) => {
      const hasCheck = line.includes('✅') || line.endsWith('*');
      const cleaned = line
        .replace(/^[A-Da-dА-Да-д][).]\s*/, '')
        .replace(/✅/g, '')
        .replace(/\*$/, '')
        .trim();
      if (cleaned) {
        if (hasCheck) correctIndex = options.length;
        options.push(cleaned);
      }
    });

    return { id: idx + 1, question: questionLine, options, correctIndex };
  });
}

export default function TelegramPdfPage({ notify }) {
  const [title, setTitle] = useState(TELEGRAM_SAMPLES.russian.title);
  const [subtitle, setSubtitle] = useState(TELEGRAM_SAMPLES.russian.subtitle);
  const [rawText, setRawText] = useState(TELEGRAM_SAMPLES.russian.text);
  const [mode, setMode] = useState('student'); // student | teacher
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const parsedQuestions = useMemo(() => {
    const list = parseQuizText(rawText);
    if (shuffleSeed === 0) return list;
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 3) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [rawText, shuffleSeed]);

  const loadSample = (key) => {
    const sample = TELEGRAM_SAMPLES[key];
    setTitle(sample.title);
    setSubtitle(sample.subtitle);
    setRawText(sample.text);
    setShuffleSeed(0);
    notify(`${sample.label} yuklandi.`);
  };

  const handlePrint = () => {
    window.print();
    notify('PDF chop etish / saqlash oynasi ochildi.');
  };

  return (
    <div className="inner-page">
      <div className="page-intro no-print">
        <div className="eyebrow"><span className="eyebrow-line"/>TELEGRAM TESTLARINI PDFGA AYLANTIRISH</div>
        <h1>Telegram → PDF konverter.</h1>
        <p>
          Telegramdagi Quiz testlarini saytga olib kiring yoki <b>@RusUstozPDFBot</b> orqali yuboring — bir necha soniyada o‘quvchilar va o‘qituvchilar uchun chiroyli, rasmiy PDF hujjat oling.
        </p>
      </div>

      <div className="bot-banner no-print">
        <div className="bot-banner-info">
          <span className="pill-label"><Send size={13}/> @RusUstozPDFBot · TELEGRAM INTEGRATSIYA</span>
          <h2>Telegram Quiz → Tayyor PDF hujjat</h2>
          <p>
            Botga Telegram Quiz testini Forward qiling, matnni nusxalang yoki bir nechta testni birlashtiring. Tizim savollar, variantlar va javoblar kalitini avtomatik ajratadi.
          </p>
          <div className="bot-steps">
            <span>1. Telegram Quiz yuborish</span>
            <span>2. Avtomatik ajratish</span>
            <span>3. O‘quvchi / O‘qituvchi varianti</span>
            <span>4. PDF yuklab olish</span>
          </div>
        </div>
        <div className="bot-banner-actions">
          <button className="btn-light" onClick={() => loadSample('russian')}>
            <Sparkles size={16}/> Rus tili namunasi
          </button>
          <button className="btn-secondary dark-outline" onClick={() => loadSample('pedagogy')}>
            Pedagogika namunasi
          </button>
        </div>
      </div>

      <div className="pdf-workspace">
        <div className="pdf-editor no-print">
          <div className="editor-header">
            <b>Test matni va sozlamalar</b>
            <span>{parsedQuestions.length} ta savol aniqlandi</span>
          </div>

          <div className="editor-row">
            <div>
              <label>Hujjat sarlavhasi</label>
              <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label>Yo‘nalish / izoh</label>
              <input className="form-input" value={subtitle} onChange={e => setSubtitle(e.target.value)} />
            </div>
          </div>

          <label>Telegram Quiz yoki test matnini joylashtiring (to‘g‘ri javob yoniga ✅ qo‘ying)</label>
          <textarea
            className="quiz-textarea"
            rows={12}
            value={rawText}
            onChange={e => setRawText(e.target.value)}
            placeholder="1. Savol matni?&#10;A) Variant 1&#10;B) Variant 2 ✅&#10;C) Variant 3&#10;D) Variant 4"
          />

          <div className="pdf-controls">
            <div className="mode-toggle">
              <button
                className={mode === 'student' ? 'setup-chip active' : 'setup-chip'}
                onClick={() => setMode('student')}
              >
                <FileText size={14}/> O‘quvchilar uchun (javoblarsiz)
              </button>
              <button
                className={mode === 'teacher' ? 'setup-chip active' : 'setup-chip'}
                onClick={() => setMode('teacher')}
              >
                <KeyRound size={14}/> O‘qituvchilar uchun (javoblar kaliti bilan)
              </button>
            </div>

            <div className="pdf-action-btns">
              <button className="btn-secondary" onClick={() => setShuffleSeed(s => s + 1)}>
                <Shuffle size={15}/> Aralashtirish
              </button>
              <button className="btn-primary" onClick={handlePrint}>
                <Printer size={16}/> PDF sifatida saqlash / Chop etish
              </button>
            </div>
          </div>
        </div>

        <div className="pdf-preview-sheet" id="printable-pdf">
          <div className="pdf-sheet-head">
            <span className="pdf-brand">RUSUSTOZ.UZ</span>
            <h3>{title || 'TESTLAR TO‘PLAMI'}</h3>
            <small>{subtitle || 'Attestatsiyaga tayyorgarlik'}</small>
          </div>

          <div className="pdf-questions-list">
            {parsedQuestions.map((item, idx) => (
              <div key={item.id + '-' + idx} className="pdf-question-item">
                <b>{idx + 1}. {item.question}</b>
                <ul>
                  {item.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isCorrect = mode === 'teacher' && item.correctIndex === optIdx;
                    return (
                      <li key={optIdx} className={isCorrect ? 'pdf-opt-correct' : ''}>
                        <span>{letter})</span> {opt}
                        {isCorrect && <CheckCircle2 size={13}/>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {mode === 'teacher' && parsedQuestions.some(q => q.correctIndex !== null) && (
            <div className="pdf-answer-key">
              <b>Javoblar kaliti:</b>
              <div className="key-chips">
                {parsedQuestions.map((q, idx) => (
                  <span key={idx}>
                    {idx + 1}-{q.correctIndex !== null ? String.fromCharCode(65 + q.correctIndex) : '?'}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pdf-sheet-footer">
            <span>rusustoz.uz • Testlar to‘plami</span>
            <span>{mode === 'teacher' ? 'O‘qituvchi varianti' : 'O‘quvchi varianti'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
