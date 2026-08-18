import { useEffect, useState } from "react";
import Reports from "./Reports";
function AdminDashboard({ onLogout }) {

  // =====================================================
  // EMPLOYEES
  // =====================================================

  const [employees, setEmployees] = useState(() => {

    const saved = localStorage.getItem("employees");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      {
        id: 1,
        employeeId: "EMP001",
        name: "Rahul Patil",
        email: "employee@demo.com",
        password: "employee123",
        department: "Sales",
        designation: "Sales Executive",
        role: "Employee",
        status: "Active",
      },
      {
        id: 2,
        employeeId: "EMP002",
        name: "Priya Sharma",
        email: "priya@demo.com",
        password: "priya123",
        department: "HR",
        designation: "HR Executive",
        role: "Employee",
        status: "Active",
      },
    ];
  });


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
  // ADD EMPLOYEE
  // =====================================================

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [newEmployee, setNewEmployee] =
    useState({
      name: "",
      email: "",
      password: "",
      department: "Sales",
      designation: "",
      role: "Employee",
    });


  // =====================================================
  // EDIT EMPLOYEE
  // =====================================================

  const [showEditForm, setShowEditForm] =
    useState(false);

  const [editingEmployee, setEditingEmployee] =
    useState(null);


  // =====================================================
  // ATTENDANCE FILTER
  // =====================================================

  const [attendanceDate, setAttendanceDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );


  // =====================================================
  // DAILY WORK FILTER
  // =====================================================

  const [workDate, setWorkDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );


  // =====================================================
  // DEPARTMENTS
  // =====================================================

  const departments = [
    "Sales",
    "HR",
    "IT",
    "Accounts",
    "Production",
  ];


  // =====================================================
  // SAVE EMPLOYEES
  // =====================================================

  const saveEmployees = (data) => {

    setEmployees(data);

    localStorage.setItem(
      "employees",
      JSON.stringify(data)
    );

  };


  // =====================================================
  // ADD EMPLOYEE
  // =====================================================

  // =====================================================
// ADD EMPLOYEE
// =====================================================

const addEmployee = (e) => {

  e.preventDefault();

  // CHECK REQUIRED FIELDS
  if (
    !newEmployee.name ||
    !newEmployee.email ||
    !newEmployee.password ||
    !newEmployee.designation
  ) {

    alert("Please fill all required fields.");

    return;
  }


  // CHECK EMAIL
  const emailExists =
    employees.some(
      (employee) =>
        employee.email.toLowerCase() ===
        newEmployee.email.toLowerCase()
    );


  if (emailExists) {

    alert(
      "An employee with this email already exists."
    );

    return;
  }


  // =====================================================
  // GENERATE NEW EMPLOYEE ID
  // =====================================================

  // =====================================================
// GENERATE NEXT EMPLOYEE ID
// =====================================================

const employeeNumbers =
  employees
    .filter(
      (employee) =>
        employee.employeeId &&
        employee.employeeId.startsWith("EMP")
    )
    .map(
      (employee) =>
        parseInt(
          employee.employeeId.replace("EMP", "")
        )
    )
    .filter(
      (number) =>
        !isNaN(number)
    );


const highestId =
  employeeNumbers.length > 0
    ? Math.max(...employeeNumbers)
    : 0;


const newEmployeeId =
  "EMP" +
  String(
    highestId + 1
  ).padStart(3, "0");

  // =====================================================
  // CREATE EMPLOYEE
  // =====================================================

  const employee = {

    id: Date.now(),

    employeeId:
      newEmployeeId,

    name:
      newEmployee.name,

    email:
      newEmployee.email,

    password:
      newEmployee.password,

    department:
      newEmployee.department,

    designation:
      newEmployee.designation,

    role:
      "Employee",

    status:
      "Active",

  };


  // =====================================================
  // SAVE EMPLOYEE
  // =====================================================

  const updatedEmployees = [
    ...employees,
    employee,
  ];


  saveEmployees(
    updatedEmployees
  );


  // =====================================================
  // RESET FORM
  // =====================================================

  setNewEmployee({

    name: "",

    email: "",

    password: "",

    department: "Sales",

    designation: "",

    role: "Employee",

  });


  // CLOSE MODAL

  setShowAddForm(false);


  // SUCCESS MESSAGE

  alert(
    `Employee added successfully!\n\nEmployee ID: ${newEmployeeId}`
  );

};
  // =====================================================
  // EDIT EMPLOYEE
  // =====================================================

  const openEditForm = (employee) => {

    setEditingEmployee({
      ...employee,
    });

    setShowEditForm(true);

  };


  // =====================================================
  // UPDATE EMPLOYEE
  // =====================================================

  const updateEmployee = (e) => {

    e.preventDefault();

    if (!editingEmployee) {
      return;
    }


    const updatedEmployees =
      employees.map(
        (employee) => {

          if (
            employee.id ===
            editingEmployee.id
          ) {

            return {
              ...editingEmployee,
            };

          }

          return employee;

        }
      );


    saveEmployees(
      updatedEmployees
    );


    setShowEditForm(false);

    setEditingEmployee(null);


    alert(
      "Employee updated successfully!"
    );

  };


  // =====================================================
  // TOGGLE STATUS
  // =====================================================

  const toggleStatus = (id) => {

    const updatedEmployees =
      employees.map(
        (employee) => {

          if (
            employee.id === id
          ) {

            return {

              ...employee,

              status:
                employee.status ===
                "Active"
                  ? "Inactive"
                  : "Active",

            };

          }

          return employee;

        }
      );


    saveEmployees(
      updatedEmployees
    );

  };


  // =====================================================
  // DELETE EMPLOYEE
  // =====================================================

  const deleteEmployee = (id) => {

    const employee =
      employees.find(
        (item) =>
          item.id === id
      );


    if (!employee) {
      return;
    }


    const confirmDelete =
      window.confirm(
        `Delete ${employee.name}?`
      );


    if (!confirmDelete) {
      return;
    }


    const updatedEmployees =
      employees.filter(
        (item) =>
          item.id !== id
      );


    saveEmployees(
      updatedEmployees
    );

  };


  // =====================================================
  // FILTER EMPLOYEES
  // =====================================================

const filteredEmployees =
  employees.filter(
    (employee) => {

      // SHOW ONLY EMPLOYEES
      if (employee.role !== "Employee") {
        return false;
      }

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

        employee.email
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
  // EMPLOYEE COUNTS
  // =====================================================

  const activeEmployees =
    employees.filter(
      (employee) =>
        employee.status ===
        "Active"
    ).length;


  const inactiveEmployees =
    employees.filter(
      (employee) =>
        employee.status ===
        "Inactive"
    ).length;


  // =====================================================
  // ATTENDANCE DATA
  // =====================================================

  const [attendanceRecords, setAttendanceRecords] =
    useState([]);


  // =====================================================
  // DAILY WORK DATA
  // =====================================================

  const [dailyWorkRecords, setDailyWorkRecords] =
    useState([]);

// =====================================================
// LEAVE MANAGEMENT
// =====================================================

const [leaveRequests, setLeaveRequests] = useState(() => {

  const saved = localStorage.getItem("leaveRequests");

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return [];
    }
  }

  return [];
});


const [leaveSearch, setLeaveSearch] = useState("");

const [leaveStatusFilter, setLeaveStatusFilter] =
  useState("All");

  const updateLeaveStatus = (leaveId, status) => {
    const updated = leaveRequests.map((request) =>
      request.id === leaveId ? { ...request, status, reviewedAt: new Date().toISOString() } : request
    );
    setLeaveRequests(updated);
    localStorage.setItem("leaveRequests", JSON.stringify(updated));
  };

  const deleteLeaveRequest = (leaveId) => {
    if (!window.confirm("Delete this leave request?")) return;
    const updated = leaveRequests.filter((request) => request.id !== leaveId);
    setLeaveRequests(updated);
    localStorage.setItem("leaveRequests", JSON.stringify(updated));
  };

  const filteredLeaveRequests = leaveRequests.filter((request) => {
    const text = leaveSearch.toLowerCase();
    const employeeText = `${request.employeeName || request.name || ""} ${request.employeeId || ""} ${request.department || ""} ${request.leaveType || request.type || ""}`.toLowerCase();
    return employeeText.includes(text) && (leaveStatusFilter === "All" || (request.status || "Pending") === leaveStatusFilter);
  });

  const pendingLeaves = leaveRequests.filter((r) => (r.status || "Pending") === "Pending").length;
  const approvedLeaves = leaveRequests.filter((r) => r.status === "Approved").length;
  const rejectedLeaves = leaveRequests.filter((r) => r.status === "Rejected").length;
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
  // LOAD DATA WHEN PAGE / DATE CHANGES
  // =====================================================

  useEffect(() => {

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
  // DASHBOARD ATTENDANCE SUMMARY
  // =====================================================

  const presentToday =
    attendanceRecords.filter(
      (record) =>
        record.status ===
        "Checked Out" ||
        record.status ===
        "Working"
    ).length;


  const workingToday =
    attendanceRecords.filter(
      (record) =>
        record.status ===
        "Working"
    ).length;


  // =====================================================
  // MAIN UI
  // =====================================================

  return (

    <div className="admin-shell d-flex min-vh-100">

      <style>{`
        .admin-shell { background: #f5f7fb; color: #172033; }
        .admin-sidebar { width: 270px; min-height: 100vh; position: sticky; top: 0; align-self: flex-start; background: linear-gradient(180deg,#111827 0%,#172554 100%); box-shadow: 8px 0 30px rgba(15,23,42,.12); }
        .admin-brand { padding: 10px 6px 18px; }
        .admin-brand-icon { width: 44px; height: 44px; display:inline-flex; align-items:center; justify-content:center; border-radius:14px; background: rgba(255,255,255,.12); }
        .admin-user { background: rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.08); border-radius:16px; padding:14px; }
        .admin-nav-btn { border: 0 !important; border-radius: 12px !important; color: #cbd5e1 !important; background: transparent !important; padding: 11px 13px !important; transition: all .2s ease; }
        .admin-nav-btn:hover { background: rgba(255,255,255,.09) !important; color:#fff !important; transform: translateX(2px); }
        .admin-nav-btn.active { background: linear-gradient(90deg,#2563eb,#3b82f6) !important; color:#fff !important; box-shadow: 0 8px 20px rgba(37,99,235,.25); }
        .admin-content { min-width: 0; }
        .admin-topbar { background: rgba(255,255,255,.88); border:1px solid #e7ebf2; border-radius:18px; padding:18px 22px; box-shadow:0 8px 25px rgba(15,23,42,.05); }
        .admin-page-title { letter-spacing:-.02em; }
        .admin-stat-card, .admin-panel, .admin-shell .card { border-radius:18px !important; border:1px solid #e8edf5 !important; box-shadow:0 8px 25px rgba(15,23,42,.055) !important; }
        .admin-stat-card { position:relative; overflow:hidden; transition:transform .2s ease, box-shadow .2s ease; }
        .admin-stat-card:hover { transform:translateY(-3px); box-shadow:0 14px 32px rgba(15,23,42,.10) !important; }
        .admin-stat-icon { width:50px; height:50px; border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.35rem; }
        .admin-shell .table { margin-bottom:0; }
        .admin-shell .table thead th { background:#f8fafc; color:#64748b; font-size:.78rem; text-transform:uppercase; letter-spacing:.04em; border-bottom:1px solid #e5e7eb; white-space:nowrap; }
        .admin-shell .table tbody tr { transition:background .15s ease; }
        .admin-shell .table tbody tr:hover { background:#f8fbff; }
        .admin-shell .form-control, .admin-shell .form-select { border-radius:11px; border-color:#dbe2ea; padding:.65rem .8rem; }
        .admin-shell .form-control:focus, .admin-shell .form-select:focus { border-color:#60a5fa; box-shadow:0 0 0 .2rem rgba(59,130,246,.12); }
        .admin-shell .btn { border-radius:10px; font-weight:600; }
        .admin-shell .badge { border-radius:999px; padding:.45em .7em; font-weight:600; }
        .admin-empty { border:1px dashed #cbd5e1; border-radius:16px; background:#f8fafc; }
        .admin-modal-backdrop { backdrop-filter: blur(5px); background:rgba(15,23,42,.62) !important; }
        .admin-modal-card { border:0 !important; border-radius:20px !important; box-shadow:0 25px 70px rgba(0,0,0,.25) !important; overflow:hidden; }
        @media (max-width: 992px) { .admin-sidebar { width:220px; } }
        @media (max-width: 768px) { .admin-shell { display:block !important; } .admin-sidebar { width:100%; min-height:auto; position:relative; } .admin-content { padding:16px !important; } }
      `}</style>


      {/* ================================================= */}
      {/* SIDEBAR */}
      {/* ================================================= */}

      <div
        className="admin-sidebar text-white p-3"
        style={{
          width: "250px",
          minHeight: "100vh",
        }}
      >

        <div className="admin-brand d-flex align-items-center gap-3">
          <div className="admin-brand-icon"><i className="bi bi-shield-lock fs-5"></i></div>
          <div>
            <div className="fw-bold fs-5">Admin Panel</div>
            <small className="text-white-50">Employee Management</small>
          </div>
        </div>


        <hr />


        {/* DASHBOARD */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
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


        {/* EMPLOYEES */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
            activePage ===
            "employees"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "employees"
            )
          }
        >

          <i className="bi bi-people me-2"></i>

          Employees

        </button>


        {/* ATTENDANCE */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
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
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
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

{/* REPORTS */}

<button
  className={`btn w-100 text-start mb-2 admin-nav-btn ${
    activePage === "reports"
      ? "btn-primary"
      : "btn-dark"
  }`}
  onClick={() =>
    setActivePage("reports")
  }
>

  <i className="bi bi-bar-chart me-2"></i>

  Reports

</button>
        {/* DEPARTMENTS */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
            activePage ===
            "departments"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "departments"
            )
          }
        >

          <i className="bi bi-building me-2"></i>

          Departments

        </button>


        {/* ROLES */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
            activePage ===
            "roles"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActivePage(
              "roles"
            )
          }
        >

          <i className="bi bi-person-badge me-2"></i>

          Roles

        </button>

{/* LEAVE MANAGEMENT */}

        <button
          className={`btn w-100 text-start mb-2 admin-nav-btn ${
            activePage === "leaveManagement" ? "btn-primary" : "btn-dark"
          }`}
          onClick={() => setActivePage("leaveManagement")}
        >
          <i className="bi bi-calendar2-x me-2"></i>
          Leave Management
        </button>

        {/* SETTINGS */}

<button
  className={`btn w-100 text-start mb-2 admin-nav-btn ${
    activePage === "settings"
      ? "btn-primary"
      : "btn-dark"
  }`}
  onClick={() => setActivePage("settings")}
>
  <i className="bi bi-gear me-2"></i>

  Settings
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

      <div className="admin-content flex-grow-1 p-4">


        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="admin-topbar d-flex justify-content-between align-items-center mb-4 gap-3">
          <div>
            <div className="small text-primary fw-semibold mb-1">ADMINISTRATION</div>
            <h2 className="admin-page-title fw-bold mb-1">Admin Dashboard</h2>
            <p className="text-muted mb-0">Manage employees, attendance, daily work and leave requests from one place.</p>
          </div>
          <div className="text-end d-none d-md-block">
            <div className="small text-muted">Today</div>
            <div className="fw-semibold">{new Date().toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" })}</div>
          </div>
        </div>


        {/* ================================================= */}
        {/* DASHBOARD PAGE */}
        {/* ================================================= */}

        {activePage ===
          "dashboard" && (

          <div>


            <div className="row g-3 mb-4">


              {/* TOTAL */}

              <div className="col-md-4">

                <div className="card admin-stat-card border-0 shadow-sm">

                  <div className="card-body">

                    <p className="text-muted">

                      Total Employees

                    </p>

                    <h2 className="fw-bold">

                      {employees.length}

                    </h2>

                    <i className="bi bi-people fs-1 text-primary"></i>

                  </div>

                </div>

              </div>


              {/* ACTIVE */}

              <div className="col-md-4">

                <div className="card admin-stat-card border-0 shadow-sm">

                  <div className="card-body">

                    <p className="text-muted">

                      Active Employees

                    </p>

                    <h2 className="fw-bold text-success">

                      {activeEmployees}

                    </h2>

                    <i className="bi bi-person-check fs-1 text-success"></i>

                  </div>

                </div>

              </div>


              {/* INACTIVE */}

              <div className="col-md-4">

                <div className="card admin-stat-card border-0 shadow-sm">

                  <div className="card-body">

                    <p className="text-muted">

                      Inactive Employees

                    </p>

                    <h2 className="fw-bold text-danger">

                      {inactiveEmployees}

                    </h2>

                    <i className="bi bi-person-x fs-1 text-danger"></i>

                  </div>

                </div>

              </div>

            </div>


            {/* TODAY */}

            <div className="card admin-panel border-0 shadow-sm">

              <div className="card-body">

                <h5 className="fw-bold">

                  Today's Attendance

                </h5>

                <p className="text-muted">

                  Select Attendance from the sidebar to view complete records.

                </p>

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    setActivePage(
                      "attendance"
                    )
                  }
                >

                  View Attendance

                </button>

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* EMPLOYEES PAGE */}
        {/* ================================================= */}

        {activePage ===
          "employees" && (

          <div className="card admin-panel border-0 shadow-sm">

            <div className="card-body">


              {/* HEADER */}

              <div className="d-flex justify-content-between align-items-center mb-4">

                <h4 className="fw-bold">

                  Employee Management

                </h4>


                <button
                  className="btn btn-primary"
                  onClick={() =>
                    setShowAddForm(
                      true
                    )
                  }
                >

                  <i className="bi bi-person-plus me-2"></i>

                  Add Employee

                </button>

              </div>


              {/* SEARCH */}

              <input
                type="text"
                className="form-control mb-4"
                placeholder="Search by name, ID, email or department..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />


              {/* TABLE */}

              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead>

                    <tr>

                      <th>ID</th>

                      <th>Name</th>

                      <th>Email</th>

                      <th>Department</th>

                      <th>Designation</th>

                      <th>Status</th>

                      <th>Actions</th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredEmployees.length ===
                    0 ? (

                      <tr>

                        <td
                          colSpan="7"
                          className="text-center py-4"
                        >

                          No employees found.

                        </td>

                      </tr>

                    ) : (

                      filteredEmployees.map(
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

                              {employee.email}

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


                            <td>

                              <button
                                type="button"
                                className="btn btn-sm btn-primary me-1"
                                onClick={() =>
                                  openEditForm(
                                    employee
                                  )
                                }
                                title="Edit"
                              >

                                <i className="bi bi-pencil"></i>

                              </button>


                              <button
                                type="button"
                                className="btn btn-sm btn-warning me-1"
                                onClick={() =>
                                  toggleStatus(
                                    employee.id
                                  )
                                }
                                title="Change Status"
                              >

                                <i className="bi bi-arrow-repeat"></i>

                              </button>


                              <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() =>
                                  deleteEmployee(
                                    employee.id
                                  )
                                }
                                title="Delete"
                              >

                                <i className="bi bi-trash"></i>

                              </button>

                            </td>

                          </tr>

                        )
                      )

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* ATTENDANCE PAGE */}
        {/* ================================================= */}

        {activePage ===
          "attendance" && (

          <div className="card admin-panel border-0 shadow-sm">

            <div className="card-body">


              {/* HEADER */}

              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold">

                    <i className="bi bi-calendar-check me-2"></i>

                    Employee Attendance

                  </h4>

                  <p className="text-muted mb-0">

                    View attendance for all employees.

                  </p>

                </div>


                <button
                  className="btn btn-outline-primary"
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
                    className="form-control"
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


              {/* SUMMARY */}

              <div className="row g-3 mb-4">

                <div className="col-md-4">

                  <div className="alert alert-primary mb-0">

                    <strong>
                      Total Employees:
                    </strong>

                    {" "}

                    {employees.length}

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="alert alert-success mb-0">

                    <strong>
                      Present:
                    </strong>

                    {" "}

                    {presentToday}

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="alert alert-warning mb-0">

                    <strong>
                      Currently Working:
                    </strong>

                    {" "}

                    {workingToday}

                  </div>

                </div>

              </div>


              {/* TABLE */}

              <div className="table-responsive">

                <table className="table table-hover align-middle">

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
                        Working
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
        {/* DAILY WORK PAGE */}
        {/* ================================================= */}

        {activePage ===
          "dailyWork" && (

          <div className="card admin-panel border-0 shadow-sm">

            <div className="card-body">


              {/* HEADER */}

              <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                  <h4 className="fw-bold">

                    <i className="bi bi-journal-text me-2"></i>

                    Daily Work Reports

                  </h4>

                  <p className="text-muted mb-0">

                    See the work reported by employees.

                  </p>

                </div>


                <button
                  className="btn btn-outline-primary"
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
                    className="form-control"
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

                Reports found:

                {" "}

                <strong>

                  {dailyWorkRecords.length}

                </strong>

              </div>


              {/* TABLE */}

              {dailyWorkRecords.length ===
              0 ? (

                <div className="text-center py-5">

                  <i className="bi bi-journal-x fs-1 text-muted"></i>

                  <p className="text-muted mt-3">

                    No work reports found for this date.

                  </p>

                </div>

              ) : (

                <div className="table-responsive">

                  <table className="table table-hover align-middle">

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
                          Work Description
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
{/* REPORTS PAGE */}
{/* ================================================= */}

{activePage === "reports" && (

  <Reports />

)}


        {/* ================================================= */}
        {/* LEAVE MANAGEMENT PAGE */}
        {/* ================================================= */}

        {activePage === "leaveManagement" && (
          <div>
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                  <div>
                    <h4 className="fw-bold mb-1"><i className="bi bi-calendar2-x me-2"></i>Leave Management</h4>
                    <p className="text-muted mb-0">Review, approve or reject employee leave requests.</p>
                  </div>
                  <button className="btn btn-outline-primary" onClick={() => { const saved = localStorage.getItem("leaveRequests"); try { setLeaveRequests(saved ? JSON.parse(saved) : []); } catch { setLeaveRequests([]); } }}>
                    <i className="bi bi-arrow-clockwise me-2"></i>Refresh
                  </button>
                </div>
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-md-4"><div className="card admin-panel border-0 shadow-sm"><div className="card-body"><p className="text-muted mb-1">Pending Requests</p><h2 className="fw-bold text-warning">{pendingLeaves}</h2></div></div></div>
              <div className="col-md-4"><div className="card admin-panel border-0 shadow-sm"><div className="card-body"><p className="text-muted mb-1">Approved</p><h2 className="fw-bold text-success">{approvedLeaves}</h2></div></div></div>
              <div className="col-md-4"><div className="card admin-panel border-0 shadow-sm"><div className="card-body"><p className="text-muted mb-1">Rejected</p><h2 className="fw-bold text-danger">{rejectedLeaves}</h2></div></div></div>
            </div>

            <div className="card admin-panel border-0 shadow-sm"><div className="card-body">
              <div className="row g-3 mb-4">
                <div className="col-md-7"><input type="text" className="form-control" placeholder="Search employee, ID, department or leave type..." value={leaveSearch} onChange={(e) => setLeaveSearch(e.target.value)} /></div>
                <div className="col-md-5"><select className="form-select" value={leaveStatusFilter} onChange={(e) => setLeaveStatusFilter(e.target.value)}><option value="All">All Status</option><option value="Pending">Pending</option><option value="Approved">Approved</option><option value="Rejected">Rejected</option></select></div>
              </div>

              {filteredLeaveRequests.length === 0 ? (
                <div className="admin-empty text-center py-5"><i className="bi bi-calendar-x fs-1 text-muted"></i><p className="text-muted mt-3">No leave requests found.</p></div>
              ) : (
                <div className="table-responsive"><table className="table table-hover align-middle"><thead><tr><th>Employee</th><th>ID</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead><tbody>
                  {filteredLeaveRequests.map((request, index) => {
                    const status = request.status || "Pending";
                    const employeeName = request.employeeName || request.name || "Unknown";
                    const employeeId = request.employeeId || "-";
                    const leaveType = request.leaveType || request.type || "Leave";
                    const from = request.fromDate || request.startDate || request.from || "-";
                    const to = request.toDate || request.endDate || request.to || "-";
                    const days = request.days || request.totalDays || "-";
                    const reason = request.reason || request.description || "-";
                    return <tr key={request.id || `${employeeId}-${from}-${index}`}><td className="fw-semibold">{employeeName}</td><td>{employeeId}</td><td>{leaveType}</td><td>{from}</td><td>{to}</td><td>{days}</td><td style={{minWidth:"220px"}}>{reason}</td><td><span className={`badge ${status === "Approved" ? "bg-success" : status === "Rejected" ? "bg-danger" : "bg-warning text-dark"}`}>{status}</span></td><td style={{minWidth:"180px"}}>{status === "Pending" ? <><button className="btn btn-sm btn-success me-1" onClick={() => updateLeaveStatus(request.id,"Approved")}><i className="bi bi-check-lg me-1"></i>Approve</button><button className="btn btn-sm btn-danger" onClick={() => updateLeaveStatus(request.id,"Rejected")}><i className="bi bi-x-lg me-1"></i>Reject</button></> : <button className="btn btn-sm btn-outline-danger" onClick={() => deleteLeaveRequest(request.id)}><i className="bi bi-trash me-1"></i>Delete</button>}</td></tr>;
                  })}
                </tbody></table></div>
              )}
            </div></div>
          </div>
        )}

        {/* ================================================= */}
        {/* DEPARTMENTS */}
        {/* ================================================= */}

        {activePage ===
          "departments" && (

          <div className="card admin-panel border-0 shadow-sm">

            <div className="card-body">

              <h4 className="fw-bold mb-4">

                <i className="bi bi-building me-2"></i>

                Departments

              </h4>


              <div className="row g-3">

                {departments.map(
                  (department) => (

                    <div
                      className="col-md-4"
                      key={
                        department
                      }
                    >

                      <div className="card border">

                        <div className="card-body">

                          <i className="bi bi-building fs-3 text-primary"></i>

                          <h5 className="mt-2">

                            {department}

                          </h5>


                          <p className="text-muted mb-0">

                            {
                              employees.filter(
                                (employee) =>
                                  employee.department ===
                                  department
                              ).length
                            }

                            {" "}employees

                          </p>

                        </div>

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        )}


        {/* ================================================= */}
        {/* ROLES */}
        {/* ================================================= */}

        {activePage ===
          "roles" && (

          <div className="card admin-panel border-0 shadow-sm">

            <div className="card-body">

              <h4 className="fw-bold mb-4">

                <i className="bi bi-person-badge me-2"></i>

                Roles

              </h4>


              <div className="row g-3">


                <div className="col-md-4">

                  <div className="card border">

                    <div className="card-body">

                      <h5>

                        <i className="bi bi-shield-lock me-2"></i>

                        Admin

                      </h5>

                      <p className="text-muted">

                        Full system access.

                      </p>

                    </div>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border">

                    <div className="card-body">

                      <h5>

                        <i className="bi bi-person-gear me-2"></i>

                        Manager

                      </h5>

                      <p className="text-muted">

                        Manage team activities.

                      </p>

                    </div>

                  </div>

                </div>


                <div className="col-md-4">

                  <div className="card border">

                    <div className="card-body">

                      <h5>

                        <i className="bi bi-person me-2"></i>

                        Employee

                      </h5>

                      <p className="text-muted">

                        Attendance and daily work.

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        )}
        {/* ================================================= */}
{/* SETTINGS PAGE */}
{/* ================================================= */}

{activePage === "settings" && (

  <div>

    {/* PAGE HEADER */}

    <div className="card border-0 shadow-sm mb-4">

      <div className="card-body">

        <h4 className="fw-bold mb-1">

          <i className="bi bi-gear me-2"></i>

          Settings

        </h4>

        <p className="text-muted mb-0">

          Manage your system settings and preferences.

        </p>

      </div>

    </div>


    <div className="row g-4">


      {/* ================================================= */}
      {/* COMPANY INFORMATION */}
      {/* ================================================= */}

      <div className="col-lg-6">

        <div className="card border-0 shadow-sm h-100">

          <div className="card-body">

            <h5 className="fw-bold mb-4">

              <i className="bi bi-building me-2 text-primary"></i>

              Company Information

            </h5>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Company Name

              </label>

              <input
                type="text"
                className="form-control"
                defaultValue="Heera Agro"
                placeholder="Enter company name"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Email

              </label>

              <input
                type="email"
                className="form-control"
                defaultValue="info@heeraagro.com"
                placeholder="Company email"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Phone

              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter phone number"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Address

              </label>

              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter company address"
              ></textarea>

            </div>


            <button
              className="btn btn-primary"
              onClick={() =>
                alert("Company information saved!")
              }
            >

              <i className="bi bi-check-lg me-2"></i>

              Save Company Information

            </button>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* ADMIN PROFILE */}
      {/* ================================================= */}

      <div className="col-lg-6">

        <div className="card border-0 shadow-sm h-100">

          <div className="card-body">

            <h5 className="fw-bold mb-4">

              <i className="bi bi-person-circle me-2 text-primary"></i>

              Admin Profile

            </h5>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Admin Name

              </label>

              <input
                type="text"
                className="form-control"
                defaultValue="Administrator"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Admin Email

              </label>

              <input
                type="email"
                className="form-control"
                defaultValue="admin@demo.com"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Role

              </label>

              <input
                type="text"
                className="form-control"
                value="Administrator"
                readOnly
              />

            </div>


            <button
              className="btn btn-primary"
              onClick={() =>
                alert("Admin profile saved!")
              }
            >

              <i className="bi bi-check-lg me-2"></i>

              Save Profile

            </button>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* PASSWORD */}
      {/* ================================================= */}

      <div className="col-lg-6">

        <div className="card admin-panel border-0 shadow-sm">

          <div className="card-body">

            <h5 className="fw-bold mb-4">

              <i className="bi bi-lock me-2 text-warning"></i>

              Change Password

            </h5>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Current Password

              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter current password"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                New Password

              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter new password"
              />

            </div>


            <div className="mb-3">

              <label className="form-label fw-semibold">

                Confirm New Password

              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Confirm new password"
              />

            </div>


            <button
              className="btn btn-warning"
              onClick={() =>
                alert("Password change feature ready.")
              }
            >

              <i className="bi bi-key me-2"></i>

              Change Password

            </button>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* SYSTEM PREFERENCES */}
      {/* ================================================= */}

      <div className="col-lg-6">

        <div className="card admin-panel border-0 shadow-sm">

          <div className="card-body">

            <h5 className="fw-bold mb-4">

              <i className="bi bi-sliders me-2 text-success"></i>

              System Preferences

            </h5>


            <div className="form-check form-switch mb-3">

              <input
                className="form-check-input"
                type="checkbox"
                id="attendanceNotification"
                defaultChecked
              />

              <label
                className="form-check-label"
                htmlFor="attendanceNotification"
              >

                Attendance Notifications

              </label>

            </div>


            <div className="form-check form-switch mb-3">

              <input
                className="form-check-input"
                type="checkbox"
                id="dailyWorkNotification"
                defaultChecked
              />

              <label
                className="form-check-label"
                htmlFor="dailyWorkNotification"
              >

                Daily Work Notifications

              </label>

            </div>


            <div className="form-check form-switch mb-3">

              <input
                className="form-check-input"
                type="checkbox"
                id="inactiveEmployee"
                defaultChecked
              />

              <label
                className="form-check-label"
                htmlFor="inactiveEmployee"
              >

                Show Inactive Employees

              </label>

            </div>


            <button
              className="btn btn-success"
              onClick={() =>
                alert("Preferences saved!")
              }
            >

              <i className="bi bi-check-lg me-2"></i>

              Save Preferences

            </button>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* SYSTEM INFORMATION */}
      {/* ================================================= */}

      <div className="col-12">

        <div className="card admin-panel border-0 shadow-sm">

          <div className="card-body">

            <h5 className="fw-bold mb-3">

              <i className="bi bi-info-circle me-2 text-info"></i>

              System Information

            </h5>


            <div className="row">

              <div className="col-md-3">

                <p className="text-muted mb-1">

                  System

                </p>

                <strong>

                  Employee Attendance System

                </strong>

              </div>


              <div className="col-md-3">

                <p className="text-muted mb-1">

                  Version

                </p>

                <strong>

                  1.0.0

                </strong>

              </div>


              <div className="col-md-3">

                <p className="text-muted mb-1">

                  Employees

                </p>

                <strong>

                  {employees.length}

                </strong>

              </div>


              <div className="col-md-3">

                <p className="text-muted mb-1">

                  Storage

                </p>

                <strong>

                  Local Storage

                </strong>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

)}

      </div>


      {/* ================================================= */}
      {/* ADD EMPLOYEE MODAL */}
      {/* ================================================= */}

      {showAddForm && (

        <div
          className="admin-modal-backdrop position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            background:
              "rgba(0,0,0,0.5)",
            zIndex: 1050,
          }}
        >

          <div
            className="admin-modal-card card shadow"
            style={{
              width: "500px",
              maxWidth: "90%",
            }}
          >

            <div className="card-body p-4">


              <div className="d-flex justify-content-between align-items-center mb-4">

                <h4 className="fw-bold">

                  Add Employee

                </h4>


                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() =>
                    setShowAddForm(
                      false
                    )
                  }
                >

                  <i className="bi bi-x-lg"></i>

                </button>

              </div>


              <form
                onSubmit={
                  addEmployee
                }
              >


                {/* NAME */}

                <div className="mb-3">

                  <label className="form-label">

                    Full Name *

                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter employee name"
                    value={
                      newEmployee.name
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        name:
                          e.target.value,
                      })
                    }
                    required
                  />

                </div>


                {/* EMAIL */}

                <div className="mb-3">

                  <label className="form-label">

                    Email *

                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="employee@example.com"
                    value={
                      newEmployee.email
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        email:
                          e.target.value,
                      })
                    }
                    required
                  />

                </div>


                {/* PASSWORD */}

                <div className="mb-3">

                  <label className="form-label">

                    Password *

                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create employee password"
                    value={
                      newEmployee.password
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        password:
                          e.target.value,
                      })
                    }
                    required
                  />

                  <small className="text-muted">

                    Give this password to the employee.

                  </small>

                </div>


                {/* DEPARTMENT */}

                <div className="mb-3">

                  <label className="form-label">

                    Department

                  </label>

                  <select
                    className="form-select"
                    value={
                      newEmployee.department
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        department:
                          e.target.value,
                      })
                    }
                  >

                    {departments.map(
                      (department) => (

                        <option
                          key={
                            department
                          }
                          value={
                            department
                          }
                        >

                          {department}

                        </option>

                      )
                    )}

                  </select>

                </div>


                {/* DESIGNATION */}

                <div className="mb-3">

                  <label className="form-label">

                    Designation *

                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Example: Developer"
                    value={
                      newEmployee.designation
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        designation:
                          e.target.value,
                      })
                    }
                    required
                  />

                </div>


                {/* ROLE */}

                <div className="mb-4">

                  <label className="form-label">

                    Role

                  </label>

                  <select
                    className="form-select"
                    value={
                      newEmployee.role
                    }
                    onChange={(e) =>
                      setNewEmployee({
                        ...newEmployee,
                        role:
                          e.target.value,
                      })
                    }
                  >

                    <option value="Employee">

                      Employee

                    </option>

                    <option value="Manager">

                      Manager

                    </option>

                  </select>

                </div>


                {/* BUTTONS */}

                <div className="d-flex justify-content-end gap-2">

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      setShowAddForm(
                        false
                      )
                    }
                  >

                    Cancel

                  </button>


                  <button
                    type="submit"
                    className="btn btn-primary"
                  >

                    <i className="bi bi-person-plus me-2"></i>

                    Add Employee

                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      )}


      {/* ================================================= */}
      {/* EDIT EMPLOYEE MODAL */}
      {/* ================================================= */}

      {showEditForm &&
        editingEmployee && (

          <div
            className="admin-modal-backdrop position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              background:
                "rgba(0,0,0,0.5)",
              zIndex: 1100,
            }}
          >

            <div
              className="admin-modal-card card shadow"
              style={{
                width: "500px",
                maxWidth: "90%",
              }}
            >

              <div className="card-body p-4">


                <div className="d-flex justify-content-between align-items-center mb-4">

                  <h4 className="fw-bold">

                    Edit Employee

                  </h4>


                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {

                      setShowEditForm(
                        false
                      );

                      setEditingEmployee(
                        null
                      );

                    }}
                  >

                    <i className="bi bi-x-lg"></i>

                  </button>

                </div>


                <form
                  onSubmit={
                    updateEmployee
                  }
                >


                  {/* NAME */}

                  <div className="mb-3">

                    <label className="form-label">

                      Full Name

                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={
                        editingEmployee.name
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          name:
                            e.target.value,
                        })
                      }
                      required
                    />

                  </div>


                  {/* EMAIL */}

                  <div className="mb-3">

                    <label className="form-label">

                      Email

                    </label>

                    <input
                      type="email"
                      className="form-control"
                      value={
                        editingEmployee.email
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          email:
                            e.target.value,
                        })
                      }
                      required
                    />

                  </div>


                  {/* PASSWORD */}

                  <div className="mb-3">

                    <label className="form-label">

                      Password

                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={
                        editingEmployee.password ||
                        ""
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          password:
                            e.target.value,
                        })
                      }
                    />

                  </div>


                  {/* DEPARTMENT */}

                  <div className="mb-3">

                    <label className="form-label">

                      Department

                    </label>

                    <select
                      className="form-select"
                      value={
                        editingEmployee.department
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          department:
                            e.target.value,
                        })
                      }
                    >

                      {departments.map(
                        (department) => (

                          <option
                            key={
                              department
                            }
                            value={
                              department
                            }
                          >

                            {department}

                          </option>

                        )
                      )}

                    </select>

                  </div>


                  {/* DESIGNATION */}

                  <div className="mb-3">

                    <label className="form-label">

                      Designation

                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={
                        editingEmployee.designation
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          designation:
                            e.target.value,
                        })
                      }
                      required
                    />

                  </div>


                  {/* ROLE */}

                  <div className="mb-4">

                    <label className="form-label">

                      Role

                    </label>

                    <select
                      className="form-select"
                      value={
                        editingEmployee.role
                      }
                      onChange={(e) =>
                        setEditingEmployee({
                          ...editingEmployee,
                          role:
                            e.target.value,
                        })
                      }
                    >

                      <option value="Employee">

                        Employee

                      </option>

                      <option value="Manager">

                        Manager

                      </option>

                    </select>

                  </div>


                  {/* BUTTONS */}

                  <div className="d-flex justify-content-end gap-2">

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {

                        setShowEditForm(
                          false
                        );

                        setEditingEmployee(
                          null
                        );

                      }}
                    >

                      Cancel

                    </button>


                    <button
                      type="submit"
                      className="btn btn-primary"
                    >

                      <i className="bi bi-check-lg me-2"></i>

                      Save Changes

                    </button>

                  </div>

                </form>

              </div>

            </div>

          </div>

        )}

    </div>

  );

}

export default AdminDashboard;