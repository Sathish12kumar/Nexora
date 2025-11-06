import Cart from "./Cart";
import "./cartpage.css";

const CartPage = () => {
  return (
    <div className="cart-page">
      <Cart name={"simple"} rate={3.3} price={900.0} />
      <button className="cart-btn">
        Go to cart <i class="fa-solid fa-bag-shopping"></i>
        <div className="info">1</div>
      </button>
    </div>
  );
};

export default CartPage;
