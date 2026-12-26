import type { IplayerType } from "../../types/playerType";

import { TfiUser } from "react-icons/tfi";
import { PiFlag } from "react-icons/pi";
// import { FaArrowRight } from "react-icons/fa";
import { useState, type Dispatch, type SetStateAction } from "react";
import { toast } from "react-toastify";

interface IplayerCardProps{
  player : IplayerType;
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}



const PlayerCard = ({ player ,coin, setCoin}: IplayerCardProps) => {
  const [isSelected, setIsSeletected] = useState(false);

  const setIsSelected = (value: true | false) => {
    setIsSeletected(value);
  };

const handleSelectPlayer = () => {

const newCoinPrice = coin - player.price;
if (newCoinPrice < 0) {
  toast.error("Need more coins in your wallet to purchase!");
  return;
} 
  setCoin(newCoinPrice);
  setIsSelected(true);
  toast.success(`${player.name} is purchased successfully.`);



}












  return (
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* Player Image */}
      <div className="relative overflow-hidden">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-60 object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />

        {/* Player Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-gray-800 text-xs font-bold px-3 py-2 rounded-full shadow-sm">
            {player.playertype}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4 bg-amber-200 text-grey font-bold px-4 py-2 rounded-xl shadow-lg">
          ${player.price.toLocaleString()}
        </div>

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Player Information */}
      <div className="p-5">
        {/* Name */}
        <div className="flex items-center gap-2 mb-3">
          <TfiUser className="text-xl text-amber-500" />
          <h2 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors">
            {player.name}
          </h2>
        </div>

        {/* Country */}
        <div className="flex items-center gap-2 text-gray-500 mb-4">
          <PiFlag className="text-xl text-amber-500" />
          <span className="text-sm font-medium">{player.country}</span>
        </div>

        <div className="border-t border-gray-100 my-4"></div>

        {/* Batting Style */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-500">Batting Style</span>
          <span className="text-sm font-semibold text-gray-800 bg-gray-100 px-3 py-1.5 rounded-lg">
            {player.battingStyle}
          </span>
        </div>

        {/* Bowling Style */}
        <div className="flex justify-between items-center mb-5">
          <span className="text-sm text-gray-500">Bowling Style</span>
          <span className="text-sm font-semibold text-gray-800 bg-gray-100 px-3 py-1.5 rounded-lg">
            {player.bowlingStyle}
          </span>
        </div>

        {/* Button */}
        <button
          onClick={ handleSelectPlayer}
          disabled={isSelected === true ? true : false}
          className="w-full flex justify-center items-center gap-2 bg-gray-900 text-white py-3 rounded-xl hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 group/btn disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {/* <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" /> */}
          {isSelected === true ? "Selected" : "Choose Player"}
        </button>
      </div>
    </div>
  );
};

export default PlayerCard;
