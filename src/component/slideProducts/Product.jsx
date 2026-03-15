import React, { useContext } from "react";
import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown, FaRegHeart, FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { IoIosCheckmark } from "react-icons/io";
import toast from "react-hot-toast";
function Product({ item }) {
  const navegate = useNavigate();

  const { cartItems, addToCart } = useContext(CartContext);

  const isInCart = cartItems.some((i) => i.id === item.id);

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(
      <div className="toast-wrapper">
        <img src={item.images[0]} alt="" className="toast-img" />
        <div className="toast-content">
          <strong>{item.title}</strong>
          added to cart
          <div>
            <button
              className="btn"
              onClick={() => {
                navegate("/cart");
              }}
            >
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };
  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <Link to={`/products/${item.id}`}>
        <span className="checkCarts">
          <IoIosCheckmark /> in cart{" "}
        </span>
        <div className="img_product">
          <img src={item.images[0]} alt="" />
        </div>
        <p className="name_product">{item.title}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <p className="price">
          <span>$ {item.price}</span>
        </p>
      </Link>
      <div className="icons">
        <span className="btn-cart" onClick={handleAddToCart}>
          <FaCartArrowDown />
        </span>
        <span>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;
