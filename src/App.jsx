import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Check, CheckCircle2,
  Clock3, Flag, Heart, Info, Menu, RotateCcw, ShieldCheck, Sparkles,
  Target, X, XCircle,
} from "lucide-react";
import { questions, questionModels, sections } from "./data.js";

const letters = ["A", "B", "C", "D", "E"];
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

function App() {
  const [page, setPage] = useState("home");
  const [selectedSections, setSelectedSections] = useState(sections.map((section) => section.id));
  const [activeQuestions, setActiveQuestions] = useState(questions);
  const [testModel, setTestModel] = useState("random");
  const [activeModel, setActiveModel] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState([]);
  const [remaining, setRemaining] = useState(100 * 60);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [showPalette, setShowPalette] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const sectionCounts = useMemo(
    () => sections.map((section) => ({
      ...section,
      count: questions.filter((question) => question.section === section.id).length,
    })),
    [],
  );
  const selectedCount = questions.filter((question) => selectedSections.includes(question.section)).length;
  const question = activeQuestions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = activeQuestions.length ? Math.round((answeredCount / activeQuestions.length) * 100) : 0;
  const activeSection = question ? sections.find((section) => section.id === question.section) : sections[0];

  useEffect(() => {
    if (page !== "exam") return undefined;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [page]);

  useEffect(() => {
    if (page === "exam" && remaining === 0) setPage("result");
  }, [page, remaining]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (page !== "exam" || event.altKey || event.ctrlKey || event.metaKey) return;
      if (/^[1-5]$/.test(event.key)) chooseAnswer(Number(event.key) - 1);
      if (event.key === "ArrowRight") goTo(current + 1);
      if (event.key === "ArrowLeft") goTo(current - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function toggleSection(id) {
    setSelectedSections((value) => value.includes(id)
      ? value.length === 1 ? value : value.filter((item) => item !== id)
      : [...value, id]);
  }

  function startExam() {
    const availableRandomModels = questionModels
      .map((_, index) => index)
      .filter((index) => activeModel === null || index + 1 !== activeModel);
    const selectedModelIndex = testModel === "random"
      ? availableRandomModels[Math.floor(Math.random() * availableRandomModels.length)]
      : Number(testModel);
    const modelQuestions = questionModels[selectedModelIndex];
    const chosen = modelQuestions.filter((item) => selectedSections.includes(item.section));
    setActiveModel(selectedModelIndex + 1);
    const seconds = sections
      .filter((section) => selectedSections.includes(section.id))
      .reduce((sum, section) => sum + section.minutes, 0) * 60;
    setActiveQuestions(chosen);
    setCurrent(0);
    setAnswers({});
    setMarked([]);
    setRemaining(seconds);
    setPage("exam");
  }

  function chooseAnswer(index) {
    if (!question) return;
    setAnswers((value) => ({ ...value, [question.id]: index }));
  }

  function goTo(index) {
    if (index >= 0 && index < activeQuestions.length) {
      setCurrent(index);
      setShowPalette(false);
    }
  }

  function toggleMark() {
    if (!question) return;
    setMarked((value) => value.includes(question.id)
      ? value.filter((id) => id !== question.id)
      : [...value, question.id]);
  }

  function finishExam() {
    setConfirmFinish(false);
    setPage("result");
  }

  function restart() {
    setPage("home");
    setCurrent(0);
    setAnswers({});
    setMarked([]);
    setRemaining(100 * 60);
  }

  function getQuestionScore(item) {
    const answer = answers[item.id];
    if (answer === undefined) return 0;
    return item.section === "tkp" ? item.scores[answer] : answer === item.correct ? 5 : 0;
  }

  function getSectionResult(sectionId) {
    const section = sections.find((item) => item.id === sectionId);
    const list = activeQuestions.filter((item) => item.section === sectionId);
    const score = list.reduce((sum, item) => sum + getQuestionScore(item), 0);
    const max = list.length * 5;
    const correct = list.filter((item) => item.section !== "tkp" && answers[item.id] === item.correct).length;
    return { ...section, list, score, max, correct };
  }

  if (page === "home") {
    return (
      <main className="home-page">
        <nav className="topbar home-topbar">
          <a className="brand" href="#" onClick={(event) => event.preventDefault()}>
            <span className="brand-mark"><ShieldCheck size={21} strokeWidth={2.2} /></span>
            <span>ruang<span className="brand-accent">SKD</span></span>
          </a>
          <div className="topbar-note"><span className="live-dot" /> Persiapan CPNS jadi lebih terarah</div>
          <button className="icon-button" aria-label="Informasi simulasi" onClick={() => setShowInfo(true)}><Info size={19} /></button>
        </nav>

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="flag-dot" /> SIMULASI CAT SKD CPNS</div>
            <h1>Selangkah lebih dekat<br />dengan <span>impianmu.</span></h1>
            <p className="hero-subtitle">Latihan seperti ujian sesungguhnya. Asah kemampuan, atur strategi, dan hadapi SKD dengan lebih percaya diri.</p>
            <div className="hero-proof">
              <div className="proof-avatars"><span>D</span><span>A</span><span>R</span><span>+</span></div>
              <span>Temani persiapanmu, <strong>mulai dari sini</strong></span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-glow" />
            <div className="art-ring ring-one" /><div className="art-ring ring-two" />
            <div className="art-card"><div className="art-card-top"><span className="mini-logo"><ShieldCheck size={15} /></span><span>LATIHAN HARI INI</span><span className="art-dots">•••</span></div>
              <div className="art-card-title">Progres persiapanmu</div><div className="art-bars"><i /><i /><i /></div>
              <div className="art-card-foot"><span><b>3</b> materi</span><span><b>Semangat!</b> <Heart size={13} fill="currentColor" /></span></div>
            </div>
            <div className="art-sticker"><Sparkles size={16} /><span>Yuk, bisa!</span></div>
            <div className="art-seal"><span>INDONESIA</span><strong>RI</strong><span>MERDEKA</span></div>
            <div className="art-leaf leaf-a" /><div className="art-leaf leaf-b" />
          </div>
        </section>

        <section className="setup-section">
          <div className="setup-heading">
            <div><div className="eyebrow muted-eyebrow">MULAI LATIHAN</div><h2>Atur simulasi kamu</h2></div>
            <span className="free-pill"><Sparkles size={14} /> 100% gratis</span>
          </div>
          <div className="setup-grid">
            <div className="setup-card exam-card">
              <div className="card-heading"><span className="heading-icon red-icon"><Target size={19} /></span><div><h3>Pilih materi latihan</h3><p>Kamu bisa pilih satu atau semua materi</p></div></div>
              <div className="section-options">
                {sectionCounts.map((section) => {
                  const checked = selectedSections.includes(section.id);
                  return <button key={section.id} className={`section-option ${checked ? "selected" : ""}`} onClick={() => toggleSection(section.id)} aria-pressed={checked}>
                    <span className={`section-symbol ${section.id}`}>{section.short}</span>
                    <span className="section-option-text"><strong>{section.name}</strong><small>{section.count} soal <i /> {section.minutes} menit</small></span>
                    <span className={`check-box ${checked ? "checked" : ""}`}>{checked && <Check size={13} />}</span>
                  </button>;
                })}
              </div>
              <div className="model-picker">
                <div className="model-picker-heading">
                  <strong>Paket/model soal</strong>
                  <small>Dipilih untuk tes ini</small>
                </div>
                <div className="model-options">
                  <button className={testModel === "random" ? "selected" : ""} onClick={() => setTestModel("random")} aria-pressed={testModel === "random"}><strong>Acak</strong><small>Model 1–5</small></button>
                  {questionModels.map((_, index) => (
                    <button key={index} className={testModel === String(index) ? "selected" : ""} onClick={() => setTestModel(String(index))} aria-pressed={testModel === String(index)}>
                      <strong>Model {index + 1}</strong><small>Paket {index + 1}</small>
                    </button>
                  ))}
                </div>
              </div>
              <div className="selection-summary"><span><BookOpen size={15} /> <strong>{selectedCount} soal</strong> dipilih</span><span><Clock3 size={15} /> <strong>{sections.filter((section) => selectedSections.includes(section.id)).reduce((sum, section) => sum + section.minutes, 0)} menit</strong></span></div>
              <button className="primary-button start-button" onClick={startExam}><span>Mulai simulasi</span><ArrowRight size={18} /></button>
              <div className="privacy-note"><ShieldCheck size={14} /> Jawabanmu tidak disimpan atau dibagikan</div>
            </div>
            <aside className="setup-aside">
              <div className="info-card">
                <div className="info-card-title"><span className="info-icon"><Award size={18} /></span><div><h3>Format ujian SKD</h3><p>Kenali medan sebelum berjuang</p></div></div>
                <div className="format-list">
                  <div><span className="format-dot twk" /><span>TWK</span><strong>30 soal</strong></div>
                  <div><span className="format-dot tiu" /><span>TIU</span><strong>35 soal</strong></div>
                  <div><span className="format-dot tkp" /><span>TKP</span><strong>45 soal</strong></div>
                </div>
                <div className="format-total"><span>Total durasi</span><strong><Clock3 size={15} /> 100 menit</strong></div>
                <p className="score-hint"><Info size={14} /> Skor simulasi ini untuk latihan dan bukan hasil kelulusan resmi.</p>
              </div>
              <div className="tip-card"><div className="tip-icon"><Sparkles size={17} /></div><div><strong>Tips kecil untukmu</strong><p>Baca soal dengan teliti dan jangan terlalu lama terpaku pada satu soal.</p></div></div>
            </aside>
          </div>
        </section>
        <footer className="site-footer"><span>© 2026 Ruang SKD</span><span>Dibuat untuk menemani langkahmu menuju ASN <Heart size={13} fill="currentColor" /></span></footer>
        {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}
      </main>
    );
  }

  if (page === "result") {
    const score = activeQuestions.reduce((sum, item) => sum + getQuestionScore(item), 0);
    const maxScore = activeQuestions.length * 5;
    const correctCount = activeQuestions.filter((item) => item.section !== "tkp" && answers[item.id] === item.correct).length;
    const unanswered = activeQuestions.length - answeredCount;
    return (
      <main className="result-page">
        <nav className="topbar result-topbar"><a className="brand" href="#" onClick={(event) => event.preventDefault()}><span className="brand-mark"><ShieldCheck size={21} /></span><span>ruang<span className="brand-accent">SKD</span></span></a><span className="result-label"><CheckCircle2 size={16} /> SIMULASI SELESAI</span></nav>
        <section className="result-content">
          <div className="result-hero">
            <div className="result-confetti">✦</div><div className="result-badge"><Award size={26} /></div>
            <div className="eyebrow muted-eyebrow">HASIL SIMULASI</div>
            <h1>Langkah hebat sudah kamu ambil!</h1>
            <p>Setiap latihan membawamu lebih dekat ke tujuan. Yuk, lihat hasil dan evaluasimu.</p>
          </div>
          <div className="score-overview">
            <div className="score-main"><span className="score-label">TOTAL SKOR LATIHAN</span><strong>{score}<small> / {maxScore}</small></strong><div className="score-progress"><span style={{ width: `${maxScore ? score / maxScore * 100 : 0}%` }} /></div><small className="score-caption">Skor maksimal simulasi yang dipilih</small></div>
            <div className="score-stat"><span className="stat-icon green"><CheckCircle2 size={17} /></span><strong>{correctCount}</strong><small>Jawaban benar</small></div>
            <div className="score-stat"><span className="stat-icon amber"><BookOpen size={17} /></span><strong>{answeredCount}</strong><small>Soal terjawab</small></div>
            <div className="score-stat"><span className="stat-icon red"><XCircle size={17} /></span><strong>{unanswered}</strong><small>Belum dijawab</small></div>
          </div>
          <div className="results-heading"><div><div className="eyebrow muted-eyebrow">RINCIAN HASIL</div><h2>Evaluasi per materi</h2></div><span className="score-note"><Info size={14} /> Hasil ini bersifat latihan</span></div>
          <div className="result-cards">{sections.filter((section) => activeQuestions.some((item) => item.section === section.id)).map((section) => {
            const result = getSectionResult(section.id);
            return <article className="result-card" key={section.id}><div className={`result-section-mark ${section.id}`}>{section.short}</div><div className="result-card-body"><div className="result-card-top"><div><h3>{section.name}</h3><p>{result.list.length} soal · {section.subtitle}</p></div><strong>{result.score}<small> / {result.max}</small></strong></div><div className="result-bar"><span className={section.id} style={{ width: `${result.max ? result.score / result.max * 100 : 0}%` }} /></div><div className="result-card-bottom"><span>Perolehan skor</span><span>{section.id === "tkp" ? "Penilaian berbobot" : `${result.correct} jawaban benar`}</span></div></div></article>;
          })}</div>
          <div className="result-actions"><button className="primary-button" onClick={restart}><RotateCcw size={17} /> Coba simulasi lagi</button><button className="secondary-button" onClick={restart}><ArrowLeft size={17} /> Kembali ke beranda</button></div>
          <p className="disclaimer">Simulasi ini adalah media latihan. Materi dan penilaian tidak mewakili ujian resmi atau pengumuman kelulusan.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="exam-page">
      <header className="exam-header">
        <a className="brand exam-brand" href="#" onClick={(event) => event.preventDefault()}><span className="brand-mark"><ShieldCheck size={20} /></span><span>ruang<span className="brand-accent">SKD</span></span></a>
        <div className="exam-title"><span>SIMULASI CAT SKD · HOTS</span><small>Latihan mandiri · Model {activeModel}</small></div>
        <div className={`timer ${remaining < 300 ? "timer-warning" : ""}`}><Clock3 size={17} /><span>{formatTime(remaining)}</span><small>tersisa</small></div>
        <button className="mobile-palette-button" onClick={() => setShowPalette((value) => !value)}><Menu size={18} /> Daftar soal</button>
      </header>
      <div className="exam-progress"><div className="exam-progress-fill" style={{ width: `${progress}%` }} /></div>
      <div className="exam-layout">
        <section className="question-panel">
          <div className="question-meta"><div className={`question-section-tag ${activeSection.id}`}><span /> {activeSection.name}</div><span className="question-index">SOAL <strong>{String(current + 1).padStart(2, "0")}</strong> <i>/</i> {activeQuestions.length}</span></div>
          <div className="question-body">
            <div className="question-topline"><span>{activeSection.subtitle}</span><button className={`mark-button ${marked.includes(question.id) ? "is-marked" : ""}`} onClick={toggleMark}><Flag size={16} fill={marked.includes(question.id) ? "currentColor" : "none"} /> {marked.includes(question.id) ? "Ditandai" : "Tandai soal"}</button></div>
            <h1 className="question-text">{question.question}</h1>
            {question.passage && <div className="question-passage">{question.passage}</div>}
            <div className="answer-list">{question.options.map((option, index) => <button key={index} className={`answer-option ${answers[question.id] === index ? "chosen" : ""}`} onClick={() => chooseAnswer(index)}><span className="answer-letter">{letters[index]}</span><span className="answer-text">{option}</span><span className="answer-radio">{answers[question.id] === index && <i />}</span></button>)}</div>
          </div>
          <div className="question-controls"><button className="secondary-button prev-button" disabled={current === 0} onClick={() => goTo(current - 1)}><ArrowLeft size={17} /> Sebelumnya</button><div className="control-center"><span><span className="status-dot answered-dot" /> Terjawab <strong>{answeredCount}</strong></span><span className="control-divider" /><span><Flag size={13} /> Ditandai <strong>{marked.length}</strong></span></div>{current === activeQuestions.length - 1 ? <button className="primary-button next-button finish-button" onClick={() => setConfirmFinish(true)}>Selesai ujian <Check size={17} /></button> : <button className="primary-button next-button" onClick={() => goTo(current + 1)}>Selanjutnya <ArrowRight size={17} /></button>}</div>
        </section>
        <aside className={`question-sidebar ${showPalette ? "sidebar-open" : ""}`}>
          <div className="sidebar-heading"><div><h2>Navigasi soal</h2><p>Klik nomor untuk berpindah</p></div><button className="close-palette" onClick={() => setShowPalette(false)} aria-label="Tutup navigasi"><X size={18} /></button></div>
          <div className="palette-legend"><span><i className="legend-answered" /> Terjawab</span><span><i className="legend-marked" /> Ditandai</span></div>
          {sections.filter((section) => activeQuestions.some((item) => item.section === section.id)).map((section) => {
            const sectionItems = activeQuestions.map((item, index) => ({ ...item, index })).filter((item) => item.section === section.id);
            return <div className="palette-section" key={section.id}><div className="palette-section-heading"><span className={`palette-section-dot ${section.id}`} />{section.name}<span>{sectionItems.length}</span></div><div className="number-grid">{sectionItems.map((item) => <button key={item.id} className={`number-button ${item.index === current ? "current" : ""} ${answers[item.id] !== undefined ? "answered" : ""} ${marked.includes(item.id) ? "marked" : ""}`} onClick={() => goTo(item.index)}>{item.index + 1}</button>)}</div></div>;
          })}
          <div className="sidebar-summary"><span>Progres pengerjaan</span><strong>{answeredCount}<small> / {activeQuestions.length}</small></strong><div className="sidebar-progress"><span style={{ width: `${progress}%` }} /></div><small>{progress}% selesai</small></div>
          <button className="sidebar-finish" onClick={() => setConfirmFinish(true)}>Selesaikan simulasi <ArrowRight size={16} /></button>
        </aside>
      </div>
      {showPalette && <button className="sidebar-backdrop" aria-label="Tutup navigasi" onClick={() => setShowPalette(false)} />}
      {confirmFinish && <div className="modal-backdrop" role="presentation"><div className="confirm-modal" role="dialog" aria-modal="true" aria-labelledby="finish-title"><button className="modal-close" aria-label="Tutup" onClick={() => setConfirmFinish(false)}><X size={18} /></button><div className="modal-icon"><Flag size={21} /></div><h2 id="finish-title">Selesaikan simulasi?</h2><p>Kamu sudah menjawab <strong>{answeredCount} dari {activeQuestions.length} soal</strong>. Soal yang belum dijawab akan dihitung sebagai kosong.</p><div className="modal-actions"><button className="secondary-button" onClick={() => setConfirmFinish(false)}>Lanjut mengerjakan</button><button className="primary-button" onClick={finishExam}>Ya, selesaikan <ArrowRight size={16} /></button></div></div></div>}
    </main>
  );
}

function InfoModal({ onClose }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="confirm-modal info-modal" role="dialog" aria-modal="true" aria-labelledby="info-title"><button className="modal-close" aria-label="Tutup" onClick={onClose}><X size={18} /></button><div className="modal-icon"><Info size={21} /></div><h2 id="info-title">Tentang simulasi ini</h2><p>Latihan HOTS terdiri dari TWK berbasis aplikasi kebangsaan, TIU analitis/numerik, dan TKP berbasis studi kasus. Kisi-kisi 2026 hanya dapat ditetapkan “resmi” setelah dokumen instansi yang berwenang diterbitkan atau dipastikan berlaku.</p><div className="info-modal-note"><ShieldCheck size={17} /> Skor hanya untuk evaluasi latihan dan tidak disimpan setelah halaman ditutup.</div><button className="primary-button modal-ok" onClick={onClose}>Mengerti</button></div></div>;
}

export default App;
