import React from "react";
import "./AttendanceHistory.css";

const AttendanceHistory = ({
  employees,
  attendance,
}) => {

  const history = Object.keys(attendance).map((key) => {

    const parts = key.split("-");

    const date =
      `${parts[0]}-${parts[1]}-${parts[2]}`;

    const employeeId = Number(parts[3]);

    const employee = employees.find(
      (emp) => emp.id === employeeId
    );

    return {

      date,

      employeeName: employee
        ? employee.name
        : "Unknown",

      department: employee
        ? employee.department
        : "-",

      status: attendance[key],

    };

  });

  history.sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (

    <div className="attendance-history">

      <h2>Attendance History</h2>

      <table>

        <thead>

          <tr>

            <th>Date</th>

            <th>Employee</th>

            <th>Department</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {history.length === 0 ? (

            <tr>

              <td
                colSpan="4"
                className="empty-history"
              >

                No attendance history available.

              </td>

            </tr>

          ) : (

            history.map((record, index) => (

              <tr key={index}>

                <td>{record.date}</td>

                <td>{record.employeeName}</td>

                <td>{record.department}</td>

                <td>

                  <span
                    className={`history-status ${record.status
                      .replace(/\s/g, "")
                      .toLowerCase()}`}
                  >

                    {record.status}

                  </span>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

};

export default AttendanceHistory;

