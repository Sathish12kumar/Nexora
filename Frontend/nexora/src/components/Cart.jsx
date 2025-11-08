import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = ({ data }) => {
  const nextPage = useNavigate();
  const cartdetails = (num) => {
    nextPage(`/cartdetails/${num}`);
    console.log(num);
  };

  useEffect(() => {
    const datas = {
      userId: localStorage.getItem("name"),
      productId: 2,
      price: 77,
      quantity: 9,
      total: 0,
    };
    // fetch("http://localhost:8081/cart", {
    //   method: "GET",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify(),
    // });
  }, []);
  return (
    <div className="cart" onClick={() => cartdetails(data.id)}>
      <img src={data.images[0]} />
      <div className="name">
        <span>{data?.name}</span>
        <div className="rating">{(Math.random() * 5).toFixed(2)}</div>
      </div>

      <div className="price">${data.priceINR}</div>
    </div>
  );
};

export default Cart;
