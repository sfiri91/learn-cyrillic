import { useState } from "react";
import Learn from "./components/Learn.jsx";
import Quiz from "./components/Quiz.jsx";
import Write from "./components/Write.jsx";
import { load, save } from "./utils.js";

const TABS = [["learn", "Learn"], ["quiz", "Quiz"], ["write", "Write"]];

export default function App() {
  const [tab, setTab] = useState("learn");
  const [idx, setIdx] = useState(0);
  const [p, setP] = useState(load);
  return (
    <div className="app">
      <h1>Learn the Russian alphabet</h1>
      <div className="tabs">
        {TABS.map(([k, t]) => (
          <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>
        ))}
      </div>
      {tab === "learn" && <Learn idx={idx} setIdx={setIdx} p={p} />}
      {tab === "quiz" && <Quiz p={p} setP={setP} />}
      {tab === "write" && <Write p={p} setP={setP} />}
      <div className="small">
        <button className="link" onClick={() => { if (Object.keys(p).length) { setP({}); save({}); } }}>Reset progress</button>
      </div>
    </div>
  );
}
