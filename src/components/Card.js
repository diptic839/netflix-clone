import "./Card.css";

export default function Card({ title, img }) {
  return (
    <div className="nfCard">
      <img src={img} alt={title} />
      <h4>{title}</h4>
    </div>
  );
}
