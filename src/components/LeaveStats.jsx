import React from "react";
import Card from "./Card";
import "./LeaveStats.css";

const LeaveStats = ({ leaveRequests }) => {

  const totalRequests = leaveRequests.length;

  const pendingRequests = leaveRequests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedRequests = leaveRequests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedRequests = leaveRequests.filter(
    (request) => request.status === "Rejected"
  ).length;

  return (

    <div className="leave-stats">

      <Card title="📋 Total Requests">

        <h2>{totalRequests}</h2>

      </Card>

      <Card title="🟡 Pending">

        <h2>{pendingRequests}</h2>

      </Card>

      <Card title="🟢 Approved">

        <h2>{approvedRequests}</h2>

      </Card>

      <Card title="🔴 Rejected">

        <h2>{rejectedRequests}</h2>

      </Card>

    </div>

  );

};

export default LeaveStats;
