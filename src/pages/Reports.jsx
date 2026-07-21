import React from "react";

import PageHeader from "../components/PageHeader";
import ReportSummary from "../components/ReportSummary";
import ReportCards from "../components/ReportCards";

import "./Reports.css";

const Reports = ({
  employees,
  attendance,
  leaveRequests,
  payrollData,
}) => {

  return (

    <div className="reports-page">

      <PageHeader
        title="Reports"
        subtitle="View employee management reports."
      />

      <ReportSummary

        employees={employees}

        attendance={attendance}

        leaveRequests={leaveRequests}

        payrollData={payrollData}

      />

      <ReportCards

        employees={employees}

        attendance={attendance}

        leaveRequests={leaveRequests}

        payrollData={payrollData}

      />

    </div>

  );

};

export default Reports;