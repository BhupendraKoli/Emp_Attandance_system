import { useEffect, useState } from "react";

function DailyWork({ user }) {

  // ==========================================
  // EMPLOYEE
  // ==========================================

  const employeeId =
    user?.employeeId ||
    user?.email ||
    "employee";


  // ==========================================
  // TODAY
  // ==========================================

  const today =
    new Date()
      .toISOString()
      .split("T")[0];


  // ==========================================
  // STORAGE KEY
  // ==========================================

  const storageKey =
    `dailyWork_${employeeId}_${today}`;


  // ==========================================
  // FORM
  // ==========================================

  const [workDescription, setWorkDescription] =
    useState("");

  const [taskStatus, setTaskStatus] =
    useState("Completed");

  const [startTime, setStartTime] =
    useState("");

  const [endTime, setEndTime] =
    useState("");

  const [hoursWorked, setHoursWorked] =
    useState("");


  // ==========================================
  // SAVED REPORT
  // ==========================================

  const [reports, setReports] =
    useState([]);


  // ==========================================
  // LOAD SAVED REPORTS
  // ==========================================

  useEffect(() => {

    const saved =
      localStorage.getItem(storageKey);

    if (saved) {

      setReports(
        JSON.parse(saved)
      );

    }

  }, [storageKey]);


  // ==========================================
  // CALCULATE HOURS
  // ==========================================

  const calculateHours = () => {

    if (!startTime || !endTime) {

      setHoursWorked("");

      return;

    }


    const start =
      new Date(
        `1970-01-01T${startTime}`
      );

    const end =
      new Date(
        `1970-01-01T${endTime}`
      );


    let difference =
      (end - start) / 1000;


    // If end time is smaller,
    // assume work continued after midnight

    if (difference < 0) {

      difference +=
        24 * 60 * 60;

    }


    const hours =
      difference / 3600;


    setHoursWorked(
      hours.toFixed(2)
    );

  };


  // ==========================================
  // SAVE REPORT
  // ==========================================

  const handleSaveReport = (e) => {

    e.preventDefault();


    if (!workDescription.trim()) {

      alert(
        "Please enter your work description."
      );

      return;

    }


    if (!startTime || !endTime) {

      alert(
        "Please enter start and end time."
      );

      return;

    }


    const newReport = {

      id: Date.now(),

      date: today,

      startTime: startTime,

      endTime: endTime,

      hoursWorked:
        hoursWorked || "0.00",

      description:
        workDescription,

      status:
        taskStatus,

    };


    const updatedReports = [

      ...reports,

      newReport,

    ];


    setReports(
      updatedReports
    );


    localStorage.setItem(

      storageKey,

      JSON.stringify(
        updatedReports
      )

    );


    // Reset form

    setWorkDescription("");

    setTaskStatus(
      "Completed"
    );

    setStartTime("");

    setEndTime("");

    setHoursWorked("");


    alert(
      "Daily work report saved successfully!"
    );

  };


  // ==========================================
  // DELETE REPORT
  // ==========================================

  const deleteReport = (id) => {

    const updatedReports =
      reports.filter(
        (report) =>
          report.id !== id
      );


    setReports(
      updatedReports
    );


    localStorage.setItem(

      storageKey,

      JSON.stringify(
        updatedReports
      )

    );

  };


  // ==========================================
  // UI
  // ==========================================

  return (

    <div>

      {/* ====================================== */}
      {/* PAGE TITLE */}
      {/* ====================================== */}

      <div className="mb-4">

        <h4 className="fw-bold">

          <i className="bi bi-journal-text me-2"></i>

          Daily Work Report

        </h4>

        <p className="text-muted">

          Record the work you completed during your working hours.

        </p>

      </div>


      {/* ====================================== */}
      {/* ADD REPORT */}
      {/* ====================================== */}

      <div className="card shadow-sm border-0 mb-4">

        <div className="card-body">

          <h5 className="fw-bold mb-4">

            Add Today's Work

          </h5>


          <form
            onSubmit={
              handleSaveReport
            }
          >


            {/* DATE */}

            <div className="mb-3">

              <label className="form-label fw-semibold">

                Date

              </label>

              <input
                type="date"
                className="form-control"
                value={today}
                readOnly
              />

            </div>


            {/* START / END */}

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="form-label fw-semibold">

                  Work Start Time

                </label>

                <input
                  type="time"
                  className="form-control"
                  value={startTime}
                  onChange={(e) => {

                    setStartTime(
                      e.target.value
                    );

                  }}
                  onBlur={
                    calculateHours
                  }
                  required
                />

              </div>


              <div className="col-md-6 mb-3">

                <label className="form-label fw-semibold">

                  Work End Time

                </label>

                <input
                  type="time"
                  className="form-control"
                  value={endTime}
                  onChange={(e) => {

                    setEndTime(
                      e.target.value
                    );

                  }}
                  onBlur={
                    calculateHours
                  }
                  required
                />

              </div>

            </div>


            {/* HOURS */}

            <div className="mb-3">

              <label className="form-label fw-semibold">

                Hours Worked

              </label>

              <input
                type="text"
                className="form-control"
                value={
                  hoursWorked
                    ? `${hoursWorked} hours`
                    : ""
                }
                placeholder="Automatically calculated"
                readOnly
              />

            </div>


            {/* STATUS */}

            <div className="mb-3">

              <label className="form-label fw-semibold">

                Task Status

              </label>

              <select
                className="form-select"
                value={taskStatus}
                onChange={(e) =>
                  setTaskStatus(
                    e.target.value
                  )
                }
              >

                <option value="Completed">
                  Completed
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Pending">
                  Pending
                </option>

              </select>

            </div>


            {/* DESCRIPTION */}

            <div className="mb-4">

              <label className="form-label fw-semibold">

                Work Description

              </label>

              <textarea
                className="form-control"
                rows="5"
                placeholder="Example: Worked on employee attendance module, fixed login issue and tested dashboard..."
                value={
                  workDescription
                }
                onChange={(e) =>
                  setWorkDescription(
                    e.target.value
                  )
                }
                required
              />

              <small className="text-muted">

                Describe what you worked on today.

              </small>

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="btn btn-primary"
            >

              <i className="bi bi-save me-2"></i>

              Save Work Report

            </button>

          </form>

        </div>

      </div>


      {/* ====================================== */}
      {/* TODAY'S REPORTS */}
      {/* ====================================== */}

      <div className="card shadow-sm border-0">

        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h5 className="fw-bold mb-0">

              Today's Work

            </h5>


            <span className="badge bg-primary">

              {reports.length} Report
              {reports.length !== 1
                ? "s"
                : ""}

            </span>

          </div>


          {reports.length === 0 ? (

            <div className="text-center py-5">

              <i className="bi bi-journal-x fs-1 text-muted"></i>

              <p className="text-muted mt-3">

                No work reports added today.

              </p>

            </div>

          ) : (

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead>

                  <tr>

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

                    <th>
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {reports.map(
                    (report) => (

                      <tr
                        key={
                          report.id
                        }
                      >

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
                              "350px",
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


                        <td>

                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() =>
                              deleteReport(
                                report.id
                              )
                            }
                          >

                            <i className="bi bi-trash"></i>

                          </button>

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

export default DailyWork;