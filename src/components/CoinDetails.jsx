import React from "react";
import { useEffect, useState } from "react";
import { Baseurl } from "./baseUrl";
import Loader from "./Loader";
import axios from "axios";
import { useParams } from "react-router-dom";
//import coinImage from '../coin.png'
import "../App.css";
import { AiOutlineClockCircle } from "react-icons/ai";
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import { IoPulseOutline } from "react-icons/io5";
import CoinChart from "./CoinChart";

const CoinDetails = () => {
  const [coin, setCoin] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const [currency, setCurrency] = useState("inr");
  const currencySymbol = currency === "inr" ? "₹" : "$";
  const profit = coin.market_data?.price_change_percentage_24h > 0;
  useEffect(() => {
    const getCoin = async () => {
      try {
        const { data } = await axios.get(`${Baseurl}/coins/${id}`);
        //  console.log(data)
        setCoin(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    getCoin();
  }, [id]);
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="coin-detail">
            <div className="coin-info">
              <div className="btn-group">
                <button
                  className="btn-money"
                  onClick={() => setCurrency("inr")}
                >
                  INR
                </button>
                <button
                  className="btn-money"
                  onClick={() => setCurrency("usd")}
                >
                  USD
                </button>
              </div>
              <div className="coin-updated-time">
                <AiOutlineClockCircle className="time-icon" />
                <span className="time-text">
                  Last Updated: {new Date(coin.last_updated).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <div className="coin-image">
                  <img src={coin.image.large} alt={`${coin.name} logo`} />
                </div>
                <div className="mr-[60px] mt-[-10px] mb-[10px]">
                  <div className="coin-name">{coin.name}</div>
                  <div className="coin-price">
                    {currencySymbol} {coin.market_data.current_price[currency]}
                  </div>
                  <div className="coin-profit">
                    {profit ? (
                      <BiSolidUpArrow color="#4caf50" />
                    ) : (
                      <BiSolidDownArrow color="#f44336" />
                    )}
                    {coin.market_data.price_change_percentage_24h}%
                  </div>
                  <div className="market-rank">
                    <IoPulseOutline color="#ffa726" /> #{coin.market_cap_rank}
                  </div>
                </div>
              </div>
              <div className="coin-desc">
                <p>
                  {coin.description["en"].split(" ").slice(0, 50).join(" ")}
                  {coin.description["en"].split(" ").length > 100 && "..."}
                </p>
              </div>
            </div>
            <div className="coin-chart">
              <CoinChart currency={currency} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CoinDetails;
