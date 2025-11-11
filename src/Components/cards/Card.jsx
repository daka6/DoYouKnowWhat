import "./Card.css";

export default function Card({ title, text, name }) {
  return (
    <>
      <div className={`card ${name}`}>
        <div className="title">{title}</div>
        <div className="text">{text}</div>
      </div>
    </>
  );
}
