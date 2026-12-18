import React, { use } from "react";
import type { IplayerType } from "../../types/playerType";
import AvailablePlayers from "./AvailablePlayers";
// import PlayerCard from "../PlayerCard/PlayerCard";

interface playerProps {
  playerPromise: Promise<IplayerType[]>;
}

const Players = ({ playerPromise }: playerProps) => {
  // console.log(playerPromise);

  const players = use(playerPromise);
  console.log(players);

  return (
    <div className="container mx-auto ">
      <h1>Total Players : {players.length}</h1>

      <div className="flex justify-between bg-amber-200 p-3">
        <h2 className="font-bold text-xl">Available PLayers </h2>
        <div className="space-x-3">
          <button className="btn btn-active btn-warning">Available</button>
          <button className="btn btn-active">Selected</button>
        </div>
      </div>

     
        <AvailablePlayers players={players}></AvailablePlayers>
      
      
    </div>
  );
};

export default Players;
