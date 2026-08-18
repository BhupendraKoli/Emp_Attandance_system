import { useState } from "react";

import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Reports from "./pages/Reports";

function App() {

  const [user, setUser] = useState(null);


  // =====================================================
  // LOGIN
  // =====================================================

  const handleLogin = (email, password) => {

    // =====================================================
    // ADMIN LOGIN
    // =====================================================

    if (
      email === "admin@demo.com" &&
      password === "admin123"
    ) {

      setUser({
        role: "admin",
        email: email,
      });

      return true;
    }


    // =====================================================
    // DEMO MANAGER LOGIN
    // =====================================================

    if (
      email === "manager@demo.com" &&
      password === "manager123"
    ) {

      setUser({
        role: "manager",
        email: email,
      });

      return true;
    }


    // =====================================================
    // LOAD EMPLOYEES / MANAGERS
    // =====================================================

    const employees =
      JSON.parse(
        localStorage.getItem("employees")
      ) || [];


    // =====================================================
    // FIND USER
    // =====================================================

    const foundUser =
      employees.find(
        (employee) =>
          employee.email.toLowerCase() ===
            email.toLowerCase() &&
          employee.password === password
      );


    // =====================================================
    // USER NOT FOUND
    // =====================================================

    if (!foundUser) {

      return false;

    }


    // =====================================================
    // CHECK ACTIVE STATUS
    // =====================================================

    if (
      foundUser.status !== "Active"
    ) {

      alert(
        "This account is inactive. Please contact Admin."
      );

      return false;

    }


    // =====================================================
    // MANAGER LOGIN
    // =====================================================

    if (
      foundUser.role === "Manager"
    ) {

      setUser({

        role: "manager",

        email:
          foundUser.email,

        employeeId:
          foundUser.employeeId,

        name:
          foundUser.name,

        department:
          foundUser.department,

        designation:
          foundUser.designation,

      });

      return true;

    }


    // =====================================================
    // EMPLOYEE LOGIN
    // =====================================================

    if (
      foundUser.role === "Employee"
    ) {

      setUser({

        role: "employee",

        email:
          foundUser.email,

        employeeId:
          foundUser.employeeId,

        name:
          foundUser.name,

        department:
          foundUser.department,

        designation:
          foundUser.designation,

      });

      return true;

    }


    // =====================================================
    // INVALID ROLE
    // =====================================================

    return false;

  };


  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {

    setUser(null);

  };


  // =====================================================
  // LOGIN PAGE
  // =====================================================

  if (!user) {

    return (
      <Login
        onLogin={handleLogin}
      />
    );

  }


  // =====================================================
  // EMPLOYEE DASHBOARD
  // =====================================================

  if (
    user.role === "employee"
  ) {

    return (
      <EmployeeDashboard
        onLogout={handleLogout}
        user={user}
      />
    );

  }


  // =====================================================
  // MANAGER DASHBOARD
  // =====================================================

  if (
    user.role === "manager"
  ) {

    return (
      <ManagerDashboard
        onLogout={handleLogout}
        user={user}
      />
    );

  }


  // =====================================================
  // ADMIN DASHBOARD
  // =====================================================

  if (
    user.role === "admin"
  ) {

    return (
      <AdminDashboard
        onLogout={handleLogout}
      />
    );

  }


  return null;

}

export default App;