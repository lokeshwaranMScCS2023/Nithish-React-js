import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>📚 BookStore</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Books</Link></li>
        <li><Link to="/new">New Arrivals</Link></li>
        <li><Link to="/reviews">Reviews</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
