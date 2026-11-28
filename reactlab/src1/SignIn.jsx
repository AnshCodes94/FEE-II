import { useState } from "react";
import { useAuthStore } from "./UseAuthStore";
import { useNavigate, Link } from "react-router-dom";
// import { IoCaretBackCircleSharp } from "react-icons/io5";
import { toast } from "react-toastify";

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signIn = useAuthStore((s) => s.signIn);

  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      toast.error("Email and password are required");
      return;
    }

    const result = await signIn(trimmedEmail, password);
    if (result.success) {
      toast.success("Signed in successfully!");
      navigate("/students");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="hf fxc bg71">
      <form onSubmit={handleSignIn} className="fy bg70 w15 p3 br2 b1 sh1">
        <h2 className="mb2 clr2">Login</h2>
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
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg71"
        />
        <button type="submit" className="mt1 bg41 w100">
          Login
        </button>
        <div className="clr2 mb2">
          Not Registered:
          <Link to="/signup" className="mt2">
            SignUp
          </Link>
        </div>
      </form>
    </div>
  );
}