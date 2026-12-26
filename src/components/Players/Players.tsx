import React, {
  use,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { IplayerType } from "../../types/playerType";
import AvailablePlayers from "./AvailablePlayers";
import SelectedPlayer from "./SelectedPlayer";
// import PlayerCard from "../PlayerCard/PlayerCard";

interface playerProps {
  playerPromise: Promise<IplayerType[]>;
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}

const Players = ({ playerPromise, coin, setCoin }: playerProps) => {
  // console.log(playerPromise);
  const players = use(playerPromise);
  console.log(players);

  const [buttonType, setButtonType] = useState("available");

  const handleButtonType = (type: "available" | "selected") => {
    setButtonType(type);
  };

  return (
    <div className="container mx-auto ">
      {/* <h1>Total Players : {players.length}</h1> */}

      <div className="flex justify-between bg-linear-65 from-sky-100 to-blue-300 p-3 mt-5">
        <h2 className="font-bold text-xl">
          {buttonType === "available" ? "Available PLayers" : "Selected Player"}
        </h2>

        <div className="">
          <button
            onClick={() => handleButtonType("available")}
            className={`btn  ${buttonType === "available" ? "btn-success" : ""} rounded-r-none`}
          >
            Available
          </button>

          <button
            onClick={() => handleButtonType("selected")}
            className={`btn ${buttonType === "selected" ? "btn-success" : ""} rounded-l-none`}
          >
            Selected
          </button>
        </div>
      </div>

      {buttonType === "available" ? (
        <AvailablePlayers
          players={players}
          coin={coin}
          setCoin={setCoin}
        ></AvailablePlayers>
      ) : (
        <SelectedPlayer></SelectedPlayer>
      )}
    </div>
  );
};

export default Players;
