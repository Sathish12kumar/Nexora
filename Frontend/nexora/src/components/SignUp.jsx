import { Link } from "react-router-dom";
import "./signpage.css";
import { useEffect, useState } from "react";

const SignUp = () => {
  const [fName, setFName] = useState("");
  const [lname, setLName] = useState("");
  const [mail, SetMail] = useState("");
  const [password, setPassword] = useState("");

  const data = {
    firstname: fName,
    lastname: lname,
    email: mail,
    password: password,
  };
  const adduser = () => {
    if (!fName || !lname || !mail || !password) {
      alert("All fields are required!");
      return;
    }
    if (password.length < 4) {
      alert("Password must be at least 4 characters long!");
      return;
    }
    fetch("http://localhost:8081/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.text())
      .then((datas) => console.log(datas))
      .catch((err) => console.log(err));
  };

  return (
    <div className="signup">
      <div className="form">
        <h1>Sign up</h1>
        <div className="ipts">
          <div className="name">
            <div className="first ipt">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                placeholder="enter firstname"
                onChange={(e) => setFName(e.target.value)}
              />
            </div>
            <div className="last ipt">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                placeholder="enter lastname"
                onChange={(e) => setLName(e.target.value)}
              />
            </div>
          </div>
          <div className="mail ipt">
            <i className="fa-solid fa-envelope"></i>
            <input
              type="email"
              placeholder="enter email"
              onChange={(e) => SetMail(e.target.value)}
            />
          </div>
          <div className="password ipt">
            <i className="fa-solid fa-lock"></i>
            <input
              type="password"
              placeholder="enter password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>
        <div className="link">
          Do you have account? <Link to={"/signin"}>click here</Link>
        </div>
        <button onClick={adduser}>Submit</button>
      </div>
    </div>
  );
};

export default SignUp;
