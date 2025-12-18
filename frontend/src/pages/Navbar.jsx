import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <div className="navbar">
      <strong>Finance Tracker</strong>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <button className="secondary" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
