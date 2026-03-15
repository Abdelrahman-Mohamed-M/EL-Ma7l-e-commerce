import React, { useState } from "react";
import Button from "@mui/material/Button";
import { FcGoogle } from "react-icons/fc";
import TextField from "@mui/material/TextField";
import { Link } from "react-router-dom";
import "./login.css";

function SignIn() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordRe, setPasswordRE] = useState("");
  const [accept, setAccept] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setAccept(true);
  }
  return (
    <div className="register">
      <div className="container">
        <div className="father">
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">User Name:</label>
            <input
              id="name"
              type="text"
              placeholder="Name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {name === '' && accept && 
              <p className="error">Username is Required</p>
            }

            <label htmlFor="email">Email:</label>
            <input
              type="text"
              placeholder="Email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password">Password:</label>
            <input
              required
              type="password"
              placeholder="Password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {password.length < 8 && accept && (
              <p className="error">Password Most be more than 8 Char </p>
            )}

            <label htmlFor="repeat">Confirm Password:</label>
            <input
              type="password"
              placeholder="Repeat Password..."
              value={passwordRe}
              onChange={(e) => setPasswordRE(e.target.value)}
            />
            {password !== passwordRe && accept && (
              <p className="error">Password does not Match</p>
            )}

            <button className="btns">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
// <div className="card">
//   <div className="content">
//     <h1>
//       <span>Login</span>
//     </h1>
//     <p>Login to your account for a quick checkout process</p>
//   </div>
//   <Button className="auto-sign" variant="outlined">
//     <FcGoogle />
//     <p> Sign in with Google</p>
//   </Button>
//   <p className="signWay">-- Or use your email / phone number -- </p>
//   <form>
//     <TextField
//       className="input"
//       required
//       id="outlined-required"
//       label="Phone Or Email"
//     />
//     <TextField
//       id="outlined-password-input input"
//       label="Password"
//       type="password"
//       autoComplete="wcurrent-password"
//       className="input"
//       required
//     />
//   </form>
//   <Link to={"/"}>
//     {" "}
//     <span className="forget">forget password?</span>{" "}
//   </Link>
//   <button className="btn">Login to My Account</button>
// </div>
