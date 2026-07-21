import React from "react";
import "./PerfectAttendance.css";

const PerfectAttendance = ({
  employees,
  attendance,
}) => {

  function attendancePercentage(employeeId) {

    let total = 0;
    let present = 0;

    Object.keys(attendance).forEach((key) => {

      const parts = key.split("-");

      const id = Number(parts[3]);

      if (id === employeeId) {

        total++;

        if (attendance[key] === "Present") {

          present++;

        }

      }

    });

    if (total === 0) {

      return 0;

    }

    return Math.round((present / total) * 100);

  }

  const perfectEmployees = employees.filter((employee) => {

    return attendancePercentage(employee.id) === 100;

  });

  return (

    <div className="perfect-attendance">

      <h2>🏆 Perfect Attendance Awards</h2>

      {

        perfectEmployees.length === 0 ? (

          <div className="no-awards">

            <h3>No Perfect Attendance Yet</h3>

            <p>

              Employees with 100% attendance will
              automatically appear here.

            </p>

          </div>

        ) : (

          <div className="award-grid">

            {

              perfectEmployees.map((employee) => (

                <div
                  className="award-card"
                  key={employee.id}
                >

                  <div className="award-icon">

                    🥇

                  </div>

                  <h3>

                    {employee.name}

                  </h3>

                  <p>

                    {employee.department}

                  </p>

                  <div className="award-badge">

                    ⭐ Perfect Attendance

                  </div>

                </div>

              ))

            }

          </div>

        )

      }

    </div>

  );

};

export default PerfectAttendance;