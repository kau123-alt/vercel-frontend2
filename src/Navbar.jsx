import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        background: "black",
      }}
    >
      <Link
        to="/"
        style={{ color: "white", textDecoration: "none" }}
      >
        Home
      </Link>

      <Link
        to="/cart"
        style={{ color: "white", textDecoration: "none" }}
      >
        Cart
      </Link>

      <Link
        to="/add-product"
        style={{ color: "white", textDecoration: "none" }}
      >
        Add Product
      </Link>
    </div>
  );
};

export default Navbar;