import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import { Protected } from "./Protected";
import { Session } from "./Session";
import { Notes } from "./Notes";

const Home = lazy(() => import("./Home"));

export default function App() {
  return (
    <Router>
      <Session />
      <ToastContainer
        position="top-left"
        theme="colored"
        hideProgressBar={true}
        autoClose={2500}
      />
      <Suspense fallback={<div className="hf fxc bg71">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/logout" element={<Navigate to="/" replace />} />
          <Route element={<Protected />}>
            <Route path="/notes" element={<Notes />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}