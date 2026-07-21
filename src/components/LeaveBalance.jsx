import React from "react";
import Card from "./Card";
import "./LeaveBalance.css";

const LeaveBalance = ({
  employees,
  leaveRequests,
}) => {

  function getBalance(employeeId) {

    let casual = 12;
    let sick = 10;
    let vacation = 15;

    leaveRequests.forEach((request) => {

      if (

        request.employeeId === employeeId &&

        request.status === "Approved"

      ) {

        switch (request.leaveType) {

          case "Casual":

            casual--;

            break;

          case "Sick":

            sick--;

            break;

          case "Vacation":

            vacation--;

            break;

          default:

            break;

        }

      }

    });

    return {

      casual,

      sick,

      vacation,

    };

  }

  return (

    <Card title="Leave Balance">

      <table className="leave-balance-table">

        <thead>

          <tr>

            <th>Employee</th>

            <th>Department</th>

            <th>Casual</th>

            <th>Sick</th>

            <th>Vacation</th>

          </tr>

        </thead>

        <tbody>

          {

            employees.map((employee) => {

              const balance =

                getBalance(employee.id);

              return (

                <tr key={employee.id}>

                  <td>{employee.name}</td>

                  <td>{employee.department}</td>

                  <td>{balance.casual}</td>

                  <td>{balance.sick}</td>

                  <td>{balance.vacation}</td>

                </tr>

              );

            })

          }

        </tbody>

      </table>

    </Card>

  );

};

export default LeaveBalance;