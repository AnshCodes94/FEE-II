import { lazy, Suspense, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { AddForm } from "./AddForm";
import { UpdateForm } from "./UpdateForm";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import { Protected } from "./Protected";
import { AuthSessionInitializer } from "./Session";

const Home = lazy(() => import("./Home"));

const Students = lazy(() => import("./Students"));

const StudentsApp = lazy(() => import("./StudentsApp"));

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <AuthSessionInitializer />
            <ToastContainer position="top-right" autoClose={2000} />
            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<SignIn />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/logout" element={<Home />} />
                    <Route element={<Protected />}>
                        <Route path="/students" element={<Students />} />
                        <Route path="/studentsApp" element={<StudentsApp />} />
                        <Route path="/add" element={<AddForm />} />
                        <Route path="/update/:id" element={<UpdateForm />} />
                    </Route>
                </Routes>
            </Suspense>
        </Router>
    </StrictMode>
);