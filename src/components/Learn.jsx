import { L } from "../data.js";
import Key from "./Key.jsx";
import { say, learned } from "../utils.js";

export default function Learn({ idx, setIdx, p }) {
  const [l, snd, hint, pics] = L[idx];
  const go = (d) => setIdx((idx + d + L.length) % L.length);
  return (
    <div>
      <div className="stage">
        {pics.map((x, i) => (
          <div key={i} className={"pic p" + (i + 1)}>
            <div className="e">{x[0]}</div>
            <div className="w">{x[1]}</div>
          </div>
        ))}
        <div className="keywrap"><Key l={l} onClick={() => say(l)} /></div>
      </div>
      {pics.length === 0 && <div className="note">This letter has no easy English picture. Read the tip below.</div>}
      <div className="info">
        <div className="snd">{snd === "—" ? "silent" : snd}</div>
        <div className="hint">{hint}</div>
        <div className="small" style={{ marginTop: 6 }}>Tap the above big key to hear the letter</div>
      </div>
      <div className="nav">
        <button className="btn" onClick={() => go(-1)}>← Back</button>
        <button className="btn pri" onClick={() => go(1)}>Next →</button>
      </div>
      <div className="strip">
        {L.map((x, i) => (
          <button key={x[0]} className={"chip" + (i === idx ? " cur" : "") + (learned(p, x[0]) ? " done" : "")} onClick={() => setIdx(i)}>{x[0]}</button>
        ))}
      </div>
    </div>
  );
}
