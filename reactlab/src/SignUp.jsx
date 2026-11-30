import { useState } from "react";
import { useAuthStore } from "./UseAuthStore";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const signUp = useAuthStore((store) => store.signUp);

  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password || !password2) {
      toast.error("All fields are required");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password.includes(" ")) {
      toast.error("Password cannot contain spaces");
      return;
    }
    if (password !== password2) {
      toast.error("Passwords do not match");
      return;
    }
    const result = await signUp(name, email, password);
    if (result.success) {
      toast.success("Account created! Please check your email.");
      navigate("/signin");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="hf fxc bg71">
      <form
        onSubmit={handleSignUp}
        className="fy w20 bg70 p4 br2 b1 sh1"
        noValidate
      >
        <h2 className="mb2 clr2">SignUp</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg71"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg71"
        />
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg71"
        />
        <input
          type="password"
          placeholder="Confirm Password "
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          required
          className="bg71"
        />
        <button type="submit" className="mt1 bg40 w100">
          SignUp
        </button>
        <div className="fss mb1 clr2">
          Already Have an Account ?
          <Link to="/signin" className="mt2">
            SignIn
          </Link>
        </div>
      </form>
    </div>
  );
}