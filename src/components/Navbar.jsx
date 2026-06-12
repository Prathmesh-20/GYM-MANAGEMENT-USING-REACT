import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <div>
          <h2>FITNEX</h2>
          <span>PRO FITNESS</span>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/schedule">Schedule</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/login" className="join-btn">
        Join Now
      </Link>

    </nav>
  );
}

export default Navbar;