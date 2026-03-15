import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Logo from "../../img/logo.png";
import { FaSearch } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { BsCart4 } from "react-icons/bs";
import "./header.css";
import { CartContext } from "../Context/CartContext";
import SearchBox from "../SearchBox/SearchBox";

function TopHeader() {
  const { cartItems } = useContext(CartContext);
  return (
    <div className="top-header">
      <div className="container">
        <Link to={"/"}>
          <img className="logo" src={Logo} alt="Logo" />
        </Link>
        <SearchBox />
        <div className="header_icons">
          <div className="icons">
            <CiHeart />
            <span className="count">0</span>
          </div>
          <div className="icons">
            <Link to="/cart">
              {" "}
              <BsCart4 />
              <span className="count">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader;
