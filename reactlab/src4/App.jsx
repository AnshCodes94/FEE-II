import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hf">
      <nav className="bh5 bg21 fxc jsb p3">
        <div className="fsl clr2">Logo</div>
        <button onClick={() => navigate("/login")} className="bg50">
          Login
        </button>
      </nav>
      <main className="h95 bg50 fyc">
        <h2>Home</h2>
      </main>
    </div>
  );
}

function Login({ setUser }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setUser(name.trim());
    navigate("/page1");
  }

  return (
    <div className="hf fxc bg71">
      <form onSubmit={handleLogin} className="fy bg70 w15 p3 br2 b1 sh1">
        <h2 className="mb2 clr2">Login</h2>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg71"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg71"
        />
        <button type="submit" className="mt1 bg41 w100">
          Login
        </button>
      </form>
    </div>
  );
}

function Dashboard({ user, setUser }) {
  const navigate = useNavigate();

  function handleLogout() {
    setUser(null);
    navigate("/");
  }

  return (
    <div className="hf">
      <nav className="bh5 bg21 fxc jsb p3">
        <div className="fsl clr2">Logo</div>
        <div className="fxc">
          <NavLink to="/page1">Page1</NavLink>
          <NavLink to="/page2">Page2</NavLink>
          <NavLink to="/page3">Page3</NavLink>
        </div>
        <div className="fxc">
          <div className="clr2 mr2">{user}</div>
          <button onClick={handleLogout} className="bg50">
            Logout
          </button>
        </div>
      </nav>
      <main className="h95 bg50 p3">
        <Outlet />
      </main>
    </div>
  );
}

function Page1() {
  return <div className="fsm">Page1</div>;
}

function Page2() {
  return <div className="fsm">Page2</div>;
}

function NotFound() {
  return (
    <div className="h95 fyc">
      <h2>404 - Page Not Found</h2>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/login" replace />}>
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}