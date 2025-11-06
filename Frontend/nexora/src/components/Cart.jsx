import React from "react";

const Cart = ({ name, rate, price }) => {
  return (
    <div className="cart">
      <img src="" alt="" />
      <div className="name">
        <span>{name}</span>
        <div className="rating">{rate}</div>
      </div>
      <div className="price">${price}</div>
    </div>
  );
};

export default Cart;
