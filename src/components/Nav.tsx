// rsc
import logo from "../assets/logo.png";

const Nav = () => {
  return (
    <nav className="bg-linear-65 from-sky-100 to-blue-300 h-20">

      <div className="flex justify-between container mx-auto">
        <img src={logo} alt="" className=""/>
        <ul className="flex gap-4 items-center ">
          <li>Home</li>
          <li>Fixture</li>
          <li>Players</li>
          <li>Schedule</li>
        </ul>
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
// }
