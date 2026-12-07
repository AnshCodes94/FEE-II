import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";
import { useAuthStore } from "./UseAuthStore";
import { toast } from "react-toastify";

export default function Students() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const displayName = user?.user_metadata?.name ?? user?.email ?? "";

  const { students, getRecords, deleteRecord, clearRecords } = useStudentStore();

  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [sorted, setSorted] = useState(false);
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const perPage = 5;

  useEffect(() => {
    getRecords();
  }, [getRecords]);

  async function handleLogout() {
    const result = await signOut();
    if (result.success) {
      clearRecords();
      toast.success("Signed Out successfully!");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    const result = await deleteRecord(deleteId);
    if (result.success) {
      toast.success("Record deleted successfully!");
    } else {
      toast.error(result.message);
    }
    setDeleteId(null);
  }

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayed = sorted
    ? [...filtered].sort((a, b) => (sortAsc ? a.marks - b.marks : b.marks - a.marks))
    : filtered;

  const totalPages = Math.max(1, Math.ceil(displayed.length / perPage));
  const start = (page - 1) * perPage;
  const paginated = displayed.slice(start, start + perPage);

  function handleSort() {
    setSorted(true);
    setSortAsc(!sortAsc);
  }

  return (
    <div className="hf bg20">
      <nav className="bg50 fxc jsb p3">
        <div>LOGO</div>
        <div className="fxc">
          <span>{displayName}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <div className="p2">
        <div className="mt2 p3 bg70" style={{ width: "820px" }}>
          <div className="fxc jsb mb2">
            <h3>Student Examination Results</h3>
            <input
              type="text"
              placeholder="search name"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w15 br3 px2"
            />
            <button className="bg50" onClick={() => navigate("/add")}>
              Add Record
            </button>
          </div>
          {paginated.length === 0 ? (
            <p>No student records found.</p>
          ) : (
            <>
              <div
                className="fx p2 b1 br2 bg72"
                style={{ textAlign: "left", color: "skyblue", alignItems: "center" }}
              >
                <span className="sp5">#</span>
                <span>Section</span>
                <span>ID</span>
                <span className="sp15">Name</span>
                <span className="fxc" style={{ justifyContent: "flex-start" }}>
                  Marks
                  <button className="bg40 btn1" onClick={handleSort}>
                    sort
                  </button>
                </span>
                <span className="sp15">Actions</span>
              </div>
              {paginated.map((student, index) => (
                <div
                  key={student.id}
                  className="fx p2 bg71 mt1"
                  style={{ textAlign: "left", alignItems: "center" }}
                >
                  <span className="sp5">{start + index + 1}</span>
                  <span>{student.section}</span>
                  <span>{student.roll_number}</span>
                  <span className="sp15">{student.name}</span>
                  <span>{student.marks}</span>
                  <span className="sp15">
                    <button
                      className="bg50 btn1 mr1"
                      onClick={() => navigate(`/update/${student.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg31 btn1"
                      onClick={() => setDeleteId(student.id)}
                    >
                      Delete
                    </button>
                  </span>
                </div>
              ))}
              <div className="fxc mt2">
                <p>
                  Page {page} of {totalPages}
                </p>
                <button
                  className="bg71 btn1"
                  style={{ color: "white" }}
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Prev
                </button>
                <button
                  className="bg71 btn1"
                  style={{ color: "white" }}
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {deleteId !== null && (
        <div
          className="hf fxc"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            zIndex: 1000,
          }}
        >
          <div className="bg70 p4 br2 b1 sh1 fyc w25">
            <h3 className="clr1 mb1">Are you sure?</h3>
            <p className="mb2" style={{ color: "#f1f1f1" }}>
              You want to delete this record?
            </p>
            <div className="fx">
              <button className="bg31" onClick={confirmDelete}>
                Yes, Delete
              </button>
              <button className="bg50" onClick={() => setDeleteId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}