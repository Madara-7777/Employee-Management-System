import React from "react";
import "./AttendancePercentage.css";

const AttendancePercentage = ({
  employees,
  attendance,
}) => {

  function calculatePercentage(employeeId) {

    let totalDays = 0;
    let presentDays = 0;

    Object.keys(attendance).forEach((key) => {

      const parts = key.split("-");

      const id = Number(parts[3]);

      if (id === employeeId) {

        totalDays++;

        if (
          attendance[key] === "Present"
        ) {

          presentDays++;

        }

      }

    });

    if (totalDays === 0) {

      return 0;

    }

    return Math.round(
      (presentDays / totalDays) * 100
    );

  }

  return (

    <div className="attendance-percentage">

      <h2>Attendance Percentage</h2>

      <table>

        <thead>

          <tr>

            <th>Employee</th>

            <th>Department</th>

            <th>Attendance</th>

          </tr>

        </thead>

        <tbody>

          {employees.map((employee) => {

            const percentage =
              calculatePercentage(employee.id);

            return (

              <tr key={employee.id}>

                <td>{employee.name}</td>

                <td>{employee.department}</td>

                <td>

                  <div className="progress">

                    <div

                      className="progress-fill"

                      style={{

                        width: `${percentage}%`,

                      }}

                    >

                      {percentage}%

                    </div>

                  </div>

                </td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>

  );

};

export default AttendancePercentage;