import { useState, useRef, useEffect } from "react";
import { L, QUIZ } from "../data.js";
import { rnd, save } from "../utils.js";
import { SZ, glyph, score } from "../recognize.js";

const css = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

export default function Write({ p, setP }) {
  const [stage, setStage] = useState(0);
  const [l, setL] = useState(() => rnd(QUIZ)[0]);
  const [res, setRes] = useState(null);
  const cv = useRef(null), gh = useRef(null), st = useRef({ d: false, x: 0, y: 0, ink: false });
  const info = L.find((x) => x[0] === l);

  const clear = () => { cv.current.getContext("2d").clearRect(0, 0, SZ, SZ); st.current.ink = false; setRes(null); };
  useEffect(() => {
    clear();
    const g = gh.current.getContext("2d");
    g.clearRect(0, 0, SZ, SZ); g.drawImage(glyph(l, css("--ink", "#444")), 0, 0);
  }, [l]);

  const pt = (e) => { const r = cv.current.getBoundingClientRect(); return [((e.clientX - r.left) * SZ) / r.width, ((e.clientY - r.top) * SZ) / r.height]; };
  const pen = () => {
    const x = cv.current.getContext("2d");
    x.lineWidth = 16; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = css("--accent", "#2f5fd0");
    return x;
  };
  const down = (e) => {
    e.preventDefault(); cv.current.setPointerCapture(e.pointerId);
    const [x, y] = pt(e), c = pen(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 0.1, y); c.stroke();
    st.current = { d: true, x, y, ink: true }; setRes(null);
  };
  const move = (e) => {
    if (!st.current.d) return;
    const [x, y] = pt(e), c = pen(); c.beginPath(); c.moveTo(st.current.x, st.current.y); c.lineTo(x, y); c.stroke();
    st.current.x = x; st.current.y = y;
  };
  const up = () => { st.current.d = false; };
  const check = () => {
    if (!st.current.ink) { setRes({ msg: "Draw the letter first." }); return; }
    const s = score(cv.current, l), ok = s >= 0.6;
    if (ok && stage === 2) { const np = { ...p, [l]: (p[l] || 0) + 1 }; setP(np); save(np); }
    setRes({ ok, msg: ok ? "Nice! Match " + Math.round(s * 100) + "%" : "Not quite, match " + Math.round(s * 100) + "%. Try again." });
  };
  const next = () => setL(rnd(QUIZ.filter((x) => x[0] !== l))[0]);

  return (
    <div>
      <div className="tabs">
        {["1 Trace", "2 Faint guide", "3 Memory"].map((t, i) => (
          <button key={i} className={stage === i ? "on" : ""} onClick={() => { setStage(i); clear(); }}>{t}</button>
        ))}
      </div>
      <div className="small">
        {stage < 2 ? "Trace the letter that sounds like “" + info[1] + "”" : "Write the letter for “" + info[1] + "”"}
      </div>
      <div className="pad">
        <canvas ref={gh} width={SZ} height={SZ} style={{ opacity: [0.3, 0.1, 0][stage], pointerEvents: "none" }} />
        <canvas ref={cv} width={SZ} height={SZ} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      </div>
      {res && <div className={"res" + (res.ok === true ? " good" : res.ok === false ? " bad" : "")}>{res.msg}</div>}
      <div className="nav">
        <button className="btn" onClick={clear}>Clear</button>
        <button className="btn pri" onClick={check}>Check</button>
        <button className="btn" onClick={next}>Next letter</button>
      </div>
      <div className="small">{stage === 2 ? "Passing from memory counts toward your progress." : "Practice here, then try Memory to earn progress."}</div>
    </div>
  );
}
