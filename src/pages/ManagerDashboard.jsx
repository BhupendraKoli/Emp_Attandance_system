import { useEffect, useState } from "react";

function ManagerDashboard({ onLogout }) {

  // =====================================================
  // EMPLOYEES
  // =====================================================

  const [employees, setEmployees] = useState([]);


  // =====================================================
  // ACTIVE PAGE
  // =====================================================

  const [activePage, setActivePage] =
    useState("dashboard");


  // =====================================================
  // SEARCH
  // =====================================================

  const [search, setSearch] =
    useState("");


  // =====================================================
  // SELECTED DATE
  // =====================================================

  const [attendanceDate, setAttendanceDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );


  const [workDate, setWorkDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );


  // =====================================================
  // ATTENDANCE
  // =====================================================

  const [attendanceRecords, setAttendanceRecords] =
    useState([]);


  // =====================================================
  // DAILY WORK
  // =====================================================

  const [dailyWorkRecords, setDailyWorkRecords] =
    useState([]);


  // =====================================================
  // LOAD EMPLOYEES
  // =====================================================

  useEffect(() => {

    loadEmployees();

  }, []);


  const loadEmployees = () => {

    const saved =
      localStorage.getItem(
        "employees"
      );


    if (saved) {

      try {

        setEmployees(
          JSON.parse(saved)
        );

      } catch (error) {

        console.error(
          "Employee data error:",
          error
        );

      }

    }

  };


  // =====================================================
  // LOAD ATTENDANCE
  // =====================================================

  const loadAttendance = () => {

    const records = [];


    employees.forEach(
      (employee) => {

        const key =
          `attendance_${employee.employeeId}_${attendanceDate}`;


        const saved =
          localStorage.getItem(key);


        if (saved) {

          try {

            const attendance =
              JSON.parse(saved);


            records.push({

              employeeId:
                employee.employeeId,

              name:
                employee.name,

              department:
                employee.department,

              designation:
                employee.designation,

              date:
                attendanceDate,

              checkInTime:
                attendance.checkInTime,

              checkOutTime:
                attendance.checkOutTime,

              workingSeconds:
                attendance.workingSeconds ||
                0,

              status:
                attendance.status,

            });

          } catch (error) {

            console.error(
              "Attendance error:",
              error
            );

          }

        } else {

          records.push({

            employeeId:
              employee.employeeId,

            name:
              employee.name,

            department:
              employee.department,

            designation:
              employee.designation,

            date:
              attendanceDate,

            checkInTime:
              null,

            checkOutTime:
              null,

            workingSeconds:
              0,

            status:
              "Not Checked In",

          });

        }

      }
    );


    setAttendanceRecords(
      records
    );

  };


  // =====================================================
  // LOAD DAILY WORK
  // =====================================================

  const loadDailyWork = () => {

    const records = [];


    employees.forEach(
      (employee) => {

        const key =
          `dailyWork_${employee.employeeId}_${workDate}`;


        const saved =
          localStorage.getItem(key);


        if (saved) {

          try {

            const reports =
              JSON.parse(saved);


            reports.forEach(
              (report) => {

                records.push({

                  ...report,

                  employeeId:
                    employee.employeeId,

                  employeeName:
                    employee.name,

                  department:
                    employee.department,

                  designation:
                    employee.designation,

                  date:
                    workDate,

                });

              }
            );

          } catch (error) {

            console.error(
              "Daily work error:",
              error
            );

          }

        }

      }
    );


    setDailyWorkRecords(
      records
    );

  };


  // =====================================================
  // LOAD WHEN PAGE / DATE CHANGES
  // =====================================================

  useEffect(() => {

    if (
      employees.length === 0
    ) {

      return;

    }


    if (
      activePage ===
      "attendance"
    ) {

      loadAttendance();

    }


    if (
      activePage ===
      "dailyWork"
    ) {

      loadDailyWork();

    }

  }, [
    activePage,
    attendanceDate,
    workDate,
    employees,
  ]);


  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (date) => {

    if (!date) {

      return "-";

    }


    return new Date(date)
      .toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );

  };


  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {

    if (!date) {

      return "-";

    }


    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );

  };


  // =====================================================
  // FORMAT WORKING TIME
  // =====================================================

  const formatWorkingTime = (
    seconds
  ) => {

    if (!seconds) {

      return "0h 0m";

    }


    const hours =
      Math.floor(
        seconds / 3600
      );


    const minutes =
      Math.floor(
        (seconds % 3600) / 60
      );


    return `${hours}h ${minutes}m`;

  };


  // =====================================================
  // FILTER EMPLOYEES
  // =====================================================

  const filteredEmployees =
    employees.filter(
      (employee) => {

        const text =
          search.toLowerCase();


        return (

          employee.name
            .toLowerCase()
            .includes(text)

          ||

          employee.employeeId
            .toLowerCase()
            .includes(text)

          ||

          employee.department
            .toLowerCase()
            .includes(text)

        );

      }
    );


  // =====================================================
  // TEAM SUMMARY
  // =====================================================

  const totalEmployees =
    employees.length;


  const activeEmployees =
    employees.filter(
      (employee) =>
        employee.status ===
        "Active"
    ).length;


  const presentEmployees =
    attendanceRecords.filter(
      (record) =>
        record.status ===
        "Working" ||
        record.status ===
        "Checked Out"
    ).length;


  const workingEmployees =
    attendanceRecords.filter(
      (record) =>
        record.status ===
        "Working"
    ).length;


  // =====================================================
  // MAIN UI
  // =====================================================

  return (

    <div className="d-flex min-vh-100 manager-app">
      <style>{`
        .manager-app {
          --manager-primary: #2563eb;
          --manager-primary-dark: #1d4ed8;
          --manager-bg: #f5f7fb;
          --manager-card: #ffffff;
          --manager-text: #172033;
          --manager-muted: #6b7280;
        }

        .manager-sidebar {
          width: 270px;
          min-height: 100vh;
          background: linear-gradient(180deg, #111827 0%, #172554 100%);
          box-shadow: 8px 0 30px rgba(15, 23, 42, .12);
        }

        .manager-brand {
          padding: 8px 6px 20px;
          border-bottom: 1px solid rgba(255,255,255,.10);
          margin-bottom: 18px;
        }

        .manager-brand-icon {
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: rgba(255,255,255,.12);
          margin-right: 10px;
        }

        .manager-user-box {
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 14px;
          padding: 13px;
          margin-bottom: 18px;
        }

        .manager-nav-btn {
          border: 0 !important;
          border-radius: 11px !important;
          padding: 11px 13px !important;
          color: #dbeafe !important;
          transition: all .2s ease;
        }

        .manager-nav-btn:hover {
          background: rgba(255,255,255,.10) !important;
          transform: translateX(2px);
        }

        .manager-nav-btn.active {
          background: linear-gradient(90deg, #2563eb, #3b82f6) !important;
          color: #fff !important;
          box-shadow: 0 8px 20px rgba(37,99,235,.25);
        }

        .manager-content {
          background: var(--manager-bg);
          min-height: 100vh;
        }

        .manager-topbar {
          background: rgba(255,255,255,.92);
          border: 1px solid #e8ecf3;
          border-radius: 16px;
          padding: 18px 20px;
          box-shadow: 0 4px 18px rgba(15,23,42,.05);
        }

        .manager-card {
          border: 1px solid #e8ecf3 !important;
          border-radius: 16px !important;
          box-shadow: 0 5px 22px rgba(15,23,42,.06) !important;
          transition: transform .2s ease, box-shadow .2s ease;
          overflow: hidden;
        }

        .manager-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(15,23,42,.09) !important;
        }

        .manager-stat-card {
          position: relative;
          min-height: 138px;
        }

        .manager-stat-icon {
          width: 48px;
          height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #eff6ff;
        }

        .manager-section-title {
          color: var(--manager-text);
          letter-spacing: -.2px;
        }

        .manager-table thead th {
          background: #f8fafc;
          color: #64748b;
          font-size: .78rem;
          text-transform: uppercase;
          letter-spacing: .04em;
          border-bottom: 1px solid #e5e7eb;
          white-space: nowrap;
        }

        .manager-table tbody tr {
          transition: background .15s ease;
        }

        .manager-table tbody tr:hover {
          background: #f8fbff;
        }

        .manager-table td {
          border-color: #eef1f5;
        }

        .manager-control {
          border-radius: 10px !important;
          border-color: #dbe1ea !important;
          min-height: 44px;
        }

        .manager-control:focus {
          border-color: #60a5fa !important;
          box-shadow: 0 0 0 .2rem rgba(37,99,235,.10) !important;
        }

        .manager-action {
          border-radius: 10px !important;
          font-weight: 600 !important;
        }

        .manager-empty {
          padding: 55px 20px;
          color: #64748b;
        }

        .manager-empty-icon {
          width: 70px;
          height: 70px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #f1f5f9;
          color: #94a3b8;
        }

        @media (max-width: 900px) {
          .manager-sidebar {
            width: 220px !important;
          }
        }

        @media (max-width: 768px) {
          .manager-sidebar {
            width: 100% !important;
            min-height: auto !important;
          }

          .manager-app {
            flex-direction: column !important;
          }

          .manager-content {
            min-height: auto;
          }
        }
      `}</style>



      {/* ================================================= */}
      {/* SIDEBAR */}
      {/* ================================================= */}

      <div
        className="text-white p-3 manager-sidebar"
        style={{
          width: "250px",
          minHeight: "100vh",
        }}
      >

        <div className="manager-brand d-flex align-items-center"><span className="manager-brand-icon"><i className="bi bi-person-gear fs-5"></i></span><div><h5 className="mb-0 fw-bold">Manager Panel</h5><small className="text-white-50">Team Management</small></div></div><div className="d-none">

          </div>


        <div className="manager-user-box">
          <div className="d-flex align-items-center gap-2">
            <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
                 style={{width:"38px",height:"38px"}}>
              <i className="bi bi-person-fill text-white"></i>
            </div>
            <div>
              <div className="fw-semibold">Manager</div>
              <small className="text-white-50">Team access</small>
            </div>
          </div>
        </div>

        <hr className="border-secondary opacity-25" />


        {/* DASHBOARD */}

        <button
          className={`btn w-100 text-start mb-2 manager-nav-btn ${
            activePage ===
            "dashboard"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "dashboard"
            )
          }
        >

          <i className="bi bi-speedometer2 me-2"></i>

          Dashboard

        </button>


        {/* TEAM */}

        <button
          className={`btn w-100 text-start mb-2 manager-nav-btn ${
            activePage ===
            "team"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "team"
            )
          }
        >

          <i className="bi bi-people me-2"></i>

          My Team

        </button>


        {/* ATTENDANCE */}

        <button
          className={`btn w-100 text-start mb-2 manager-nav-btn ${
            activePage ===
            "attendance"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "attendance"
            )
          }
        >

          <i className="bi bi-calendar-check me-2"></i>

          Attendance

        </button>


        {/* DAILY WORK */}

        <button
          className={`btn w-100 text-start mb-2 manager-nav-btn ${
            activePage ===
            "dailyWork"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "dailyWork"
            )
          }
        >

          <i className="bi bi-journal-text me-2"></i>

          Daily Work

        </button>


        {/* LOGOUT */}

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


      {/* ================================================= */}
      {/* MAIN CONTENT */}
      {/* ================================================= */}

      <div className="flex-grow-1 p-4 manager-content">


        {/* HEADER */}

        <div className="manager-topbar mb-4 d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <div>
          <h2 className="fw-bold manager-section-title mb-1">

            Manager Dashboard

          </h2>

          <p className="text-muted">

            Monitor your team attendance and daily work.
          </p>
          </div>
          <div className="d-flex align-items-center gap-2 text-muted small">
            <i className="bi bi-shield-check text-primary"></i>
            Manager workspace
          </div>
        </div>


        {/* ================================================= */}
        {/* DASHBOARD */}
        {/* ================================================= */}

        {activePage ===
          "dashboard" && (

          <div>


            <div className="row g-3 mb-4">


              {/* TOTAL */}

              <div className="col-md-3">

                <div className="card manager-card manager-stat-card">

                  <div className="card-body">

                    <p className="text-muted mb-1">

                      Total Employees

                    </p>

                    <h2 className="fw-bold">

                      {totalEmployees}

                    </h2>

                    <span className="manager-stat-icon"><i className="bi bi-people fs-4 text-primary"></i></span>

                  </div>

                </div>

              </div>


              {/* ACTIVE */}

              <div className="col-md-3">

                <div className="card manager-card manager-stat-card">

                  <div className="card-body">

                    <p className="text-muted mb-1">

                      Active Employees

                    </p>

                    <h2 className="fw-bold text-success">

                      {activeEmployees}

                    </h2>

                    <span className="manager-stat-icon"><i className="bi bi-person-check fs-4 text-success"></i></span>

                  </div>

                </div>

              </div>


              {/* PRESENT */}

              <div className="col-md-3">

                <div className="card manager-card manager-stat-card">

                  <div className="card-body">

                    <p className="text-muted mb-1">

                      Present Today

                    </p>

                    <h2 className="fw-bold text-info">

                      {presentEmployees}

                    </h2>

                    <span className="manager-stat-icon"><i className="bi bi-calendar-check fs-4 text-info"></i></span>

                  </div>

                </div>

              </div>


              {/* WORKING */}

              <div className="col-md-3">

                <div className="card manager-card manager-stat-card">

                  <div className="card-body">

                    <p className="text-muted mb-1">

                      Currently Working

                    </p>

                    <h2 className="fw-bold text-warning">

                      {workingEmployees}

                    </h2>

                    <span className="manager-stat-icon"><i className="bi bi-clock fs-4 text-warning"></i></span>

                  </div>

                </div>

              </div>

            </div>


            {/* QUICK ACTIONS */}

            <div className="card manager-card">

              <div className="card-body">

                <h5 className="fw-bold mb-4">

                  Quick Actions

                </h5>


                <div className="d-flex gap-2 flex-wrap">

                  <button
                    className="btn btn-primary manager-action"
                    onClick={() =>
                      setActivePage(
                        "team"
                      )
                    }
                  >

                    <i className="bi bi-people me-2"></i>

                    View My Team

                  </button>


                  <button
                    className="btn btn-success manager-action"
                    onClick={() =>
                      setActivePage(
                        "attendance"
                      )
                    }
                  >

                    <i className="bi bi-calendar-check me-2"></i>

                    View Attendance

                  </button>


                  <button
                    className="btn btn-warning manager-action"
                    onClick={() =>
                      setActivePage(
                        "dailyWork"
                      )
                    }
                  >

                    <i className="bi bi-journal-text me-2"></i>

                    View Daily Work

                  </button>

                </div>

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* MY TEAM */}
        {/* ================================================= */}

        {activePage ===
          "team" && (

          <div className="card manager-card">

            <div className="card-body">


              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold">

                    <i className="bi bi-people me-2"></i>

                    My Team

                  </h4>

                  <p className="text-muted mb-0">

                    View your team members.

                  </p>

                </div>

              </div>


              {/* SEARCH */}

              <input
                type="text"
                className="form-control manager-control mb-4"
                placeholder="Search employee..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />


              {/* TABLE */}

              <div className="table-responsive">

                <table className="table table-hover align-middle manager-table">

                  <thead>

                    <tr>

                      <th>
                        Employee ID
                      </th>

                      <th>
                        Name
                      </th>

                      <th>
                        Department
                      </th>

                      <th>
                        Designation
                      </th>

                      <th>
                        Status
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredEmployees.map(
                      (employee) => (

                        <tr
                          key={
                            employee.id
                          }
                        >

                          <td>

                            {employee.employeeId}

                          </td>


                          <td className="fw-semibold">

                            {employee.name}

                          </td>


                          <td>

                            {employee.department}

                          </td>


                          <td>

                            {employee.designation}

                          </td>


                          <td>

                            <span
                              className={`badge ${
                                employee.status ===
                                "Active"
                                  ? "bg-success"
                                  : "bg-danger"
                              }`}
                            >

                              {employee.status}

                            </span>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* ATTENDANCE */}
        {/* ================================================= */}

        {activePage ===
          "attendance" && (

          <div className="card manager-card">

            <div className="card-body">


              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold">

                    <i className="bi bi-calendar-check me-2"></i>

                    Team Attendance

                  </h4>

                  <p className="text-muted mb-0">

                    View your team's attendance.

                  </p>

                </div>


                <button
                  className="btn btn-outline-primary manager-action"
                  onClick={
                    loadAttendance
                  }
                >

                  <i className="bi bi-arrow-clockwise me-2"></i>

                  Refresh

                </button>

              </div>


              {/* DATE */}

              <div className="row mb-4">

                <div className="col-md-4">

                  <label className="form-label fw-semibold">

                    Select Date

                  </label>

                  <input
                    type="date"
                    className="form-control manager-control"
                    value={
                      attendanceDate
                    }
                    onChange={(e) =>
                      setAttendanceDate(
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>


              {/* TABLE */}

              <div className="table-responsive">

                <table className="table table-hover align-middle manager-table">

                  <thead>

                    <tr>

                      <th>
                        Employee
                      </th>

                      <th>
                        ID
                      </th>

                      <th>
                        Department
                      </th>

                      <th>
                        Check In
                      </th>

                      <th>
                        Check Out
                      </th>

                      <th>
                        Working Time
                      </th>

                      <th>
                        Status
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {attendanceRecords.map(
                      (record) => (

                        <tr
                          key={
                            record.employeeId
                          }
                        >

                          <td className="fw-semibold">

                            {record.name}

                          </td>


                          <td>

                            {record.employeeId}

                          </td>


                          <td>

                            {record.department}

                          </td>


                          <td>

                            {formatTime(
                              record.checkInTime
                            )}

                          </td>


                          <td>

                            {formatTime(
                              record.checkOutTime
                            )}

                          </td>


                          <td>

                            {formatWorkingTime(
                              record.workingSeconds
                            )}

                          </td>


                          <td>

                            <span
                              className={`badge ${
                                record.status ===
                                "Checked Out"
                                  ? "bg-success"
                                  : record.status ===
                                    "Working"
                                  ? "bg-warning text-dark"
                                  : "bg-secondary"
                              }`}
                            >

                              {record.status}

                            </span>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* DAILY WORK */}
        {/* ================================================= */}

        {activePage ===
          "dailyWork" && (

          <div className="card manager-card">

            <div className="card-body">


              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold">

                    <i className="bi bi-journal-text me-2"></i>

                    Team Daily Work

                  </h4>

                  <p className="text-muted mb-0">

                    See what your employees worked on.

                  </p>

                </div>


                <button
                  className="btn btn-outline-primary manager-action"
                  onClick={
                    loadDailyWork
                  }
                >

                  <i className="bi bi-arrow-clockwise me-2"></i>

                  Refresh

                </button>

              </div>


              {/* DATE */}

              <div className="row mb-4">

                <div className="col-md-4">

                  <label className="form-label fw-semibold">

                    Select Date

                  </label>

                  <input
                    type="date"
                    className="form-control manager-control"
                    value={
                      workDate
                    }
                    onChange={(e) =>
                      setWorkDate(
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>


              {/* REPORT COUNT */}

              <div className="alert alert-info">

                <i className="bi bi-info-circle me-2"></i>

                Total reports:

                {" "}

                <strong>

                  {dailyWorkRecords.length}

                </strong>

              </div>


              {/* REPORT TABLE */}

              {dailyWorkRecords.length ===
              0 ? (

                <div className="text-center manager-empty">
                  <div className="manager-empty-icon mx-auto mb-3"><i className="bi bi-journal-x fs-2"></i></div>

                  <p className="text-muted mt-3">

                    No daily work reports found.

                  </p>

                </div>

              ) : (

                <div className="table-responsive">

                  <table className="table table-hover align-middle manager-table">

                    <thead>

                      <tr>

                        <th>
                          Employee
                        </th>

                        <th>
                          ID
                        </th>

                        <th>
                          Department
                        </th>

                        <th>
                          Time
                        </th>

                        <th>
                          Hours
                        </th>

                        <th>
                          Work
                        </th>

                        <th>
                          Status
                        </th>

                      </tr>

                    </thead>


                    <tbody>

                      {dailyWorkRecords.map(
                        (report) => (

                          <tr
                            key={
                              report.id
                            }
                          >

                            <td className="fw-semibold">

                              {report.employeeName}

                            </td>


                            <td>

                              {report.employeeId}

                            </td>


                            <td>

                              {report.department}

                            </td>


                            <td>

                              {report.startTime}

                              {" - "}

                              {report.endTime}

                            </td>


                            <td>

                              {report.hoursWorked}

                              {" hrs"}

                            </td>


                            <td
                              style={{
                                minWidth:
                                  "300px",
                              }}
                            >

                              {report.description}

                            </td>


                            <td>

                              <span
                                className={`badge ${
                                  report.status ===
                                  "Completed"
                                    ? "bg-success"
                                    : report.status ===
                                      "In Progress"
                                    ? "bg-warning text-dark"
                                    : "bg-secondary"
                                }`}
                              >

                                {report.status}

                              </span>

                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              )}

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default ManagerDashboard;