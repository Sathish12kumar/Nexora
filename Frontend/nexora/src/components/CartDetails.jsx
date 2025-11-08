import { useEffect, useState } from "react";
import "./cartdetails.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Cart from "./Cart";
const CartDetails = () => {
  const { id } = useParams();
  const [select, setSelected] = useState(0);

  const [datas, setDatas] = useState([]);
  const [cards, setCards] = useState([]);
  const [cart, setCart] = useState(0);

  const [quantity, setQuantity] = useState(1);
  const stock = datas.stock;
  const nextPage = useNavigate();

  const add = () => {
    setQuantity((prev) => (prev < stock ? prev + 1 : stock));
    console.log(quantity, stock);
  };
  const reduse = () => {
    setQuantity((prev) => (prev <= 2 ? 1 : prev - 1));
    console.log(quantity, stock);
  };

  const bigImg = (num) => {
    setSelected(num);
  };

  const addcartitem = () => {
    const bodyData = {
      userId: localStorage.getItem("name"),
      productId: Number(id),
      price: datas.priceINR,
      quantity: quantity,
      total: 0,
    };
    fetch(`http://localhost:8081/cart?email=${localStorage.getItem("name")}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bodyData),
    })
      .then((res) => res.text())
      .then((dt) => console.log(dt));
  };
  useEffect(() => {
    fetch(`http://localhost:8081/pro/${id}`)
      .then((res) => res.json())
      .then((datas) => setDatas(datas));
  }, [id]);
  useEffect(() => {
    fetch(`http://localhost:8081/pro?page=0&size=3`)
      .then((res) => res.json())
      .then((carts) => setCards(carts.content));
  }, [id]);
  useEffect(() => {
    fetch(`http://localhost:8081/cart?email=${localStorage.getItem("name")}`)
      .then((res) => res.json())
      .then((data) => setCart(data));
  }, []);

  return (
    <div className="cartdetails">
      <div className="nav">
        <Link to={"/"}>
          <i className="fa-solid fa-house"></i>
          <span>home</span>
        </Link>
      </div>
      <div className="details">
        <div className="imgs">
          <img src={datas?.images?.[select]} className="main-img" />
          <div className="mini">
            {datas?.images?.map((img, id) => (
              <img
                src={img}
                key={id}
                className="mini-img"
                onMouseEnter={() => bigImg(id)}
              />
            ))}
          </div>
        </div>
        <div className="contant">
          <div className="name">{datas.name}</div>
          <p>
            {datas?.description} Lorem ipsum, dolor sit amet consectetur
            adipisicing elit. Vero reprehenderit nesciunt illo natus, voluptas
            similique quisquam corrupti animi vel, autem modi dolores suscipit,
            in consectetur labore odio deserunt. Impedit, itaque! Lorem ipsum
            dolor sit amet consectetur adipisicing elit. Nam, ut!
          </p>
          <div className="rating">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-regular fa-star"></i>
            <span>(4.5k reviews)</span>
          </div>
          <div className="price">&#8377;{datas.priceINR}</div>
          <div className="btn">
            <div className="quantity">
              <button onClick={add}>+</button>
              <span>{quantity}</span>
              <button onClick={reduse}>-</button>
            </div>
            <button onClick={addcartitem}>
              <i className="fa-solid fa-bag-shopping"></i> Add to cart
            </button>
          </div>
        </div>
      </div>
      <div className="related">
        <h1>Related Products</h1>
        <div className="carts">
          {cards?.map?.((list) => (
            <Cart key={list.id} data={list} />
          ))}
        </div>
      </div>
      <button className="cart-btn" onClick={() => nextPage("/cart")}>
        Go to cart <i className="fa-solid fa-bag-shopping"></i>
        <div className="info">{cart?.length}</div>
      </button>
    </div>
  );
};

export default CartDetails;
