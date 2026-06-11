import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>FITNEX PRO</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/schedule">Schedule</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login" className="login-btn">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;