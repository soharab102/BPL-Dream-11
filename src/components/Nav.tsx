// rsc
import { TbCoinFilled } from "react-icons/tb";
import logo from "../assets/logo.png";
import { useState } from "react";

const Nav = () => {


const [coin, setCoin] = useState(5000);

  return (
    <nav className="bg-linear-65 from-sky-100 to-blue-700 h-20">
      <div className="flex justify-between container items-center mx-auto">
        <img src={logo} alt="" className="" />
        <ul className="flex gap-4 items-center ">
          <li>Home</li>
          <li>Fixture</li>
          <li>Players</li>
          <li>Schedule</li>
        </ul>
        <strong className="font-bold text-3xl text-yellow-400 flex justify-between items-center gap-1.5">
          <TbCoinFilled />
         {coin}
        </strong>
      </div>
    </nav>
  );
};

export default Nav;

// export default function Nav(){

//     return (
//         <div>

//         </div>
//     )   