import React from "react";
import Card from "./Card";
import "./DepartmentLeaveStats.css";

const DepartmentLeaveStats = ({
  employees,
  leaveRequests,
}) => {

  const departmentData = {};

  employees.forEach((employee) => {

    departmentData[employee.department] = 0;

  });

  leaveRequests.forEach((request) => {

    if (request.status === "Approved") {

      if (
        departmentData.hasOwnProperty(request.department)
      ) {

        departmentData[request.department]++;

      }

    }

  });

  return (

    <Card title="Department Leave Statistics">

      <div className="department-grid">

        {

          Object.entries(departmentData).map(

            ([department, count]) => (

              <div
                className="department-card"
                key={department}
              >

                <h3>{department}</h3>

                <h1>{count}</h1>

                <p>Approved Leaves</p>

              </div>

            )

          )

        }

      </div>

    </Card>

  );

};

export default DepartmentLeaveStats;
