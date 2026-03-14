import React, { useState, useEffect} from 'react'

import './App.css'
import axios from 'axios'

function App() {
  const[Amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] =useState("USD");
  const [ToCurrency, setToCurrency] = useState("INR");
  const [Converted,setConverted]=useState(0)
  const[Result, setResult] = useState(0);

  useEffect (() =>{
   axios.get(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
   .then((res)=>{
// setToCurrency(res.data)
setConverted(res.data.rates[ToCurrency]);

   })
  }, [fromCurrency,ToCurrency]);
const handlerates=()=>{
 setResult(Amount *  Converted)
}
  return (
    <>
      <div className="currency-container">
        <h2>Currency converter</h2>
        <div className="currency-form-group">
          <label>Amount</label>
          <input type='text' value={Amount} onChange={(e)=>setAmount(e.target.value)} />
        </div>
      
      <div className="currency-form-group">
        <label>From</label>
        <select value={fromCurrency} onChange={(e)=>setFromCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
  
        </select>
      </div>

      <div className="currency-form-group">
        <label>To</label>
        <select value={ToCurrency} onChange={(e)=>setToCurrency(e.target.value)} >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
          <option value="EUR">EUR</option>
          
        </select>
      </div>

      <div className="currency-form-group">
        <button onClick={handlerates} >Convert</button>
        <p>Converted Amount:{Result}</p>
      </div>
    </div>
    </>
    
   
  );
 }
export default App;
