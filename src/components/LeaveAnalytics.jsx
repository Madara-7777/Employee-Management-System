import React from "react";
import Card from "./Card";
import "./LeaveAnalytics.css";

const LeaveAnalytics = ({ leaveRequests }) => {

  const approvedLeaves = leaveRequests.filter(

    (leave) => leave.status === "Approved"

  );

  const leaveTypeCount = {

    Casual: 0,

    Sick: 0,

    Vacation: 0,

    Emergency: 0,

  };

  const employeeLeaveCount = {};

  approvedLeaves.forEach((leave) => {

    if (leaveTypeCount[leave.leaveType] !== undefined) {

      leaveTypeCount[leave.leaveType]++;

    }

    if (!employeeLeaveCount[leave.employeeName]) {

      employeeLeaveCount[leave.employeeName] = 0;

    }

    employeeLeaveCount[leave.employeeName]++;

  });

  let mostUsedLeaveType = "None";

  let highestLeaveType = 0;

  Object.entries(leaveTypeCount).forEach(

    ([type, count]) => {

      if (count > highestLeaveType) {

        highestLeaveType = count;

        mostUsedLeaveType = type;

      }

    }

  );

  let employeeOfLeaves = "None";

  let highestLeaves = 0;

  Object.entries(employeeLeaveCount).forEach(

    ([employee, count]) => {

      if (count > highestLeaves) {

        highestLeaves = count;

        employeeOfLeaves = employee;

      }

    }

  );

  return (

    <div className="leave-analytics-grid">

      <Card title="🔥 Most Used Leave Type">

        <div className="analytics-box">

          <h2>{mostUsedLeaveType}</h2>

          <p>{highestLeaveType} Approved Leaves</p>

        </div>

      </Card>

      <Card title="👑 Maximum Leave Taken">

        <div className="analytics-box">

          <h2>{employeeOfLeaves}</h2>

          <p>{highestLeaves} Approved Leaves</p>

        </div>

      </Card>

    </div>

  );

};

export default LeaveAnalytics;
