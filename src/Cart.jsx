import { useContext } from "react";
import { CartContext } from "./cartContext";
import { REMOVE_FROM_CART } from "./action";

const Cart = () => {
  const { state, dispatch } = useContext(CartContext);

  const totalAmount = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleRemove = (id) => {
    dispatch({
      type: REMOVE_FROM_CART,
      payload: id,
    });
  };

  return (
    <div>
      <h2>🛒 Cart</h2>

      {state.cart.length === 0 ? (
        <p>Cart Empty</p>
      ) : (
        <>
         

          {/* PRODUCTS LIST */}
          {state.cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "15px",
                border: "1px solid #ccc",
                marginBottom: "10px",
                padding: "10px",
                alignItems: "center",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                width="80"
                height="80"
                style={{ objectFit: "contain" }}
              />

              <div>
                <h4>{item.title}</h4>
                <p>Price: ₹{item.price}</p>
                <p>Qty: {item.qty}</p>
                <p>Total: ₹{(item.price * item.qty).toFixed(2)}</p>

                <button onClick={() => handleRemove(item.id)}>
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}

          {/* 🔻 BOTTOM SUMMARY (AFTER PRODUCTS) */}
          <h3 style={{ marginTop: "20px", borderTop: "1px solid #ddd", paddingTop: "10px" }}>
            🛒 Products: {state.cart.length} | 💰 Total: ₹ {totalAmount.toFixed(2)}
          </h3>
        </>
      )}
    </div>
  );
};

export default Cart;