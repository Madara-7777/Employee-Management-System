import React from "react";
import Card from "./Card";
import "./LeaveCalendar.css";

const LeaveCalendar = ({ leaveRequests }) => {

  const approvedLeaves = leaveRequests.filter(

    (leave) => leave.status === "Approved"

  );

  return (

    <Card title="📅 Leave Calendar">

      <table className="leave-calendar">

        <thead>

          <tr>

            <th>Employee</th>

            <th>Department</th>

            <th>Leave Type</th>

            <th>From</th>

            <th>To</th>

          </tr>

        </thead>

        <tbody>

          {

            approvedLeaves.length === 0 ? (

              <tr>

                <td

                  colSpan="5"

                  className="calendar-empty"

                >

                  No Approved Leaves

                </td>

              </tr>

            ) : (

              approvedLeaves.map((leave) => (

                <tr key={leave.id}>

                  <td>{leave.employeeName}</td>

                  <td>{leave.department}</td>

                  <td>{leave.leaveType}</td>

                  <td>{leave.fromDate}</td>

                  <td>{leave.toDate}</td>

                </tr>

              ))

            )

          }

        </tbody>

      </table>

    </Card>

  );

};

export default LeaveCalendar;