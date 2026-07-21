import React from "react";

import "./Dashboard.css";

import DashboardHeader from "../components/DashboardHeader";
import DashboardCards from "../components/DashboardCards";
import TodayTasks from "../components/TodayTasks";
import PerformanceCard from "../components/PerformanceCard";
import RecentActivity from "../components/RecentActivity";

const Dashboard = ({
  employees = [],
  attendance = {},
  leaveRequests = [],
  payrollData = [],
}) => {

  return (

    <div className="dashboard-page">

      <DashboardHeader />

      <DashboardCards
        employees={employees}
        attendance={attendance}
        leaveRequests={leaveRequests}
        payroll={payrollData}
      />

      <div className="dashboard-middle">

        <TodayTasks
          employees={employees}
          attendance={attendance}
          leaveRequests={leaveRequests}
        />

        <PerformanceCard
          employees={employees}
          attendance={attendance}
        />

      </div>

      <RecentActivity
        employees={employees}
        attendance={attendance}
        leaveRequests={leaveRequests}
      />

    </div>

  );

};

export default Dashboard;