import React, { useState, useEffect } from "react";

import "./Attendance.css";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";

import AttendanceHistory from "../components/AttendanceHistory";
import AttendancePercentage from "../components/AttendancePercentage";
import PerfectAttendance from "../components/PerfectAttendance";
import EmployeeOfMonth from "../components/EmployeeOfMonth";

const Attendance = ({ employees = [] }) => {

  const today = new Date().toISOString().split("T")[0];

  const [selectedDate, setSelectedDate] = useState(today);

  const [attendance, setAttendance] = useState({});

  useEffect(() => {

    const savedAttendance = localStorage.getItem("attendance");

    if (savedAttendance) {

      setAttendance(JSON.parse(savedAttendance));

    }

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "attendance",
      JSON.stringify(attendance)
    );

  }, [attendance]);

  function markAttendance(employeeId, status) {

    setAttendance({

      ...attendance,

      [`${selectedDate}-${employeeId}`]: status,

    });

  }

  function getStatus(employeeId) {

    return (

      attendance[
        `${selectedDate}-${employeeId}`
      ] || "Not Marked"

    );

  }

  const presentCount = employees.filter(

    (employee) =>

      getStatus(employee.id) === "Present"

  ).length;

  const absentCount = employees.filter(

    (employee) =>

      getStatus(employee.id) === "Absent"

  ).length;

  const leaveCount = employees.filter(

    (employee) =>

      getStatus(employee.id) === "Leave"

  ).length;

  const lateCount = employees.filter(

    (employee) =>

      getStatus(employee.id) === "Late"

  ).length;

  return (

    <div className="attendance-page">

      <PageHeader

        title="Attendance"

        subtitle="Manage daily employee attendance."

      />

      <div className="attendance-top">

        <label>

          Attendance Date

          <input

            type="date"

            value={selectedDate}

            onChange={(e) =>
              setSelectedDate(e.target.value)
            }

          />

        </label>

      </div>

      <div className="attendance-summary">

        <Card title="🟢 Present">

          <h2>{presentCount}</h2>

        </Card>

        <Card title="🔴 Absent">

          <h2>{absentCount}</h2>

        </Card>

        <Card title="🏖 Leave">

          <h2>{leaveCount}</h2>

        </Card>

        <Card title="⏰ Late">

          <h2>{lateCount}</h2>

        </Card>

      </div>

      <Card title="Employee Attendance">

        <table className="attendance-table">

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Department</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {employees.map((employee) => (

              <tr key={employee.id}>

                <td>{employee.id}</td>

                <td>{employee.name}</td>

                <td>{employee.department}</td>

                <td>

                  <span

                    className={`status ${getStatus(employee.id)
                      .replace(/\s/g, "")
                      .toLowerCase()}`}

                  >

                    {getStatus(employee.id)}

                  </span>

                </td>

                <td>

                  <div className="attendance-buttons">

                    <Button
                      onClick={() =>
                        markAttendance(employee.id, "Present")
                      }
                    >
                      Present
                    </Button>

                    <Button
                      onClick={() =>
                        markAttendance(employee.id, "Absent")
                      }
                    >
                      Absent
                    </Button>

                    <Button
                      onClick={() =>
                        markAttendance(employee.id, "Leave")
                      }
                    >
                      Leave
                    </Button>

                    <Button
                      onClick={() =>
                        markAttendance(employee.id, "Late")
                      }
                    >
                      Late
                    </Button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </Card>

      <AttendanceHistory

        employees={employees}

        attendance={attendance}

      />

      <AttendancePercentage

        employees={employees}

        attendance={attendance}

      />

      <PerfectAttendance

        employees={employees}

        attendance={attendance}

      />

      <EmployeeOfMonth

        employees={employees}

        attendance={attendance}

      />

    </div>

  );

};

export default Attendance;