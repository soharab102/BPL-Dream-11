import { Suspense, useState } from "react";
import Banner from "./components/Banner";
import Nav from "./components/Nav";
import Players from "./components/Players/Players";
import type { IplayerType } from "./types/playerType";

const playerPromise = async (): Promise<IplayerType[]> => {
  const response = await fetch("/data.json");
  const data = await response.json();
  return data;
};

function App() {
  // const playersPromise = playerFetch();

  const [coin, setCoin] = useState(5000);

  // console.log(playerPromise);

  return (
    <>
      <Nav coin={coin}></Nav>
      <Banner></Banner>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Players
          playerPromise={playerPromise()}
          coin={coin}
          setCoin={setCoin}
        ></Players>
      </Suspense>
    </>
  );
}

export default App;
