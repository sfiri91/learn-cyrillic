import { useState } from "react";
import { L, QUIZ } from "../data.js";
import Key from "./Key.jsx";
import { say, learned, rnd, shuffle, save } from "../utils.js";

function newQ(p, prev) {
  const pool = QUIZ.filter((x) => !learned(p, x[0]) && x[0] !== prev);
  const pick = rnd(pool.length ? pool : QUIZ.filter((x) => x[0] !== prev));
  const wrong = shuffle([...new Set(QUIZ.map((x) => x[1]))].filter((s) => s !== pick[1])).slice(0, 3);
  return { l: pick[0], ans: pick[1], opts: shuffle([pick[1], ...wrong]), picked: null };
}

export default function Quiz({ p, setP }) {
  const [q, setQ] = useState(() => newQ(p, null));
  const total = QUIZ.filter((x) => learned(p, x[0])).length;
  const choose = (o) => {
    if (q.picked) return;
    const np = { ...p, [q.l]: o === q.ans ? (p[q.l] || 0) + 1 : p[q.l] || 0 };
    setP(np); save(np); setQ({ ...q, picked: o });
  };
  return (
    <div>
      <div className="small">Learned {total} of {QUIZ.length} letters (2 correct answers each)</div>
      <div className="bar"><i style={{ width: (total / QUIZ.length) * 100 + "%" }} /></div>
      <div className="quiz-key"><Key l={q.l} onClick={() => say(q.l)} /></div>
      <div className="small" style={{ marginBottom: 10 }}>Which sound does this letter make?</div>
      <div className="opts">
        {q.opts.map((o) => (
          <button key={o} className={"opt" + (q.picked ? (o === q.ans ? " good" : o === q.picked ? " bad" : "") : "")} onClick={() => choose(o)}>{o}</button>
        ))}
      </div>
      {q.picked && (
        <>
          <div className="info" style={{ marginTop: 12 }}>
            <div className="snd">{q.picked === q.ans ? "Correct!" : "Not quite. It’s “" + q.ans + "”."}</div>
            <div className="hint">{(L.find((x) => x[0] === q.l) || [])[2]}</div>
          </div>
          <div className="nav"><button className="btn pri" onClick={() => setQ(newQ(p, q.l))}>Next letter →</button></div>
        </>
      )}
    </div>
  );
}
