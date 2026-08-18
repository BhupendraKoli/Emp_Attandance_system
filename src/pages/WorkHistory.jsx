import { useEffect, useState } from "react";

function WorkHistory({ user }) {

  // =====================================================
  // EMPLOYEE
  // =====================================================

  const employeeId =
    user?.employeeId ||
    user?.email ||
    "employee";


  // =====================================================
  // STATES
  // =====================================================

  const [attendanceHistory, setAttendanceHistory] =
    useState([]);

  const [workHistory, setWorkHistory] =
    useState([]);


  // =====================================================
  // LOAD HISTORY
  // =====================================================

  useEffect(() => {

    loadHistory();

  }, [employeeId]);


  // =====================================================
  // LOAD DATA FROM LOCAL STORAGE
  // =====================================================

  const loadHistory = () => {

    const attendanceData = [];

    const workData = [];


    // -----------------------------------------------------
    // Check previous 30 days
    // -----------------------------------------------------

    for (
      let i = 0;
      i < 30;
      i++
    ) {

      const date =
        new Date();

      date.setDate(
        date.getDate() - i
      );


      const dateString =
        date
          .toISOString()
          .split("T")[0];


      // =================================================
      // ATTENDANCE
      // =================================================

      const attendanceKey =
        `attendance_${employeeId}_${dateString}`;


      const savedAttendance =
        localStorage.getItem(
          attendanceKey
        );


      if (savedAttendance) {

        try {

          const attendance =
            JSON.parse(
              savedAttendance
            );


          attendanceData.push({

            date:
              dateString,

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
            "Attendance data error:",
            error
          );

        }

      }


      // =================================================
      // DAILY WORK
      // =================================================

      const workKey =
        `dailyWork_${employeeId}_${dateString}`;


      const savedWork =
        localStorage.getItem(
          workKey
        );


      if (savedWork) {

        try {

          const reports =
            JSON.parse(
              savedWork
            );


          reports.forEach(
            (report) => {

              workData.push({

                ...report,

                date:
                  dateString,

              });

            }
          );

        } catch (error) {

          console.error(
            "Work report data error:",
            error
          );

        }

      }

    }


    setAttendanceHistory(
      attendanceData
    );


    setWorkHistory(
      workData
    );

  };


  // =====================================================
  // FORMAT TIME
  // =====================================================

  const formatTime = (date) => {

    if (!date) {

      return "-";

    }


    return new Date(date)
      .toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit",

      });

  };


  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {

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
  // FORMAT WORKING HOURS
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
  // ATTENDANCE SUMMARY
  // =====================================================

  const totalDays =
    attendanceHistory.length;


  const completedDays =
    attendanceHistory.filter(
      (item) =>
        item.status ===
        "Checked Out"
    ).length;


  const totalWorkingSeconds =
    attendanceHistory.reduce(
      (total, item) =>
        total +
        (item.workingSeconds || 0),
      0
    );


  // =====================================================
  // UI
  // =====================================================

  return (

    <div>


      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h4 className="fw-bold">

            <i className="bi bi-clock-history me-2"></i>

            Work History

          </h4>


          <p className="text-muted mb-0">

            View your previous attendance and daily work reports.

          </p>

        </div>


        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={
            loadHistory
          }
        >

          <i className="bi bi-arrow-clockwise me-2"></i>

          Refresh

        </button>

      </div>


      {/* ================================================= */}
      {/* SUMMARY CARDS */}
      {/* ================================================= */}

      <div className="row g-3 mb-4">


        {/* TOTAL DAYS */}

        <div className="col-md-4">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Attendance Days

              </p>


              <h3 className="fw-bold">

                {totalDays}

              </h3>


              <i className="bi bi-calendar-check fs-2 text-primary"></i>

            </div>

          </div>

        </div>


        {/* COMPLETED */}

        <div className="col-md-4">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Completed Days

              </p>


              <h3 className="fw-bold text-success">

                {completedDays}

              </h3>


              <i className="bi bi-check-circle fs-2 text-success"></i>

            </div>

          </div>

        </div>


        {/* TOTAL HOURS */}

        <div className="col-md-4">

          <div className="card border-0 shadow-sm">

            <div className="card-body">

              <p className="text-muted mb-1">

                Total Working Time

              </p>


              <h3 className="fw-bold text-warning">

                {formatWorkingTime(
                  totalWorkingSeconds
                )}

              </h3>


              <i className="bi bi-hourglass-split fs-2 text-warning"></i>

            </div>

          </div>

        </div>

      </div>


      {/* ================================================= */}
      {/* ATTENDANCE HISTORY */}
      {/* ================================================= */}

      <div className="card border-0 shadow-sm mb-4">

        <div className="card-body">

          <h5 className="fw-bold mb-4">

            <i className="bi bi-calendar3 me-2"></i>

            Attendance History

          </h5>


          {attendanceHistory.length === 0 ? (

            <div className="text-center py-5">

              <i className="bi bi-calendar-x fs-1 text-muted"></i>


              <p className="text-muted mt-3">

                No attendance history found.

              </p>

            </div>

          ) : (

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead>

                  <tr>

                    <th>
                      Date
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

                  {attendanceHistory.map(
                    (item) => (

                      <tr
                        key={
                          item.date
                        }
                      >

                        <td className="fw-semibold">

                          {formatDate(
                            item.date
                          )}

                        </td>


                        <td>

                          {formatTime(
                            item.checkInTime
                          )}

                        </td>


                        <td>

                          {formatTime(
                            item.checkOutTime
                          )}

                        </td>


                        <td>

                          {formatWorkingTime(
                            item.workingSeconds
                          )}

                        </td>


                        <td>

                          <span
                            className={`badge ${
                              item.status ===
                              "Checked Out"
                                ? "bg-success"
                                : item.status ===
                                  "Working"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >

                            {item.status}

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


      {/* ================================================= */}
      {/* DAILY WORK HISTORY */}
      {/* ================================================= */}

      <div className="card border-0 shadow-sm">

        <div className="card-body">

          <h5 className="fw-bold mb-4">

            <i className="bi bi-journal-text me-2"></i>

            Daily Work Reports

          </h5>


          {workHistory.length === 0 ? (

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

                    <th>
                      Date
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

                  {workHistory.map(
                    (report) => (

                      <tr
                        key={
                          report.id
                        }
                      >

                        <td className="fw-semibold">

                          {formatDate(
                            report.date
                          )}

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
                            maxWidth:
                              "400px",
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

export default WorkHistory;