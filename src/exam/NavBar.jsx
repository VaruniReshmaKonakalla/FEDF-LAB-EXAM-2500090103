import { Link } from "react-router-dom";
import "../style.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo">Employee Portal</div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/registration">Registration</Link>
        </li>

        <li>
          <Link to="/users">Display List of Employees</Link>
        </li>

        <li>
          <Link to="/api-demo">API Demo</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;