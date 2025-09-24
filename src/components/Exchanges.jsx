import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import axios from 'axios';
import Loader from "./Loader";
import OurModel from './OurModel';
import { Baseurl } from './baseUrl';
import "../App.css";
import ButtonWithStars from './ButtonStar';

const Exchanges = () => {
  const [loading, setLoading] = useState(true);
  const [exchanges, setExchanges] = useState([]);
  const [visibleCount, setVisibleCount] = useState(7); // State to control the number of visible exchanges

  useEffect(() => {
    const getExchangesData = async () => {
      try {
        const { data } = await axios.get(`${Baseurl}/exchanges`);
        console.log(data);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    getExchangesData();
  }, []);

  // Handler for the "See More" button
  const handleSeeMore = () => {
    setVisibleCount(visibleCount + 7); // Load 7 more exchanges
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Navbar />
          <OurModel />

          {/* Adding Margin Below OurModel */}
          <div className="mb-[4rem] mt-[100vh]"></div>

          {/* Section Headers */}
          <div className="header flex items-center justify-between max-w-5xl p-4 mx-auto text-[22px] font-bold text-white bg-[#033c28] rounded-lg ">
            <div className="w-[80px] ml-[32px]">Logo</div>
            <div className="w-[6rem] ml-[120px]">Name</div>
            <div className="w-100% ml-[80px]">24h Volume (BTC)</div>
            <div className="w-100% mr-[32px]">Trust Score Rank</div>
          </div>

          {/* Exchange Data */}
          {exchanges.slice(0, visibleCount).map((item, i) => (
            <div key={i} className="flex items-center justify-between max-w-5xl p-4 mx-auto mt-[2rem] text-[20px] font-bold">
              <div className="flex-shrink-0 w-[80px] h-[80px]">
                <img className="w-full h-full object-contain" src={item.image} alt={item.name} />
              </div>
              <div className="w-[6rem]">{item.name}</div>
              <div className="w-[6rem]">{item.trade_volume_24h_btc.toFixed(0)}</div>
              <div className="w-[6rem]">{item.trust_score_rank}</div>
            </div>
          ))}

          {/* See More Button */}
          {visibleCount < exchanges.length && (
             <div className="flex justify-center my-8">
              <ButtonWithStars handleSeeMore={handleSeeMore}/>
             </div>
          )}
        </>
      )}
    </>
  );
};

export default Exchanges;
