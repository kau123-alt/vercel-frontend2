import { ADD_TO_CART, REMOVE_FROM_CART } from "./action";

export const cartReducer = (state, action) => {
  switch (action.type) {

    // ➕ ADD TO CART
    case ADD_TO_CART: {
      const existing = state.cart.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, qty: 1 }],
      };
    }

    // ➖ REMOVE / DECREASE QTY
   case REMOVE_FROM_CART: {
  return {
    ...state,
    cart: state.cart
      .map(item =>
        item.id === action.payload
          ? { ...item, qty: item.qty - 1 }
          : item
      )
      .filter(item => item.qty > 0),
  };
}

    default:
      return state;
  }
};