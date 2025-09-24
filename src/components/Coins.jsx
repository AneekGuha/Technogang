import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import { Baseurl } from './baseUrl';
import axios from 'axios';
import Loader from './Loader';
import { Link } from 'react-router-dom';

const Coins = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currency, setCurrency] = useState('usd');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  const currencySymbol = currency === 'inr' ? '₹' : '$';

  useEffect(() => {
    const getCoinsData = async () => {
      try {
        const { data } = await axios.get(
          `${Baseurl}/coins/markets?vs_currency=${currency}`
        );
        console.log(data);
        setCoins(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    getCoinsData();
  }, [currency]);

  // Pagination Logic
  const filteredCoins = coins.filter((data) => {
    if (data === '') {
      return false;
    }
    return data.name.toLowerCase().includes(search.toLowerCase());
  });
  

  const totalPages = Math.ceil(filteredCoins.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCoins = filteredCoins.slice(startIndex, startIndex + itemsPerPage);

  // Pagination Handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Navbar />
          <div className='coin-container'>
          <div className="search-container">
            <input
              className="search-input h-[40px] w-[20rem] relative top-[13pc] left-[60pc] pl-1.5 text-black"
              type="text"
              placeholder="Search Your Coins"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="mt-[100px] ml-[16px]">
            <button
              className="btn-money h-[2rem] border-none ml-[30px] w-[5rem] mt-[60px] rounded-xl pb-2"
              onClick={() => setCurrency('inr')}
            >
              INR
            </button>
            <button
              className="btn-money h-[2rem] border-none ml-[30px] w-[5rem] mt-[60px] rounded-xl pb-2"
              onClick={() => setCurrency('usd')}
            >
              USD
            </button>
          </div>

          {/* Coins List */}
          {currentCoins.map((coindata, i) => (
            <CoinCard
              key={i}
              coindata={coindata}
              id={coindata.id}
              i={i}
              currencySymbol={currencySymbol}
            />
          ))}

          {/* Pagination Controls */}
          <div className="pagination-container flex justify-center my-8">
            <button
              className="btn-money h-[2rem] border-none ml-[30px] w-[5rem] mt-[60px] rounded-xl pb-2"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              className="btn-money h-[2rem] border-none ml-[30px] w-[5rem] mt-[60px] rounded-xl pb-2"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
          </div>
        </>
      )}
    </>
  );
};

const CoinCard = ({ coindata, currencySymbol, i, id }) => {
  const profit = coindata.price_change_percentage_24h > 0;
  return (
    <Link to={`/coins/${id}`} style={{ color: 'white', textDecoration: 'none' }}>
      <div className="flex items-center justify-between max-w-5xl p-4 mx-auto mt-[5rem] text-[20px] font-bold">
        <div>
          <img className="h-[50px]" height="80px" src={coindata.image} alt="" />
        </div>
        <div className="w-[7rem]">{coindata.name}</div>
        <div className="w-[7rem]">
          {currencySymbol} {coindata.current_price.toFixed(0)}
        </div>
        <div
          style={profit ? { color: '#64e764' } : { color: 'red' }}
          className="rank"
        >
          {profit
            ? '+' + coindata.price_change_percentage_24h.toFixed(2)
            : coindata.price_change_percentage_24h.toFixed(2)}
        </div>
      </div>
    </Link>
  );
};

export default Coins;
