function Sidebar({ activePage, setActivePage, onLogout }) {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h4 className="mb-4">
        <i className="bi bi-person-workspace me-2"></i>
        Employee System
      </h4>

      <hr />

      <button
        className={`btn w-100 text-start mb-2 ${
          activePage === "dashboard"
            ? "btn-primary"
            : "btn-dark"
        }`}
        onClick={() => setActivePage("dashboard")}
      >
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
      </button>

      <button
        className={`btn w-100 text-start mb-2 ${
          activePage === "attendance"
            ? "btn-primary"
            : "btn-dark"
        }`}
        onClick={() => setActivePage("attendance")}
      >
        <i className="bi bi-clock me-2"></i>
        Attendance
      </button>

      <button
        className={`btn w-100 text-start mb-2 ${
          activePage === "dailyWork"
            ? "btn-primary"
            : "btn-dark"
        }`}
        onClick={() => setActivePage("dailyWork")}
      >
        <i className="bi bi-list-task me-2"></i>
        Daily Work
      </button>

      <button
        className={`btn w-100 text-start mb-2 ${
          activePage === "history"
            ? "btn-primary"
            : "btn-dark"
        }`}
        onClick={() => setActivePage("history")}
      >
        <i className="bi bi-clock-history me-2"></i>
        Work History
      </button>
      <button
  className={`btn w-100 text-start mb-2 ${
    activePage === "profile"
      ? "btn-primary"
      : "btn-dark"
  }`}
  onClick={() => setActivePage("profile")}
>
  <i className="bi bi-person-circle me-2"></i>
  My Profile
</button>

      <div className="mt-5">
        <button
          className="btn btn-danger w-100"
          onClick={onLogout}
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;