import React, { useContext } from "react";
import { BsCart4 } from "react-icons/bs";
import { FaRegHeart, FaShare, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { CartContext } from "../../component/Context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductInfo({ product }) {
  const navegate = useNavigate();
  const { cartItems, addToCart } = useContext(CartContext);
  const isInCart = cartItems.some((i) => i.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(
      <div className="toast-wrapper">
        <img src={product.images[0]} alt="" className="toast-img" />
        <div className="toast-content">
          <strong>{product.title}</strong>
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
    <div className="details_item">
      <h1 className="name">
        <span>{product.title}</span>
      </h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <p className="price">$ {product.price}</p>

      <h4>
        Availability: <span>{product.availabilityStatus}</span>
      </h4>
      <h4>
        Brand: <span>{product.brand}</span>
      </h4>
      <p className="desc">{product.description}</p>
      <h5 className="hurry">
        <span>Hurry Up! only {product.stock} products left in stock.</span>
      </h5>
      <button
        className={`btn ${isInCart ? "in-cart" : ""} `}
        onClick={handleAddToCart}
      >
        {isInCart ? "item in cart" : "added to cart"} <BsCart4 />
      </button>
      <div className="icon">
        <span>
          <FaRegHeart />
        </span>
        <span>
          {" "}
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;
