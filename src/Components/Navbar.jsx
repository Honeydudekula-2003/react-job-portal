import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee7e7ff" }}>
      <NavLink to="/" style={{ marginRight: "10px" }}>
        Home
      </NavLink>
    </nav>
  );
}

export default Navbar;