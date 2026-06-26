import React from "react";
import { useState, useEffect } from "react";

const CartDetails = () => {
  //
  const [cartData, setCardData] = useState(
    JSON.parse(localStorage.getItem("cart"))
  );
  console.log(cartData);
  useEffect(() => {
    setCardData(JSON.parse(localStorage.getItem("cart")));
  }, [localStorage.getItem("cart")]);

  const handleDelete = (productId) => {
    const filterData = cartData.filter((item, i) => item.id !== productId);
    setCardData(filterData);
    localStorage.setItem("cart", JSON.stringify(filterData));
  };
  return (
    <div>
      <h5>Cart Details</h5>
      {cartData &&
        cartData.map((item, i) => {
          return (
            <div>
              <div>{item.id}</div>
              <div>{item.title}</div>
              <button onClick={() => handleDelete(item.id)}>X</button>
            </div>
          );
        })}
    </div>
  );
};

export default CartDetails;
