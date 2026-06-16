import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>🎂 Cake Builder</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/builder">Build Cake</Link>
      </div>
    </nav>
  );
}