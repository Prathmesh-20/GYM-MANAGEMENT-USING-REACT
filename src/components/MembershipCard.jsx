function MembershipCard({ plan, price }) {
  return (
    <div className="card">
      <h2>{plan}</h2>
      <h3>{price}</h3>
      <button>Choose Plan</button>
    </div>
  );
}

export default MembershipCard;