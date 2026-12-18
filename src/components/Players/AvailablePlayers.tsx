import React from "react";
import type { IplayerType } from "../../types/playerType";

import { TfiUser } from "react-icons/tfi";
import { FaFlag } from "react-icons/fa";

const AvailablePlayers = ({ players }) => {
  console.log(players, "Players from available");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      
      {players.map((player:IplayerType) => {
        return (
          <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
              <img
                src={player.image}
                alt="Player image"
                className="w-full h-52 object-cover rounded-xl"
              />
            </figure>
            <div className="card-body">

              <h2 className="card-title"><TfiUser />{player.name}</h2>

              <div className="flex justify-between">
                <div className="flex gap-2.5 ">
                    <span className="text-2xl"><FaFlag /></span> <span className="font-bold">{player.country} </span> 
                </div>
                
                <div className="bg-amber-200 p-1.5 rounded-2xl">
                    {player.playertype}
                </div>
              </div>



              <div className="flex justify-between">
                <div>
                    Batting Style
                </div>
                <div className="bg-amber-50 p-1.5 rounded-2xl">
                    {player.battingStyle} 
                </div>
              </div>



              <div className="flex justify-between">
                <div>
                    Bowling Style
                </div>
                <div className="bg-amber-50 p-1.5 rounded-2xl">
                    {player.bowlingStyle} 
                </div>
              </div>

         
         




              <div className="card-actions justify-between">
                <div>Price : <span className="font-bold text-[20px]">${player.price}</span></div>
                <button className="btn btn-primary">Choose Player</button>
              </div>



            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AvailablePlayers;
