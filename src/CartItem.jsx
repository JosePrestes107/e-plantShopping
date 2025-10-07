import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

const CartItem = ({ onContinueShopping, onRemoveFromCart }) => {
  const cart = useSelector((state) => state.cart.items || []);
  const dispatch = useDispatch();

  // helper: extrae número de un string como "$15" -> 15
  const parsePrice = (cost) => {
    if (cost === undefined || cost === null) return 0;
    const n = parseFloat(String(cost).replace(/[^0-9.-]+/g, ""));
    return Number.isFinite(n) ? n : 0;
  };

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    if (!Array.isArray(cart) || cart.length === 0) return 0;
    return cart.reduce((acc, item) => {
      const unit = parsePrice(item.cost);
      const qty = Number(item.quantity || 0);
      return acc + unit * qty;
    }, 0);
  };

  const handleContinueShopping = (e) => {
    if (typeof onContinueShopping === "function") {
      onContinueShopping(e);
    } else {
      console.warn("onContinueShopping prop no fue pasada o no es una función");
    }
  };

  const handleCheckoutShopping = () => {
    alert("Functionality to be added for future reference");
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: Number(item.quantity || 0) + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    const currentQty = Number(item.quantity || 0);
    if (currentQty > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: currentQty - 1,
        })
      );
    } else {
      // === CORRECCIÓN: removeItem espera el "name" (string), no un objeto
      //dispatch(removeItem(item.name));
      handleRemove(item);
    }
  };

  const handleRemove = (item) => {
    // === CORRECCIÓN: pasar el name directamente
    dispatch(removeItem(item.name));
     if (typeof onRemoveFromCart === "function") {
      onRemoveFromCart(item.name); // actualizar el estado local
    }
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    const unit = parsePrice(item.cost);
    const qty = Number(item.quantity || 0);
    return unit * qty;
  };

  const total = calculateTotalAmount();

  return (
    <div className="cart-container">
      <h2 style={{ color: "black" }}>
        Total Cart Amount: ${total.toFixed(2)}
      </h2>
      <div>
        {Array.isArray(cart) && cart.length > 0 ? (
          cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">{item.cost}</div>
                <div className="cart-item-quantity">
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value">
                    {item.quantity}
                  </span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  Total: ${calculateTotalCost(item).toFixed(2)}
                </div>
                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>

      <div
        style={{ marginTop: "20px", color: "black" }}
        className="total_cart_amount"
      >
        {/* aquí puedes mostrar info extra si quieres */}
      </div>
      <div className="continue_shopping_btn">
        <button
          className="get-started-button"
          onClick={(e) => handleContinueShopping(e)}
        >
          Continue Shopping
        </button>
        <br />
        <button className="get-started-button1" onClick={handleCheckoutShopping}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;