import type { Dispatch, SetStateAction } from "react";
import type { IplayerType } from "../../types/playerType";
import PlayerCard from "./PlayerCard";



interface IavailableProps{
  players : IplayerType[];
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}

const AvailablePlayers = ({players, coin, setCoin} :  IavailableProps) => {
//   console.log(players, "Players from available");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {players.map((player: IplayerType, ind: number) => {
        return <PlayerCard player={player} key={ind} coin={coin} setCoin={setCoin} ></PlayerCard>;
      })}
    </div>
  );
};

export default AvailablePlayers;
