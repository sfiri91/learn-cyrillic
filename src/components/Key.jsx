export default function Key({ l, onClick }) {
  return (
    <button className="key" onClick={onClick} aria-label={"Letter " + l}>
      <span className="big">{l}</span>
      <span className="low">{l.toLowerCase()}</span>
    </button>
  );
}
