import React, { useEffect, useState } from "react";
import "./cart.css";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [carts, setCarts] = useState([]);
  const page = useNavigate();

  const name = [
    "Omega Watch",
    "JBL Charge 5 Bluetooth Speaker",
    "Sony WH-1000XM5 Wireless Headphones",
    "Apex Pro Mini Wireless Keyboard",
    "Mini Projector",
    "Power Bank",
    "Desk Lamp",
    "USB Hub",
    "VR Headset",
    "Smart Home Robot",
  ];
  const image = [
    "https://img-new.cgtrader.com/items/1909770/f7d883040a/omega-watch-3d-model-f7d883040a.webp", // Omega Watch
    "https://img-new.cgtrader.com/items/5014275/d6b5caceaf/jbl-charge-5-bluetooth-speaker-3d-model-d6b5caceaf.webp", // JBL Speaker
    "https://img-new.cgtrader.com/items/5703444/64b127334e/sony-wh1000xm5-wireless-headphones-3d-model-64b127334e.jpg", // Sony WH-1000XM5
    "https://img-new.cgtrader.com/items/5777839/dc1b5c5c9d/apex-pro-mini-wireless-keyboard-3d-model-dc1b5c5c9d.jpg", // Apex Pro Mini Keyboard
    "https://img-new.cgtrader.com/items/6442030/7173b76347/mini-projector-3d-model-7173b76347.webp", // Mini Projector
    "https://img-new.cgtrader.com/items/6417139/f7b1df3e57/power-bank-3d-model-f7b1df3e57.webp", // Power Bank
    "https://img-new.cgtrader.com/items/3597647/327a6dff65/large/desk-lamp-3d-model-327a6dff65.webp", // Desk Lamp
    "https://img-new.cgtrader.com/items/5292400/63a2eaa003/usb-hub-3d-model-63a2eaa003.webp", // USB Hub
    "https://img-new.cgtrader.com/items/2761363/c84e78f2df/oculus-quest-2-with-controllers-3d-model-c84e78f2df.jpg", // VR Headset
    "https://img-new.cgtrader.com/items/788491/9a6389812c/yumi-smart-home-robot-3d-model-9a6389812c.jpg", // Smart Home Robot
  ];
  const discount = 600;
  const fees = 250;
  useEffect(() => {
    fetch(`http://localhost:8081/cart?email=${localStorage.getItem("name")}`)
      .then((res) => res.json())
      .then((data) => setCarts(data));
  }, []);

  const [popup, setPopup] = useState(false);

  if (popup == true) {
    setInterval(() => {
      setPopup(false);
      page("/cartpage");
    }, 2000);
  }

  return (
    <div className="checkout">
      <h1>Your Cart details</h1>
      <div className="grid-cart">
        <div className="cartsdetail">
          <div className="title">
            <li>img</li>
            <li>product</li>
            <li>price</li>
            <li>quantity</li>
            <li>total</li>
          </div>
          <div className="data">
            {carts?.map((cart, id) => (
              <ul key={id}>
                <li>
                  <img src={image[cart.productId - 1]} className="pro-img" />
                </li>
                <li>{name[cart.productId - 1]}</li>
                <li>{cart.price}</li>
                <li>{cart.quantity}</li>
                <li>{cart.total}</li>
              </ul>
            ))}
          </div>
        </div>
        <div className="summary">
          <h1>Order Summary</h1>
          <ul>
            <li>
              <span>sub total</span>
              {carts?.reduce((sum, item) => sum + item.total, 0)}
            </li>
            <li>
              <span>discout</span>
              {discount}
            </li>
            <li>
              <span>Dilevery</span>
              {fees}
            </li>
            <li>
              <span>total</span>
              {carts?.reduce((sum, item) => sum + item.total, 0) +
                fees -
                discount}
            </li>
          </ul>
          <button onClick={() => setPopup(true)}>Checkout</button>
        </div>
      </div>
      <div className={popup ? "popup" : "none"}>
        <h1>
          Your order payment done! <i className="fa-solid fa-circle-check"></i>
        </h1>
      </div>
    </div>
  );
};

export default Checkout;
