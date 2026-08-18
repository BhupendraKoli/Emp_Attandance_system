import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const success = onLogin(
      email,
      password
    );

    if (!success) {
      setError(
        "Invalid email or password."
      );
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">

      <div
        className="card shadow border-0"
        style={{
          width: "420px",
          maxWidth: "90%",
        }}
      >

        <div className="card-body p-5">

          {/* TITLE */}

          <div className="text-center mb-4">

            <div
              className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              style={{
                width: "65px",
                height: "65px",
              }}
            >
              <i className="bi bi-person-check fs-2"></i>
            </div>

            <h3 className="fw-bold">
              Employee Attendance
            </h3>

            <p className="text-muted">
              Login to your account
            </p>

          </div>


          {/* ERROR */}

          {error && (
            <div className="alert alert-danger">
              <i className="bi bi-exclamation-circle me-2"></i>
              {error}
            </div>
          )}


          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="mb-3">

              <label className="form-label fw-semibold">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="mb-4">

              <label className="form-label fw-semibold">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>


            {/* LOGIN */}

            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
            >

              <i className="bi bi-box-arrow-in-right me-2"></i>

              Login

            </button>

          </form>


          {/* DEMO ACCOUNTS */}

          <div className="mt-4">

            <div className="alert alert-info">

              <strong>
                Admin
              </strong>

              <br />

              Email:
              <code> admin@demo.com</code>

              <br />

              Password:
              <code> admin123</code>

            </div>

            <div className="alert alert-secondary">

              <strong>
                Employee
              </strong>

              <br />

              Email:
              <code> employee@demo.com</code>

              <br />

              Password:
              <code> employee123</code>

            </div>

            <div className="alert alert-warning mb-0">

              <strong>
                Manager
              </strong>

              <br />

              Email:
              <code> manager@demo.com</code>

              <br />

              Password:
              <code> manager123</code>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;