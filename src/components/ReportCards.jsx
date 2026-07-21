import React from "react";
import Card from "./Card";
import Button from "./Button";
import "./ReportCards.css";

import { exportEmployeesToExcel } from "../utils/exportExcel";
import { exportEmployeesToPDF } from "../utils/exportPDF";

const ReportCards = ({
  employees = [],
  attendance = {},
  leaveRequests = [],
  payrollData = [],
}) => {

  const reports = [

    {
      title: "👥 Employee Report",
      description: "Employee information and records.",
      data: employees,
    },

    {
      title: "📅 Attendance Report",
      description: "Daily employee attendance.",
      data: attendance,
    },

    {
      title: "📝 Leave Report",
      description: "Leave request details.",
      data: leaveRequests,
    },

    {
      title: "💰 Payroll Report",
      description: "Salary and payroll records.",
      data: payrollData,
    },

  ];

  return (

    <div className="report-cards">

      {

        reports.map((report, index) => (

          <Card
            key={index}
            title={report.title}
          >

            <p className="report-description">

              {report.description}

            </p>

            <div className="report-buttons">

              <Button
  onClick={() =>
    alert(`${report.title} Opened`)
  }
>
  View
</Button>

              <Button

                onClick={() =>

                  exportEmployeesToExcel(report.data)

                }

              >

                Excel

              </Button>

              <Button

                onClick={() =>

                  exportEmployeesToPDF(report.data)

                }

              >

                PDF

              </Button>

            </div>

          </Card>

        ))

      }

    </div>

  );

};

export default ReportCards;
