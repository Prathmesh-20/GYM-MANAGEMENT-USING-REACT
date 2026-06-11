function TrainerCard({ name, specialty }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{specialty}</p>
    </div>
  );
}

export default TrainerCard;