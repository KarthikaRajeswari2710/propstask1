import React from "react";

const Child = ({ sendNumber, sendMessage, sendUser, sendNumbers, sendProducts }) => {
  return (
    <div>
      <h3>Child Component</h3>

      <p>Number: {sendNumber}</p>
      <p>Message: {sendMessage}</p>

      <p>
        Mom: {sendUser.name} from {sendUser.city}
      </p>

      <p>multiples :</p>
      <ul>
        {sendNumbers.map((num, i) => (
          <li key={i}>{num}</li>
        ))}
      </ul>

      <p>cake prices(array of objects):</p>
      <ul>
        {sendProducts.map((product) => (
          <li key={product.id}>
            {product.name} — Rs.{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Child;
