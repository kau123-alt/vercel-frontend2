import { useContext } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import { CartContext } from "./cartContext";

import Cart from "./Cart";
import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
import Navbar from "./Navbar";
import "./App.css";


const App = () => {
  const { state } = useContext(CartContext);

  const totalItems = state.cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const totalPrice = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <Router>
      <div
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        

        <h1 style={{ textAlign: "center" }}>
          🛍 Shopping App
        </h1>
          <Navbar />

      

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={<ProductList />}
          />

          {/* Cart Page */}
          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* Add Product Page */}
          <Route
            path="/add-product"
            element={<AddProduct />}
          />
        </Routes>
      </div>
   
    </Router>
  );
};

export default App;