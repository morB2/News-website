import { Link } from "react-router-dom";

const Header = () => (
  <header class="header">
    <div class="container">
      <div class="header-content">
        <h1>Daily News</h1>
        <nav class="nav">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </div>
  </header>
);
export default Header;
