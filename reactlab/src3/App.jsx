import { useState } from "react";

function Card({ name, darkMode }) {
  return (
    <div 
    className={`p3 br2 b1 w25 ${darkMode ? "bg21" : "bg10"}`} 
    style={{ borderColor: darkMode ? "white" : "black" }}>
      <p className="mb2" style={{ color: darkMode ? "white" : "black" }}>
        <strong>Name :</strong> {name}
      </p>
      <hr className="mb2" />
      <p className="fss mb2" style={{ color: darkMode ? "lightgray" : "black" }}>
        This is a reusable Card component with name and Dark Mode as prop.
      </p>
      <p style={{ color: darkMode ? "white" : "black" }}>
        Dark Mode is: <strong className="fsm">{darkMode ? "ON" : "OFF"}</strong>
      </p>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="hf">
      <nav className="bg50 bh5 p2 fxc jsb">
        <div className="fsl px2">♛</div>
        <input type="text" placeholder="search for..." className="w20 br3 px2" />
        <div className="fxc">
          <button className="bg0" style={{ color: "white" }} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "light" : "dark"}
          </button>
          <button className="bg0" style={{ color: "white" }}>Logout</button>
        </div>
      </nav>
      <div className="fx h95" style={{ gap: 0 }}>
        <aside className={`w15 p3 ${darkMode ? "bg22" : "bg11"}`} style={{ color: darkMode ? "white" : "black" }}>
          Sidebar
        </aside>
        <main className={`w100 fxc ${darkMode ? "bg21" : "bg10"}`}>
          <Card name="Ansh Bansal" darkMode={darkMode} />
        </main>
      </div>
    </div>
  );
}