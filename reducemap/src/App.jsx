import React from 'react'

import './index.css'

const products = [
  {id:1, name:'Laptop', price:70000},
  {id:2, name:'Mobile', price:20000},
  {id:3, name:'Tablet', price:30000},
  {id:4, name:'Watch', price:5000}
]

function App() {
  const expensiveProd = products.filter(prod => prod.price >10000);
  const totalPrice = products.reduce((acc, prod) => acc + prod.price, 0);

  return (
    <>
      <div>
        <h2>Products (above rs.10000)</h2>
        <ul>
          {expensiveProd.map(prod =>(
            <li key={prod.id}>{prod.name} - Rs.{prod.price}</li>
          ))
          }

          <h2>Total price of all Products</h2>
          <p>Rs.{totalPrice}</p>
        </ul>
      </div>
    </>
  );
}

export default App
