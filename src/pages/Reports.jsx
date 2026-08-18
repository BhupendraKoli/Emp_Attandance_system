import { useEffect, useState } from "react";

function Reports() {

  // =====================================================
  // EMPLOYEES
  // =====================================================

  const [employees, setEmployees] = useState([]);


  // =====================================================
  // SELECTED DATE
  // =====================================================

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );


  // =====================================================
  // ATTENDANCE
  // =====================================================

  const [attendanceRecords, setAttendanceRecords] = useState([]);


  // =====================================================
  // DAILY WORK
  // =====================================================

  const [dailyWorkRecords, setDailyWorkRecords] = useState([]);


  // =====================================================
  // SEARCH
  // =====================================================

  const [search, setSearch] = useState("");


  // =====================================================
  // LOAD EMPLOYEES
  // =====================================================

  useEffect(() => {

    const savedEmployees =
      localStorage.getItem("employees");

    if (savedEmployees) {

      try {

        setEmployees(
          JSON.parse(savedEmployees)
        );

      } catch (error) {

        console.error(
          "Employee loading error:",
          error
        );

      }

    }

  }, []);


  // =====================================================
  // LOAD ATTENDANCE
  // =====================================================

  useEffect(() => {

    if (employees.length === 0) {
      return;
    }


    const records = [];


    employees.forEach((employee) => {

      const key =
        `attendance_${employee.employeeId}_${selectedDate}`;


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

            checkInTime:
              attendance.checkInTime,

            checkOutTime:
              attendance.checkOutTime,

            workingSeconds:
              attendance.workingSeconds || 0,

            status:
              attendance.status || "Not Checked In",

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

    });


    setAttendanceRecords(records);

  }, [employees, selectedDate]);


  // =====================================================
  // LOAD DAILY WORK
  // =====================================================

  useEffect(() => {

    if (employees.length === 0) {
      return;
    }


    const records = [];


    employees.forEach((employee) => {

      const key =
        `dailyWork_${employee.employeeId}_${selectedDate}`;


      const saved =
        localStorage.getItem(key);


      if (saved) {

        try {

          const reports =
            JSON.parse(saved);


          if (Array.isArray(reports)) {

            reports.forEach((report) => {

              records.push({

                ...report,

                employeeId:
                  employee.employeeId,

                employeeName:
                  employee.name,

                department:
                  employee.department,

              });

            });

          }

        } catch (error) {

          console.error(
            "Daily work error:",
            error
          );

        }

      }

    });


    setDailyWorkRecords(records);

  }, [employees, selectedDate]);


  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (date) => {

    if (!date) {
      return "-";
    }


    return new Date(date).toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  };


  // =====================================================
  // FORMAT WORKING TIME
  // =====================================================

  const formatWorkingTime = (seconds) => {

    if (!seconds) {
      return "0h 0m";
    }


    const hours =
      Math.floor(seconds / 3600);


    const minutes =
      Math.floor(
        (seconds % 3600) / 60
      );


    return `${hours}h ${minutes}m`;

  };


  // =====================================================
  // ATTENDANCE SUMMARY
  // =====================================================

  const totalEmployees =
    employees.filter(
      (employee) =>
        employee.role === "Employee"
    ).length;


  const presentEmployees =
    attendanceRecords.filter(
      (record) =>
        record.status === "Working" ||
        record.status === "Checked Out"
    ).length;


  const workingEmployees =
    attendanceRecords.filter(
      (record) =>
        record.status === "Working"
    ).length;


  const absentEmployees =
    totalEmployees -
    presentEmployees;


  // =====================================================
  // TOTAL WORKING HOURS
  // =====================================================

  const totalWorkingSeconds =
    attendanceRecords.reduce(
      (total, record) =>
        total +
        (record.workingSeconds || 0),
      0
    );


  // =====================================================
  // FILTER ATTENDANCE
  // =====================================================

  const filteredAttendance =
    attendanceRecords.filter(
      (record) => {

        const text =
          search.toLowerCase();


        return (

          record.name
            .toLowerCase()
            .includes(text)

          ||

          record.employeeId
            .toLowerCase()
            .includes(text)

          ||

          record.department
            .toLowerCase()
            .includes(text)

        );

      }
    );


  // =====================================================
  // FILTER DAILY WORK
  // =====================================================

  const filteredDailyWork =
    dailyWorkRecords.filter(
      (record) => {

        const text =
          search.toLowerCase();


        return (

          record.employeeName
            .toLowerCase()
            .includes(text)

          ||

          record.employeeId
            .toLowerCase()
            .includes(text)

          ||

          record.department
            .toLowerCase()
            .includes(text)

        );

      }
    );


  // =====================================================
  // REFRESH
  // =====================================================

  const refreshReports = () => {

    const savedEmployees =
      localStorage.getItem("employees");


    if (savedEmployees) {

      setEmployees(
        JSON.parse(savedEmployees)
      );

    }

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="container-fluid py-4">


      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold">

            <i className="bi bi-bar-chart me-2"></i>

            Reports

          </h2>

          <p className="text-muted mb-0">

            Attendance and daily work reports.

          </p>

        </div>


        <button
          className="btn btn-outline-primary"
          onClick={refreshReports}
        >

          <i className="bi bi-arrow-clockwise me-2"></i>

          Refresh

        </button>

      </div>


      {/* ================================================= */}
      {/* FILTER */}
      {/* ================================================= */}

      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body">

          <div className="row g-3 align-items-end">


            {/* DATE */}

            <div className="col-md-4">

              <label className="form-label fw-semibold">

                Select Date

              </label>

              <input
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(e) =>
                  setSelectedDate(
                    e.target.value
                  )
                }
              />

            </div>


            {/* SEARCH */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">

                Search Employee

              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Search name, employee ID or department..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />

            </div>


            {/* RESET */}

            <div className="col-md-2">

              <button
                className="btn btn-secondary w-100"
                onClick={() => {

                  setSearch("");

                  setSelectedDate(
                    new Date()
                      .toISOString()
                      .split("T")[0]
                  );

                }}
              >

                Reset

              </button>

            </div>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* SUMMARY CARDS */}
      {/* ================================================= */}

      <div className="row g-3 mb-4">


        {/* TOTAL */}

        <div className="col-md-3">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Total Employees

              </p>

              <h2 className="fw-bold">

                {totalEmployees}

              </h2>

              <i className="bi bi-people fs-2 text-primary"></i>

            </div>

          </div>

        </div>


        {/* PRESENT */}

        <div className="col-md-3">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Present

              </p>

              <h2 className="fw-bold text-success">

                {presentEmployees}

              </h2>

              <i className="bi bi-person-check fs-2 text-success"></i>

            </div>

          </div>

        </div>


        {/* ABSENT */}

        <div className="col-md-3">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Absent

              </p>

              <h2 className="fw-bold text-danger">

                {absentEmployees}

              </h2>

              <i className="bi bi-person-x fs-2 text-danger"></i>

            </div>

          </div>

        </div>


        {/* WORKING */}

        <div className="col-md-3">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Currently Working

              </p>

              <h2 className="fw-bold text-warning">

                {workingEmployees}

              </h2>

              <i className="bi bi-clock fs-2 text-warning"></i>

            </div>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* TOTAL HOURS */}
      {/* ================================================= */}

      <div className="alert alert-info mb-4">

        <i className="bi bi-clock-history me-2"></i>

        Total team working time:

        {" "}

        <strong>

          {formatWorkingTime(
            totalWorkingSeconds
          )}

        </strong>

        {" | "}

        Daily work reports:

        {" "}

        <strong>

          {dailyWorkRecords.length}

        </strong>

      </div>


      {/* ================================================= */}
      {/* ATTENDANCE REPORT */}
      {/* ================================================= */}

      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body">


          <h4 className="fw-bold mb-4">

            <i className="bi bi-calendar-check me-2"></i>

            Attendance Report

          </h4>


          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead>

                <tr>

                  <th>Employee</th>

                  <th>ID</th>

                  <th>Department</th>

                  <th>Check In</th>

                  <th>Check Out</th>

                  <th>Working Time</th>

                  <th>Status</th>

                </tr>

              </thead>


              <tbody>

                {filteredAttendance.length === 0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="text-center py-4"
                    >

                      No attendance records found.

                    </td>

                  </tr>

                ) : (

                  filteredAttendance.map(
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
                  )

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* DAILY WORK REPORT */}
      {/* ================================================= */}

      <div className="card border-0 shadow-sm">

        <div className="card-body">


          <h4 className="fw-bold mb-4">

            <i className="bi bi-journal-text me-2"></i>

            Daily Work Report

          </h4>


          {filteredDailyWork.length === 0 ? (

            <div className="text-center py-5">

              <i className="bi bi-journal-x fs-1 text-muted"></i>

              <p className="text-muted mt-3">

                No daily work reports found.

              </p>

            </div>

          ) : (

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead>

                  <tr>

                    <th>Employee</th>

                    <th>ID</th>

                    <th>Department</th>

                    <th>Time</th>

                    <th>Hours</th>

                    <th>Work Description</th>

                    <th>Status</th>

                  </tr>

                </thead>


                <tbody>

                  {filteredDailyWork.map(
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
                            minWidth: "300px",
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

    </div>

  );

}

export default Reports;