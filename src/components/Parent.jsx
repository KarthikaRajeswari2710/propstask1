import React from "react";
import Child from "./Child";

const Parent = () => {
  const datas = 273026; 
  
  const message = "hai am karthika"; // string

  const mom = {
    name: "palani",
    city: "tenkasi",
  };

  const numbers = [11, 22, 33, 44, 55]; // array

  const products = [
    { id: 1, name: "blackforest", price: 100 },
    { id: 2, name: "vennila", price: 100 },
    { id: 3, name: "Milkcake", price: 150 },
  ]; // array of objects

  return (
    <>
      <h2>Parent Component</h2>
      <p> This is: {datas}</p>

      <Child
        sendNumber={datas}
        sendMessage={message}
        sendUser={mom}
        sendNumbers={numbers}
        sendProducts={products}
      />
    </>
  );
};

export default Parent;
