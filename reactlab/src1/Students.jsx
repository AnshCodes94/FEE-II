import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./UseAuthStore";
import { toast } from "react-toastify";

export default function Students() {
  const user = useAuthStore((s) => s.user);
  const displayName = user?.user_metadata?.name ?? user?.email ?? "";

  const logout = useAuthStore((s) => s.signOut);
  const clearRecords = useStudentStore((s) => s.clearRecords);
  const navigate = useNavigate();
  async function handleLogout() {
    const result = await logout();
    if (result.success) {
      clearRecords();
      toast.success("Signed Out successfully!");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  }
  return (
    <div className="hf fy">
      <header className="h5 bg50 fxc jsb p2">
        <div>Logo</div>
        <div className="fxc jsb">
          {displayName}
          <button onClick={handleLogout}> Logout</button>
        </div>
      </header>
      <section className="p2">
        <h3>Students Exam Result</h3>
      </section>
    </div>
  );
}