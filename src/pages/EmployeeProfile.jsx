import { useState } from "react";

function EmployeeProfile() {
  const [profile, setProfile] = useState(() => {
    const savedProfile =
      localStorage.getItem("employeeProfile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "Rahul Patil",
          employeeId: "EMP001",
          email: "employee@demo.com",
          mobile: "9876543210",
          department: "Sales",
          designation: "Sales Executive",
          joiningDate: "01/06/2026",
          manager: "Amit Sharma",
        };
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = () => {
    localStorage.setItem(
      "employeeProfile",
      JSON.stringify(profile)
    );

    setEditing(false);

    alert("Profile updated successfully!");
  };

  return (
    <div>

      {/* HEADER */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h3 className="fw-bold">
            <i className="bi bi-person-circle me-2"></i>
            My Profile
          </h3>

          <p className="text-muted">
            View and manage your employee information.
          </p>
        </div>

        {!editing && (
          <button
            className="btn btn-primary"
            onClick={() => setEditing(true)}
          >
            <i className="bi bi-pencil me-2"></i>
            Edit Profile
          </button>
        )}

      </div>


      {/* PROFILE CARD */}

      <div className="card shadow-sm border-0">

        <div className="card-body p-4">

          {/* PROFILE HEADER */}

          <div className="text-center mb-4">

            <div
              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
              style={{
                width: "100px",
                height: "100px",
                fontSize: "40px",
              }}
            >
              <i className="bi bi-person"></i>
            </div>

            <h4 className="fw-bold mb-1">
              {profile.name}
            </h4>

            <p className="text-muted">
              {profile.designation}
            </p>

          </div>


          {/* PROFILE INFORMATION */}

          <div className="row g-4">

            {/* NAME */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Full Name
              </label>

              {editing ? (
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={profile.name}
                  onChange={handleChange}
                />
              ) : (
                <p className="form-control-plaintext">
                  {profile.name}
                </p>
              )}

            </div>


            {/* EMPLOYEE ID */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Employee ID
              </label>

              <p className="form-control-plaintext">
                {profile.employeeId}
              </p>

            </div>


            {/* EMAIL */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Email
              </label>

              {editing ? (
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={profile.email}
                  onChange={handleChange}
                />
              ) : (
                <p className="form-control-plaintext">
                  {profile.email}
                </p>
              )}

            </div>


            {/* MOBILE */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Mobile Number
              </label>

              {editing ? (
                <input
                  type="tel"
                  name="mobile"
                  className="form-control"
                  value={profile.mobile}
                  onChange={handleChange}
                />
              ) : (
                <p className="form-control-plaintext">
                  {profile.mobile}
                </p>
              )}

            </div>


            {/* DEPARTMENT */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Department
              </label>

              <p className="form-control-plaintext">
                {profile.department}
              </p>

            </div>


            {/* DESIGNATION */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Designation
              </label>

              <p className="form-control-plaintext">
                {profile.designation}
              </p>

            </div>


            {/* JOINING DATE */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Joining Date
              </label>

              <p className="form-control-plaintext">
                {profile.joiningDate}
              </p>

            </div>


            {/* MANAGER */}

            <div className="col-md-6">

              <label className="form-label fw-semibold">
                Reporting Manager
              </label>

              <p className="form-control-plaintext">
                {profile.manager}
              </p>

            </div>

          </div>


          {/* SAVE / CANCEL */}

          {editing && (

            <div className="mt-4 pt-3 border-top">

              <button
                className="btn btn-success me-2"
                onClick={saveProfile}
              >
                <i className="bi bi-check-lg me-2"></i>
                Save Changes
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  setEditing(false)
                }
              >
                Cancel
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default EmployeeProfile;