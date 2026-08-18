import { useEffect, useMemo, useState } from "react";

/**
 * EmployeeDashboard.jsx
 * Professional employee self-service dashboard.
 *
 * Features:
 * - Dashboard overview
 * - Persistent daily attendance with live working timer
 * - Daily work reports with automatic hour calculation
 * - Leave application and request tracking
 * - Employee profile
 * - Responsive Bootstrap UI
 * - LocalStorage persistence for demo/offline use
 */

function EmployeeDashboard({ onLogout, user }) {
  // =========================================================
  // PAGE
  // =========================================================
  const [activePage, setActivePage] = useState("dashboard");

  // =========================================================
  // ATTENDANCE
  // =========================================================
  const [attendanceStatus, setAttendanceStatus] =
    useState("Not Checked In");
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [workingSeconds, setWorkingSeconds] = useState(0);
  const [isWorking, setIsWorking] = useState(false);

  // =========================================================
  // DAILY WORK
  // =========================================================
  const [dailyWorkReports, setDailyWorkReports] = useState([]);
  const [workDescription, setWorkDescription] = useState("");
  const [workStartTime, setWorkStartTime] = useState("");
  const [workEndTime, setWorkEndTime] = useState("");
  const [hoursWorked, setHoursWorked] = useState("");
  const [workStatus, setWorkStatus] = useState("Completed");

  // =========================================================
  // LEAVE MANAGEMENT
  // =========================================================
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [leaveStartDate, setLeaveStartDate] = useState("");
  const [leaveEndDate, setLeaveEndDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");

  // =========================================================
  // USER / DATE HELPERS
  // =========================================================
  const employeeId = user?.employeeId || "employee";
  const employeeName = user?.name || "Employee";

  // Use local date instead of UTC so the date is correct for India/local time.
  const today = useMemo(() => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }, []);

  // =========================================================
  // STORAGE KEYS
  // =========================================================
  const attendanceKey = `attendance_${employeeId}_${today}`;
  const dailyWorkKey = `dailyWork_${employeeId}_${today}`;
  const leaveKey = `leaveRequests_${employeeId}`;

  // =========================================================
  // COMMON HELPERS
  // =========================================================
  const showMessage = (message) => {
    window.alert(message);
  };

  const formatDate = (value) => {
    if (!value) return "-";

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString([], {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (value) => {
    if (!value) return "-";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatWorkingTime = (seconds = 0) => {
    const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));

    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const secs = safeSeconds % 60;

    return [
      String(hours).padStart(2, "0"),
      String(minutes).padStart(2, "0"),
      String(secs).padStart(2, "0"),
    ].join(":");
  };

  const getStatusBadgeClass = (status) => {
    if (status === "Approved" || status === "Completed") {
      return "bg-success";
    }

    if (status === "Rejected") {
      return "bg-danger";
    }

    if (status === "In Progress" || status === "Pending") {
      return "bg-warning text-dark";
    }

    return "bg-secondary";
  };

  // =========================================================
  // LOAD DATA
  // =========================================================
  useEffect(() => {
    loadAttendance();
    loadDailyWork();
    loadLeaveRequests();
    // Keys intentionally change when employee/date changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attendanceKey, dailyWorkKey, leaveKey]);

  // =========================================================
  // LIVE ATTENDANCE TIMER
  // =========================================================
  useEffect(() => {
    if (!isWorking || !checkInTime) return undefined;

    const updateTimer = () => {
      const elapsed = Math.max(
        0,
        Math.floor(
          (Date.now() - new Date(checkInTime).getTime()) / 1000
        )
      );

      setWorkingSeconds(elapsed);

      // Keep the live value persistent so refresh/reopen does not reset it.
      const saved = localStorage.getItem(attendanceKey);

      if (saved) {
        try {
          const attendance = JSON.parse(saved);

          localStorage.setItem(
            attendanceKey,
            JSON.stringify({
              ...attendance,
              workingSeconds: elapsed,
              status: "Working",
            })
          );
        } catch (error) {
          console.error("Attendance timer save error:", error);
        }
      }
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [isWorking, checkInTime, attendanceKey]);

  // =========================================================
  // LOAD ATTENDANCE
  // =========================================================
  const loadAttendance = () => {
    const saved = localStorage.getItem(attendanceKey);

    if (!saved) {
      setAttendanceStatus("Not Checked In");
      setCheckInTime(null);
      setCheckOutTime(null);
      setWorkingSeconds(0);
      setIsWorking(false);
      return;
    }

    try {
      const attendance = JSON.parse(saved);

      setAttendanceStatus(attendance.status || "Not Checked In");
      setCheckInTime(attendance.checkInTime || null);
      setCheckOutTime(attendance.checkOutTime || null);

      let seconds = Number(attendance.workingSeconds) || 0;

      if (attendance.status === "Working" && attendance.checkInTime) {
        seconds = Math.max(
          0,
          Math.floor(
            (Date.now() - new Date(attendance.checkInTime).getTime()) / 1000
          )
        );
      }

      setWorkingSeconds(seconds);
      setIsWorking(attendance.status === "Working");
    } catch (error) {
      console.error("Attendance loading error:", error);
      setAttendanceStatus("Not Checked In");
      setCheckInTime(null);
      setCheckOutTime(null);
      setWorkingSeconds(0);
      setIsWorking(false);
    }
  };

  // =========================================================
  // SAVE ATTENDANCE
  // =========================================================
  const saveAttendance = (status, checkIn, checkOut, seconds) => {
    const attendanceData = {
      employeeId,
      employeeName,
      date: today,
      checkInTime: checkIn,
      checkOutTime: checkOut,
      workingSeconds: Number(seconds) || 0,
      status,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(attendanceKey, JSON.stringify(attendanceData));
  };

  // =========================================================
  // CHECK IN
  // =========================================================
  const handleCheckIn = () => {
    if (attendanceStatus === "Working") return;

    if (attendanceStatus === "Checked Out") {
      showMessage("Today's attendance has already been completed.");
      return;
    }

    const now = new Date().toISOString();

    setCheckInTime(now);
    setCheckOutTime(null);
    setWorkingSeconds(0);
    setAttendanceStatus("Working");
    setIsWorking(true);

    saveAttendance("Working", now, null, 0);
  };

  // =========================================================
  // CHECK OUT
  // =========================================================
  const handleCheckOut = () => {
    if (!checkInTime || !isWorking) {
      showMessage("Please check in before checking out.");
      return;
    }

    const now = new Date().toISOString();

    const seconds = Math.max(
      0,
      Math.floor(
        (new Date(now).getTime() - new Date(checkInTime).getTime()) / 1000
      )
    );

    setCheckOutTime(now);
    setWorkingSeconds(seconds);
    setAttendanceStatus("Checked Out");
    setIsWorking(false);

    saveAttendance("Checked Out", checkInTime, now, seconds);
  };

  // =========================================================
  // DAILY WORK
  // =========================================================
  const loadDailyWork = () => {
    const saved = localStorage.getItem(dailyWorkKey);

    if (!saved) {
      setDailyWorkReports([]);
      return;
    }

    try {
      const reports = JSON.parse(saved);
      setDailyWorkReports(Array.isArray(reports) ? reports : []);
    } catch (error) {
      console.error("Daily work loading error:", error);
      setDailyWorkReports([]);
    }
  };

  const calculateHours = (startValue, endValue) => {
    if (!startValue || !endValue) return 0;

    const [startHour, startMinute] = startValue.split(":").map(Number);
    const [endHour, endMinute] = endValue.split(":").map(Number);

    if (
      [startHour, startMinute, endHour, endMinute].some(
        (value) => Number.isNaN(value)
      )
    ) {
      return 0;
    }

    let startMinutes = startHour * 60 + startMinute;
    let endMinutes = endHour * 60 + endMinute;

    if (endMinutes < startMinutes) {
      endMinutes += 24 * 60;
    }

    return Number(((endMinutes - startMinutes) / 60).toFixed(2));
  };

  const handleStartTimeChange = (value) => {
    setWorkStartTime(value);

    if (workEndTime) {
      setHoursWorked(calculateHours(value, workEndTime));
    } else {
      setHoursWorked("");
    }
  };

  const handleEndTimeChange = (value) => {
    setWorkEndTime(value);

    if (workStartTime) {
      setHoursWorked(calculateHours(workStartTime, value));
    } else {
      setHoursWorked("");
    }
  };

  const handleSaveReport = () => {
    if (!workStartTime) {
      showMessage("Please select Start Time.");
      return;
    }

    if (!workEndTime) {
      showMessage("Please select End Time.");
      return;
    }

    if (!workDescription.trim()) {
      showMessage("Please enter Work Description.");
      return;
    }

    const calculatedHours = calculateHours(
      workStartTime,
      workEndTime
    );

    if (calculatedHours <= 0) {
      showMessage("End Time must be different from Start Time.");
      return;
    }

    const report = {
      id: Date.now(),
      employeeId,
      employeeName,
      department: user?.department || "",
      designation: user?.designation || "",
      date: today,
      startTime: workStartTime,
      endTime: workEndTime,
      hoursWorked: calculatedHours,
      description: workDescription.trim(),
      status: workStatus,
      createdAt: new Date().toISOString(),
    };

    const updatedReports = [...dailyWorkReports, report];

    localStorage.setItem(
      dailyWorkKey,
      JSON.stringify(updatedReports)
    );

    setDailyWorkReports(updatedReports);
    setWorkStartTime("");
    setWorkEndTime("");
    setHoursWorked("");
    setWorkDescription("");
    setWorkStatus("Completed");

    showMessage("Daily work report saved successfully.");
  };

  const deleteDailyWork = (reportId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this work report?"
    );

    if (!confirmed) return;

    const updatedReports = dailyWorkReports.filter(
      (report) => report.id !== reportId
    );

    setDailyWorkReports(updatedReports);

    localStorage.setItem(
      dailyWorkKey,
      JSON.stringify(updatedReports)
    );
  };

  // =========================================================
  // LEAVE MANAGEMENT
  // =========================================================
  const loadLeaveRequests = () => {
    const saved = localStorage.getItem(leaveKey);

    if (!saved) {
      setLeaveRequests([]);
      return;
    }

    try {
      const requests = JSON.parse(saved);
      setLeaveRequests(Array.isArray(requests) ? requests : []);
    } catch (error) {
      console.error("Leave loading error:", error);
      setLeaveRequests([]);
    }
  };

  const calculateLeaveDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    if (end < start) return 0;

    const difference = end.getTime() - start.getTime();

    return Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ) + 1;
  };

  const handleApplyLeave = () => {
    if (!leaveStartDate) {
      showMessage("Please select leave start date.");
      return;
    }

    if (!leaveEndDate) {
      showMessage("Please select leave end date.");
      return;
    }

    if (leaveEndDate < leaveStartDate) {
      showMessage("End date cannot be before start date.");
      return;
    }

    if (!leaveReason.trim()) {
      showMessage("Please enter leave reason.");
      return;
    }

    const days = calculateLeaveDays(
      leaveStartDate,
      leaveEndDate
    );

    const request = {
      id: Date.now(),
      employeeId,
      employeeName,
      department: user?.department || "",
      designation: user?.designation || "",
      leaveType,
      startDate: leaveStartDate,
      endDate: leaveEndDate,
      days,
      reason: leaveReason.trim(),
      status: "Pending",
      appliedDate: today,
      createdAt: new Date().toISOString(),
    };

    const updatedRequests = [
      ...leaveRequests,
      request,
    ];

    localStorage.setItem(
      leaveKey,
      JSON.stringify(updatedRequests)
    );

    setLeaveRequests(updatedRequests);
    setLeaveType("Casual Leave");
    setLeaveStartDate("");
    setLeaveEndDate("");
    setLeaveReason("");

    showMessage("Leave application submitted successfully.");
  };

  const deleteLeaveRequest = (leaveId) => {
    const selectedLeave = leaveRequests.find(
      (leave) => leave.id === leaveId
    );

    if (
      selectedLeave &&
      selectedLeave.status !== "Pending"
    ) {
      showMessage(
        "Only pending leave requests can be deleted."
      );
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this leave request?"
    );

    if (!confirmed) return;

    const updatedRequests = leaveRequests.filter(
      (leave) => leave.id !== leaveId
    );

    setLeaveRequests(updatedRequests);

    localStorage.setItem(
      leaveKey,
      JSON.stringify(updatedRequests)
    );
  };

  // =========================================================
  // SUMMARY DATA
  // =========================================================
  const pendingLeaves = leaveRequests.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const approvedLeaves = leaveRequests.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const totalWorkHours = dailyWorkReports.reduce(
    (total, report) =>
      total + (Number(report.hoursWorked) || 0),
    0
  );

  // =========================================================
  // DASHBOARD
  // =========================================================
  const Dashboard = () => (
    <>
      <PageHeader
        title={`Welcome, ${employeeName}`}
        subtitle="Here's your employee activity overview for today."
      />

      <div className="row g-3 mb-4">
        <SummaryCard
          title="Today's Attendance"
          value={attendanceStatus}
          icon="bi-calendar-check"
          tone={
            attendanceStatus === "Working"
              ? "success"
              : attendanceStatus === "Checked Out"
              ? "primary"
              : "secondary"
          }
          footer={`Check In: ${formatTime(checkInTime)}`}
        />

        <SummaryCard
          title="Working Time"
          value={formatWorkingTime(workingSeconds)}
          icon="bi-clock-history"
          tone="info"
          footer={
            isWorking
              ? "Currently working"
              : "Today's recorded time"
          }
        />

        <SummaryCard
          title="Work Reports"
          value={dailyWorkReports.length}
          icon="bi-journal-text"
          tone="success"
          footer={`${totalWorkHours.toFixed(2)} total hours`}
        />

        <SummaryCard
          title="Leave Requests"
          value={leaveRequests.length}
          icon="bi-calendar-x"
          tone="warning"
          footer={`${pendingLeaves} pending request(s)`}
        />
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-1">Quick Actions</h5>
          <p className="text-muted mb-4">
            Access your most frequently used employee functions.
          </p>

          <div className="d-flex flex-wrap gap-2">
            <ActionButton
              label="Attendance"
              icon="bi-clock"
              className="btn-primary"
              onClick={() => setActivePage("attendance")}
            />

            <ActionButton
              label="Add Daily Work"
              icon="bi-journal-plus"
              className="btn-success"
              onClick={() => setActivePage("dailyWork")}
            />

            <ActionButton
              label="Apply Leave"
              icon="bi-calendar-plus"
              className="btn-warning"
              onClick={() => setActivePage("leave")}
            />

            <ActionButton
              label="My Profile"
              icon="bi-person"
              className="btn-outline-secondary"
              onClick={() => setActivePage("profile")}
            />
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="fw-bold mb-1">Today's Work</h5>
                  <small className="text-muted">
                    Your submitted work reports
                  </small>
                </div>

                <span className="badge bg-light text-dark border">
                  {dailyWorkReports.length} Reports
                </span>
              </div>

              {dailyWorkReports.length === 0 ? (
                <EmptyState
                  icon="bi-journal-x"
                  text="No work reports submitted today."
                />
              ) : (
                <div className="list-group list-group-flush">
                  {dailyWorkReports.slice(-4).reverse().map((report) => (
                    <div
                      className="list-group-item px-0"
                      key={report.id}
                    >
                      <div className="d-flex justify-content-between gap-3">
                        <div>
                          <div className="fw-semibold">
                            {report.startTime} - {report.endTime}
                          </div>
                          <div className="text-muted small mt-1">
                            {report.description}
                          </div>
                        </div>

                        <span
                          className={`badge ${getStatusBadgeClass(
                            report.status
                          )} align-self-start`}
                        >
                          {report.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-1">Leave Summary</h5>
              <small className="text-muted">
                Current leave request status
              </small>

              <div className="row g-3 mt-2">
                <MiniStat
                  label="Total"
                  value={leaveRequests.length}
                />
                <MiniStat
                  label="Pending"
                  value={pendingLeaves}
                />
                <MiniStat
                  label="Approved"
                  value={approvedLeaves}
                />
                <MiniStat
                  label="Rejected"
                  value={
                    leaveRequests.filter(
                      (leave) => leave.status === "Rejected"
                    ).length
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // =========================================================
  // ATTENDANCE PAGE
  // =========================================================
  const AttendancePage = () => (
    <>
      <PageHeader
        title="Attendance"
        subtitle={`Attendance record for ${formatDate(today)}`}
      />

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 text-center">
              <div
                className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-3 ${
                  attendanceStatus === "Working"
                    ? "bg-success-subtle text-success"
                    : attendanceStatus === "Checked Out"
                    ? "bg-primary-subtle text-primary"
                    : "bg-secondary-subtle text-secondary"
                }`}
                style={{ width: "76px", height: "76px" }}
              >
                <i className="bi bi-clock-history fs-2"></i>
              </div>

              <h6 className="text-muted mb-2">
                Today's Status
              </h6>

              <h3 className="fw-bold mb-4">
                {attendanceStatus}
              </h3>

              <div className="display-6 fw-bold mb-4">
                {formatWorkingTime(workingSeconds)}
              </div>

              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <button
                  type="button"
                  className="btn btn-success px-4"
                  disabled={
                    attendanceStatus === "Working" ||
                    attendanceStatus === "Checked Out"
                  }
                  onClick={handleCheckIn}
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Check In
                </button>

                <button
                  type="button"
                  className="btn btn-danger px-4"
                  disabled={!isWorking}
                  onClick={handleCheckOut}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Check Out
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">
                <i className="bi bi-info-circle me-2"></i>
                Today's Details
              </h5>

              <div className="row g-3">
                <DetailBox
                  label="Check In"
                  value={formatTime(checkInTime)}
                  icon="bi-box-arrow-in-right"
                />

                <DetailBox
                  label="Check Out"
                  value={formatTime(checkOutTime)}
                  icon="bi-box-arrow-right"
                />

                <DetailBox
                  label="Working Time"
                  value={formatWorkingTime(workingSeconds)}
                  icon="bi-stopwatch"
                />
              </div>

              <div className="alert alert-light border mt-4 mb-0">
                <i className="bi bi-shield-check me-2"></i>
                Attendance is stored automatically for today's employee
                account.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // =========================================================
  // DAILY WORK PAGE
  // =========================================================
  const DailyWorkPage = () => (
    <>
      <PageHeader
        title="Daily Work Report"
        subtitle="Record the work you completed during your working hours."
      />

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-success-subtle text-success rounded-3 p-3 me-3">
              <i className="bi bi-journal-text fs-4"></i>
            </div>

            <div>
              <h5 className="fw-bold mb-1">
                Add Work Report
              </h5>
              <small className="text-muted">
                Enter the time and details of today's work.
              </small>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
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

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Start Time <span className="text-danger">*</span>
              </label>
              <input
                type="time"
                className="form-control"
                value={workStartTime}
                onChange={(e) =>
                  handleStartTimeChange(e.target.value)
                }
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                End Time <span className="text-danger">*</span>
              </label>
              <input
                type="time"
                className="form-control"
                value={workEndTime}
                onChange={(e) =>
                  handleEndTimeChange(e.target.value)
                }
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Hours Worked
              </label>
              <div className="input-group">
                <input
                  type="number"
                  className="form-control"
                  value={hoursWorked}
                  readOnly
                  placeholder="Auto"
                />
                <span className="input-group-text">
                  hrs
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Work Status
              </label>
              <select
                className="form-select"
                value={workStatus}
                onChange={(e) =>
                  setWorkStatus(e.target.value)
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

            <div className="col-12">
              <label className="form-label fw-semibold">
                What did you work on?{" "}
                <span className="text-danger">*</span>
              </label>

              <textarea
                className="form-control"
                rows={6}
                placeholder="Describe the work you completed today..."
                value={workDescription}
                onChange={(e) =>
                  setWorkDescription(e.target.value)
                }
              />

              <div className="form-text">
                Be specific about tasks, development work, meetings,
                testing, documentation, or other activities.
              </div>
            </div>

            <div className="col-12">
              <button
                type="button"
                className="btn btn-success px-4"
                onClick={handleSaveReport}
              >
                <i className="bi bi-save me-2"></i>
                Save Work Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h5 className="fw-bold mb-1">
                Today's Work Reports
              </h5>
              <small className="text-muted">
                Submitted reports for {formatDate(today)}
              </small>
            </div>

            <span className="badge bg-primary rounded-pill">
              {dailyWorkReports.length} Reports
            </span>
          </div>

          {dailyWorkReports.length === 0 ? (
            <EmptyState
              icon="bi-journal-x"
              text="No work reports submitted today."
            />
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Time</th>
                    <th>Hours</th>
                    <th>Work Description</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {dailyWorkReports
                    .slice()
                    .reverse()
                    .map((report) => (
                      <tr key={report.id}>
                        <td>
                          <div className="fw-semibold">
                            {report.startTime} - {report.endTime}
                          </div>
                          <small className="text-muted">
                            {formatDate(report.date)}
                          </small>
                        </td>

                        <td>
                          <span className="badge bg-info text-dark">
                            {report.hoursWorked} hrs
                          </span>
                        </td>

                        <td style={{ minWidth: "320px" }}>
                          <div
                            style={{
                              whiteSpace: "pre-wrap",
                              wordBreak: "break-word",
                            }}
                          >
                            {report.description}
                          </div>
                        </td>

                        <td>
                          <span
                            className={`badge ${getStatusBadgeClass(
                              report.status
                            )}`}
                          >
                            {report.status}
                          </span>
                        </td>

                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Delete work report"
                            onClick={() =>
                              deleteDailyWork(report.id)
                            }
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );

  // =========================================================
  // LEAVE MANAGEMENT PAGE
  // =========================================================
  const LeaveManagementPage = () => {
    const selectedDays = calculateLeaveDays(
      leaveStartDate,
      leaveEndDate
    );

    return (
      <>
        <PageHeader
          title="Leave Management"
          subtitle="Apply for leave and track your requests."
        />

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <div className="d-flex align-items-center mb-4">
              <div className="bg-warning-subtle text-warning rounded-3 p-3 me-3">
                <i className="bi bi-calendar-plus fs-4"></i>
              </div>

              <div>
                <h5 className="fw-bold mb-1">
                  Apply for Leave
                </h5>
                <small className="text-muted">
                  Complete the form below to submit a leave request.
                </small>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Employee
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={`${employeeName} (${employeeId})`}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Leave Type
                </label>

                <select
                  className="form-select"
                  value={leaveType}
                  onChange={(e) =>
                    setLeaveType(e.target.value)
                  }
                >
                  <option value="Casual Leave">
                    Casual Leave
                  </option>
                  <option value="Sick Leave">
                    Sick Leave
                  </option>
                  <option value="Earned Leave">
                    Earned Leave
                  </option>
                  <option value="Emergency Leave">
                    Emergency Leave
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Start Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  min={today}
                  value={leaveStartDate}
                  onChange={(e) => {
                    setLeaveStartDate(e.target.value);

                    if (
                      leaveEndDate &&
                      e.target.value > leaveEndDate
                    ) {
                      setLeaveEndDate("");
                    }
                  }}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  End Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  min={leaveStartDate || today}
                  value={leaveEndDate}
                  onChange={(e) =>
                    setLeaveEndDate(e.target.value)
                  }
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Number of Days
                </label>

                <input
                  type="number"
                  className="form-control"
                  value={selectedDays}
                  readOnly
                  placeholder="Auto calculated"
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  Reason for Leave
                </label>

                <textarea
                  className="form-control"
                  rows={4}
                  placeholder="Enter the reason for your leave..."
                  value={leaveReason}
                  onChange={(e) =>
                    setLeaveReason(e.target.value)
                  }
                />
              </div>

              <div className="col-12">
                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={handleApplyLeave}
                >
                  <i className="bi bi-send me-2"></i>
                  Submit Leave Request
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mt-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h5 className="fw-bold mb-1">
                  My Leave Requests
                </h5>
                <small className="text-muted">
                  Review the status of your applications.
                </small>
              </div>

              <span className="badge bg-primary rounded-pill">
                {leaveRequests.length} Requests
              </span>
            </div>

            {leaveRequests.length === 0 ? (
              <EmptyState
                icon="bi-calendar2-x"
                text="No leave requests found."
              />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Leave Type</th>
                      <th>From</th>
                      <th>To</th>
                      <th>Days</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {leaveRequests
                      .slice()
                      .reverse()
                      .map((leave) => (
                        <tr key={leave.id}>
                          <td className="fw-semibold">
                            {leave.leaveType}
                          </td>

                          <td>{formatDate(leave.startDate)}</td>

                          <td>{formatDate(leave.endDate)}</td>

                          <td>
                            <span className="badge bg-info text-dark">
                              {leave.days}{" "}
                              {leave.days === 1 ? "day" : "days"}
                            </span>
                          </td>

                          <td
                            style={{
                              minWidth: "250px",
                              whiteSpace: "pre-wrap",
                            }}
                          >
                            {leave.reason}
                          </td>

                          <td>
                            <span
                              className={`badge ${getStatusBadgeClass(
                                leave.status
                              )}`}
                            >
                              {leave.status}
                            </span>
                          </td>

                          <td className="text-end">
                            {leave.status === "Pending" ? (
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                title="Delete leave request"
                                onClick={() =>
                                  deleteLeaveRequest(leave.id)
                                }
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            ) : (
                              <span className="text-muted">
                                —
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </>
    );
  };

  // =========================================================
  // PROFILE PAGE
  // =========================================================
  const ProfilePage = () => (
    <>
      <PageHeader
        title="My Profile"
        subtitle="View your employee information."
      />

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 text-center">
              <div
                className="bg-primary-subtle text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "92px", height: "92px" }}
              >
                <i className="bi bi-person fs-1"></i>
              </div>

              <h4 className="fw-bold mb-1">
                {employeeName}
              </h4>

              <p className="text-muted mb-2">
                {user?.designation || "Employee"}
              </p>

              <span className="badge bg-primary-subtle text-primary">
                {employeeId}
              </span>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">
                Personal & Employment Information
              </h5>

              <div className="row g-4">
                <ProfileField
                  label="Employee ID"
                  value={employeeId}
                  icon="bi-person-badge"
                />

                <ProfileField
                  label="Name"
                  value={employeeName}
                  icon="bi-person"
                />

                <ProfileField
                  label="Email"
                  value={user?.email || "-"}
                  icon="bi-envelope"
                />

                <ProfileField
                  label="Department"
                  value={user?.department || "-"}
                  icon="bi-building"
                />

                <ProfileField
                  label="Designation"
                  value={user?.designation || "-"}
                  icon="bi-briefcase"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // =========================================================
  // NAVIGATION
  // =========================================================
  const navigationItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "bi-speedometer2",
    },
    {
      id: "attendance",
      label: "Attendance",
      icon: "bi-calendar-check",
    },
    {
      id: "dailyWork",
      label: "Daily Work",
      icon: "bi-journal-text",
    },
    {
      id: "leave",
      label: "Leave Management",
      icon: "bi-calendar-x",
    },
    {
      id: "profile",
      label: "My Profile",
      icon: "bi-person",
    },
  ];

  const currentPageTitle =
    navigationItems.find(
      (item) => item.id === activePage
    )?.label || "Dashboard";

  // =========================================================
  // MAIN LAYOUT
  // =========================================================
  return (
    <div className="d-flex bg-light min-vh-100">
      {/* SIDEBAR */}
      <aside
        className="bg-dark text-white d-flex flex-column p-3"
        style={{
          width: "255px",
          minHeight: "100vh",
          flexShrink: 0,
        }}
      >
        <div className="mb-4">
          <div className="d-flex align-items-center gap-2">
            <div
              className="bg-primary rounded-3 d-flex align-items-center justify-content-center"
              style={{ width: "42px", height: "42px" }}
            >
              <i className="bi bi-person-badge fs-5"></i>
            </div>

            <div>
              <h5 className="fw-bold mb-0">
                Employee Panel
              </h5>
              <small className="text-secondary">
                Self Service Portal
              </small>
            </div>
          </div>
        </div>

        <div className="bg-secondary bg-opacity-10 rounded-3 p-3 mb-3">
          <div className="d-flex align-items-center gap-2">
            <div
              className="bg-primary rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              <i className="bi bi-person"></i>
            </div>

            <div className="overflow-hidden">
              <div className="fw-semibold text-truncate">
                {employeeName}
              </div>
              <small className="text-secondary">
                {employeeId}
              </small>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />

        <nav className="flex-grow-1">
          <small className="text-uppercase text-secondary fw-semibold px-2">
            Menu
          </small>

          <div className="mt-2">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`btn w-100 text-start mb-2 d-flex align-items-center ${
                  activePage === item.id
                    ? "btn-primary"
                    : "btn-dark"
                }`}
                onClick={() => setActivePage(item.id)}
              >
                <i
                  className={`bi ${item.icon} me-3`}
                  style={{ width: "18px" }}
                ></i>
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="pt-3 border-top border-secondary">
          <button
            type="button"
            className="btn btn-danger w-100"
            onClick={onLogout}
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-grow-1 min-vh-100">
        {/* TOP BAR */}
        <header className="bg-white border-bottom px-4 py-3 sticky-top">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold mb-0">
                {currentPageTitle}
              </h5>
              <small className="text-muted">
                {formatDate(today)}
              </small>
            </div>

            <div className="d-flex align-items-center gap-2">
              {isWorking && (
                <span className="badge bg-success-subtle text-success border border-success-subtle">
                  <span className="me-1">●</span>
                  Working
                </span>
              )}

              <div className="text-end d-none d-md-block">
                <div className="fw-semibold">
                  {employeeName}
                </div>
                <small className="text-muted">
                  {user?.designation || "Employee"}
                </small>
              </div>
            </div>
          </div>
        </header>

        <section className="p-4">
          {activePage === "dashboard" && <Dashboard />}
          {activePage === "attendance" && <AttendancePage />}
          {activePage === "dailyWork" && <DailyWorkPage />}
          {activePage === "leave" && <LeaveManagementPage />}
          {activePage === "profile" && <ProfilePage />}
        </section>
      </main>
    </div>
  );
}

// =========================================================
// REUSABLE UI COMPONENTS
// =========================================================
function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h3 className="fw-bold mb-1">{title}</h3>
      <p className="text-muted mb-0">{subtitle}</p>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  tone = "primary",
  footer,
}) {
  const bgClass =
    tone === "success"
      ? "bg-success-subtle text-success"
      : tone === "info"
      ? "bg-info-subtle text-info"
      : tone === "warning"
      ? "bg-warning-subtle text-warning"
      : tone === "secondary"
      ? "bg-secondary-subtle text-secondary"
      : "bg-primary-subtle text-primary";

  return (
    <div className="col-12 col-sm-6 col-xl-3">
      <div className="card border-0 shadow-sm h-100">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <div className="text-muted small fw-semibold mb-2">
                {title}
              </div>

              <div
                className="fw-bold"
                style={{
                  fontSize:
                    typeof value === "string" &&
                    value.length > 14
                      ? "1.25rem"
                      : "1.75rem",
                }}
              >
                {value}
              </div>
            </div>

            <div
              className={`${bgClass} rounded-3 d-flex align-items-center justify-content-center`}
              style={{ width: "46px", height: "46px" }}
            >
              <i className={`bi ${icon} fs-5`}></i>
            </div>
          </div>

          <div className="small text-muted mt-3">
            {footer}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  label,
  icon,
  className,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`btn ${className}`}
      onClick={onClick}
    >
      <i className={`bi ${icon} me-2`}></i>
      {label}
    </button>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="col-6">
      <div className="border rounded-3 p-3">
        <small className="text-muted d-block">
          {label}
        </small>
        <h4 className="fw-bold mb-0 mt-1">
          {value}
        </h4>
      </div>
    </div>
  );
}

function DetailBox({ label, value, icon }) {
  return (
    <div className="col-md-4">
      <div className="border rounded-3 p-3 h-100">
        <div className="d-flex align-items-center gap-2 mb-2">
          <i className={`bi ${icon} text-primary`}></i>
          <small className="text-muted">
            {label}
          </small>
        </div>

        <h5 className="fw-bold mb-0">
          {value}
        </h5>
      </div>
    </div>
  );
}

function ProfileField({ label, value, icon }) {
  return (
    <div className="col-md-6">
      <div className="border rounded-3 p-3 h-100">
        <div className="d-flex align-items-center gap-2 mb-2">
          <i className={`bi ${icon} text-primary`}></i>
          <small className="text-muted">
            {label}
          </small>
        </div>

        <div className="fw-semibold">
          {value}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div className="text-center py-5">
      <div
        className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center"
        style={{ width: "70px", height: "70px" }}
      >
        <i className={`bi ${icon} fs-2 text-muted`}></i>
      </div>

      <p className="text-muted mt-3 mb-0">
        {text}
      </p>
    </div>
  );
}

export default EmployeeDashboard;
