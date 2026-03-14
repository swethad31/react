import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [coins, setCoins] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios
      .get(`https://openapiv1.coinstats.app/coins`, 
        {
        headers: {
          'X-API-KEY': '2m7CYhPC+9z2Qiy53R4tLTEtEyHT6Xrh7EG/fFsFWdg=',
        },
      })
      .then((res) => {
        setCoins(res.data.result);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const filteredCoins = coins.filter((coin) =>
    coin.symbol.toLowerCase().includes(searchTerm)
  );

  return (
    <div>
      <div style={{ padding: '20px', textAlign: 'center' }}>
       <div className="search-container">
  <input
    type="text"
    placeholder="Search by symbol..."
    onChange={handleSearch}
    value={searchTerm}
  />
  <span className="search-icon">🔍</span>
</div>

         
      </div>

      <div className="bitcoin-container">
        {filteredCoins.map((coin) => (
          <div className="coin-card" key={coin.id}>

            <img src={coin.icon} alt={`${coin.symbol}logo`} className='coin-logo'/>
            <p>Price: ${coin.price.toFixed(2)}</p>
            <p>Symbol: {coin.symbol}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
