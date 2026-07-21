import React from "react";
import "./EmployeeOfMonth.css";

const EmployeeOfMonth = ({
  employees,
  attendance,
}) => {

  function calculateScore(employeeId) {

    let score = 0;

    Object.keys(attendance).forEach((key) => {

      const parts = key.split("-");

      const id = Number(parts[3]);

      if (id === employeeId) {

        switch (attendance[key]) {

          case "Present":
            score += 10;
            break;

          case "Late":
            score += 5;
            break;

          case "Leave":
            score += 2;
            break;

          case "Absent":
            score -= 5;
            break;

          default:
            break;

        }

      }

    });

    return score;

  }

  let bestEmployee = null;

  let highestScore = -9999;

  employees.forEach((employee) => {

    const score = calculateScore(employee.id);

    if (score > highestScore) {

      highestScore = score;

      bestEmployee = employee;

    }

  });

  return (

    <div className="employee-month">

      <h2>

        👑 Employee of the Month

      </h2>

      {

        bestEmployee ? (

          <div className="employee-month-card">

            <div className="employee-avatar">

              👤

            </div>

            <h3>

              {bestEmployee.name}

            </h3>

            <p>

              Department : {bestEmployee.department}

            </p>

            <h1>

              ⭐ {highestScore} Points

            </h1>

            <div className="winner-badge">

              🏆 Outstanding Performance

            </div>

          </div>

        ) : (

          <div className="no-month">

            No Attendance Data Available

          </div>

        )

      }

    </div>

  );

};

export default EmployeeOfMonth;
