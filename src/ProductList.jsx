import { useEffect, useState, useContext } from "react";
import axios from "axios";

import { CartContext } from "./cartContext";
import { ADD_TO_CART } from "./action";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const { dispatch } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    try {
      const response = await axios({
        method: "DELETE",
        url: `http://localhost:5000/api/products/${id}`,
      });

      console.log(response.data);

      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product._id !== id
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
      }}
    >
      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "contain",
            }}
          />

          <h3>{product.title}</h3>

          <p>₹ {product.price}</p>

          <button
            onClick={() =>
              dispatch({
                type: ADD_TO_CART,
                payload: {
                  ...product,
                  qty: 1,
                },
              })
            }
          >
            Add To Cart
          </button>

          <br />
          <br />

          <button
            onClick={() =>
              deleteProduct(product._id)
            }
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;