import MembershipCard from "../components/MembershipCard";

function Membership() {
  return (
    <div className="page">
      <h1>Membership Plans</h1>

      <div className="grid">
        <MembershipCard plan="Basic" price="₹999" />
        <MembershipCard plan="Premium" price="₹1999" />
        <MembershipCard plan="Elite" price="₹2999" />
      </div>
    </div>
  );
}

export default Membership;