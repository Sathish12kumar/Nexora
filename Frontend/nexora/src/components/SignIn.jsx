import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const SignIn = () => {
  const [mail, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const data = { email: mail, password: password };

  const signinuser = () => {
    fetch("http://localhost:8081/user/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.text())
      .then((datas) =>
        datas == "No user found!"
          ? console.log("error")
          : localStorage.setItem("name", datas)
      );
  };
  return (
    <div className="signin">
      <div className="form">
        <h1>Signin</h1>
        <h1>Wellcome back!</h1>
        <div className="ipts">
          <div className="ipt">
            <i className="fa-solid fa-envelope"></i>
            <input
              type="email"
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="ipt">
            <i className="fa-solid fa-lock"></i>
            <input
              type="password"
              placeholder="enter password"
              // ref={passVal}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="link">
          Do you have account? <Link to={"/"}>click here</Link>
        </div>
        <button onClick={signinuser}>Submit</button>
      </div>
    </div>
  );
};

export default SignIn;
