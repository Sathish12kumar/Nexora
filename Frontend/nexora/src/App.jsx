import { Route, Routes } from "react-router-dom";
import "./App.css";
import CartPage from "./components/CartPage";
import Cart from "./components/Cart";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import CartDetails from "./components/CartDetails";
import Checkout from "./components/Checkout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/cartpage" element={<CartPage />} />
      <Route path="/cartdetails/:id" element={<CartDetails />} />
      <Route path="/cart" element={<Checkout />} />
    </Routes>
  );
}

export default App;

// https://dribbble.com/shots/20658578-eCommerce-Website-Sparkel-Inner-Pages

// omga watch 1.https://img-new.cgtrader.com/items/1909770/f7d883040a/omega-watch-3d-model-f7d883040a.webp
// https://img-new.cgtrader.com/items/1909770/f00c110762/omega-watch-3d-model-f00c110762.jpg
// https://img-new.cgtrader.com/items/1909770/9346e63576/omega-watch-3d-model-9346e63576.jpg
// https://img-new.cgtrader.com/items/1909770/7cd9badb36/omega-watch-3d-model-7cd9badb36.jpg

// jpl https://img-new.cgtrader.com/items/5014275/d6b5caceaf/jbl-charge-5-bluetooth-speaker-3d-model-d6b5caceaf.webp
// https://img-new.cgtrader.com/items/5014275/2caf7eefe1/jbl-charge-5-bluetooth-speaker-3d-model-2caf7eefe1.jpg
// https://img-new.cgtrader.com/items/5014275/2b44667cc8/jbl-charge-5-bluetooth-speaker-3d-model-2b44667cc8.jpg
// https://img-new.cgtrader.com/items/5014275/bb7477c395/jbl-charge-5-bluetooth-speaker-3d-model-bb7477c395.jpg

// sony wireless headphone https://img-new.cgtrader.com/items/5703444/64b127334e/sony-wh1000xm5-wireless-headphones-3d-model-64b127334e.jpg
// https://img-new.cgtrader.com/items/5703444/9645be5af4/sony-wh1000xm5-wireless-headphones-3d-model-9645be5af4.jpg
// https://img-new.cgtrader.com/items/5703444/447bae5648/sony-wh1000xm5-wireless-headphones-3d-model-447bae5648.jpg
// https://img-new.cgtrader.com/items/5703444/ae5d05da08/sony-wh1000xm5-wireless-headphones-3d-model-ae5d05da08.jpg

// Apex Pro Mini Wireless Keyboard https://img-new.cgtrader.com/items/5777839/dc1b5c5c9d/apex-pro-mini-wireless-keyboard-3d-model-dc1b5c5c9d.jpg
// https://img-new.cgtrader.com/items/5777839/fb6bf1daa2/apex-pro-mini-wireless-keyboard-3d-model-fb6bf1daa2.jpg
// https://img-new.cgtrader.com/items/5777839/4f2793b898/apex-pro-mini-wireless-keyboard-3d-model-4f2793b898.jpg
// https://img-new.cgtrader.com/items/5777839/1dfcdb044e/apex-pro-mini-wireless-keyboard-3d-model-1dfcdb044e.jpg

// mini projector https://img-new.cgtrader.com/items/6442030/7173b76347/mini-projector-3d-model-7173b76347.webp
// https://img-new.cgtrader.com/items/6442030/6ead587370/mini-projector-3d-model-6ead587370.webp
// https://img-new.cgtrader.com/items/6442030/6ead587370/mini-projector-3d-model-6ead587370.webp
// https://img-new.cgtrader.com/items/6442030/6ead587370/mini-projector-3d-model-6ead587370.webp

// powerbank https://img-new.cgtrader.com/items/6417139/f7b1df3e57/power-bank-3d-model-f7b1df3e57.webp
// https://img-new.cgtrader.com/items/6417139/f7b1df3e57/power-bank-3d-model-f7b1df3e57.webp
// https://img-new.cgtrader.com/items/6417139/3b99b9c945/power-bank-3d-model-3b99b9c945.webp
// https://img-new.cgtrader.com/items/6417139/5ddd2d4c21/power-bank-3d-model-5ddd2d4c21.webp

// desk lamp https://img-new.cgtrader.com/items/3597647/327a6dff65/large/desk-lamp-3d-model-327a6dff65.webp
// https://img-new.cgtrader.com/items/3597647/e6569c8cd3/desk-lamp-3d-model-e6569c8cd3.jpg
// https://img-new.cgtrader.com/items/3597647/19fa1ceae0/desk-lamp-3d-model-19fa1ceae0.jpg
// https://img-new.cgtrader.com/items/3597647/899abf0cdf/desk-lamp-3d-model-899abf0cdf.jpg

// usb hub https://img-new.cgtrader.com/items/5292400/63a2eaa003/usb-hub-3d-model-63a2eaa003.webp
// https://img-new.cgtrader.com/items/5292400/1d2be8f9e9/usb-hub-3d-model-1d2be8f9e9.jpg
// https://img-new.cgtrader.com/items/5292400/922754fcea/usb-hub-3d-model-922754fcea.jpg
// https://img-new.cgtrader.com/items/5292400/ce637a5d01/usb-hub-3d-model-ce637a5d01.jpg

// vr https://img-new.cgtrader.com/items/2761363/c84e78f2df/oculus-quest-2-with-controllers-3d-model-c84e78f2df.jpg
//https://img-new.cgtrader.com/items/2761363/e92f174c1c/oculus-quest-2-with-controllers-3d-model-e92f174c1c.jpg
// https://img-new.cgtrader.com/items/2761363/5122b428c4/oculus-quest-2-with-controllers-3d-model-5122b428c4.jpg
// https://img-new.cgtrader.com/items/2761363/b8e029b2fb/oculus-quest-2-with-controllers-3d-model-b8e029b2fb.jpg

// smart home https://img-new.cgtrader.com/items/788491/9a6389812c/yumi-smart-home-robot-3d-model-9a6389812c.jpg
// https://img-new.cgtrader.com/items/788491/4aa25a7375/yumi-smart-home-robot-3d-model-4aa25a7375.jpg
// https://img-new.cgtrader.com/items/788491/4a582460e8/yumi-smart-home-robot-3d-model-4a582460e8.jpg
// https://img-new.cgtrader.com/items/788491/a26b41821a/yumi-smart-home-robot-3d-model-a26b41821a.jpg
