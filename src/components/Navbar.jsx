import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 shadow flex gap-6">
      <Link to="/">Home</Link>
      <Link to="/rooms">Rooms</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}
