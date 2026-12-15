import logo from "./assets/logo.png";
function App() {


  return (
    <>

    <nav className="flex justify-between bg-amber-200 pl-10">
      <img src={logo} alt="" />
      <ul className="flex gap-4 items-center pr-10">
        <li>Home</li>
        <li>Fixture</li>
        <li>Players</li>
        <li>Schedule</li>

      </ul>
    </nav>



    <h2 className="text-5xl text-red-400">BPL Dream 11</h2>
    <button className="btn btn-outline btn-info">Info</button>


    </>
  )
}

export default App
