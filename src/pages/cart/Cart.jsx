import React, { useContext } from "react";
import "./cart.css";
import { CartContext } from "../../component/Context/CartContext";
import { FaTrashAlt } from "react-icons/fa";
import PageTransition from "../../component/PageTransition";

export default function Cart() {
  const { cartItems, handleIncreasement, handledecreasement, handleRemove } =
    useContext(CartContext);
  const totalPrice = cartItems.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);
  return (
    <PageTransition>
      <div className="checkOut">
        <div className="orderSummary">
          <h1>Order Summary</h1>
          <div className="items">
            {cartItems.length === 0 ? (
              <p>Your Cart is empty</p>
            ) : (
              cartItems.map((item, index) => (
                <div className="itemCart" key={index}>
                  <div className="image_name">
                    <img src={item.images[0]} alt="" />
                    <div className="content">
                      <h4>{item.title}</h4>
                      <p className="price">${item.price}</p>
                      <div className="quantaty_control">
                        <button
                          onClick={() => {
                            handledecreasement(item.id);
                          }}
                        >
                          -
                        </button>
                        <span className="quantaty">{item.quantity}</span>
                        <button
                          onClick={() => {
                            handleIncreasement(item.id);
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    className="remove"
                    onClick={() => {
                      handleRemove(item.id);
                    }}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="bottom">
            <div className="shop_table">
              <p className="total">Total:</p>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button type="submit" className="placeOrder">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
