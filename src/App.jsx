import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Reports from "./pages/Reports";

function App() {

  const defaultEmployees = [
    {
      id: 1,
      name: "Mani",
      department: "IT",
      salary: 25000,
    },
    {
      id: 2,
      name: "Rahul",
      department: "HR",
      salary: 30000,
    },
    {
      id: 3,
      name: "Priya",
      department: "Admin",
      salary: 28000,
    },
  ];

  const [employees, setEmployees] = useState(() => {

    const savedEmployees =
      localStorage.getItem("employees");

    return savedEmployees
      ? JSON.parse(savedEmployees)
      : defaultEmployees;

  });

  useEffect(() => {

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

  }, [employees]);

  const [activities, setActivities] = useState([
    {
      id: 1,
      text: "✔ Rahul marked Present",
    },
    {
      id: 2,
      text: "📝 Priya applied Leave",
    },
    {
      id: 3,
      text: "💰 Payroll updated",
    },
    {
      id: 4,
      text: "📊 Monthly report generated",
    },
  ]);

  function addActivity(text) {

    setActivities(previous => [

      {
        id: Date.now(),
        text,
      },

      ...previous,

    ]);

  }

  return (

    <>

      <Header />

      <div className="layout">

        <Sidebar />

        <div className="content">

          <Routes>

            <Route

              path="/"

              element={

                <Dashboard

                  employees={employees}

                  activities={activities}

                />

              }

            />

            <Route

              path="/employees"

              element={

                <Employees

                  employees={employees}

                  setEmployees={setEmployees}

                  addActivity={addActivity}

                />

              }

            />

            <Route

              path="/attendance"

              element={

                <Attendance

                  employees={employees}

                  addActivity={addActivity}

                />

              }

            />

            <Route

              path="/leave"

              element={

                <Leave

                  employees={employees}

                  addActivity={addActivity}

                />

              }

            />

            <Route

              path="/payroll"

              element={

                <Payroll

                  employees={employees}

                  addActivity={addActivity}

                />

              }

            />

            <Route

              path="/reports"

              element={

                <Reports

                  employees={employees}

                  addActivity={addActivity}

                />

              }

            />

          </Routes>

        </div>

      </div>

    </>

  );

}

export default App;