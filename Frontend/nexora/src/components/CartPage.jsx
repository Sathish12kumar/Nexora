import { useEffect, useState } from "react";
import Cart from "./Cart";
import "./cartpage.css";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const [data, setData] = useState([]);
  const nextPage = useNavigate();
  useEffect(() => {
    fetch("http://localhost:8081/pro")
      .then((res) => res.json())
      .then((datas) => setData(datas.content));
  }, []);
  console.log(data);

  return (
    <div className="cart-page">
      {/* <div className="intro"></div> */}
      <h1>Ecommerence Cart</h1>
      <div className="grid-cart">
        {data && data?.map((car) => <Cart key={car.id} data={car} />)}
      </div>
      <button className="cart-btn" onClick={() => nextPage("/cart")}>
        Go to cart <i className="fa-solid fa-bag-shopping"></i>
        <div className="info">1</div>
      </button>
    </div>
  );
};

export default CartPage;
