import React from "react";
import Card from "./Card";
import "./PayrollStats.css";

const PayrollStats = ({ payrollData }) => {

  const totalEmployees = payrollData.length;

  const totalPayroll = payrollData.reduce(

    (total, employee) =>

      total + Number(employee.netSalary || 0),

    0

  );

  const totalBonus = payrollData.reduce(

    (total, employee) =>

      total + Number(employee.bonus || 0),

    0

  );

  const totalDeduction = payrollData.reduce(

    (total, employee) =>

      total + Number(employee.deduction || 0),

    0

  );

  return (

    <div className="payroll-stats">

      <Card title="💰 Total Payroll">

        <h2>

          ₹{totalPayroll.toLocaleString()}

        </h2>

      </Card>

      <Card title="👥 Employees">

        <h2>

          {totalEmployees}

        </h2>

      </Card>

      <Card title="🎁 Bonus">

        <h2>

          ₹{totalBonus.toLocaleString()}

        </h2>

      </Card>

      <Card title="📉 Deduction">

        <h2>

          ₹{totalDeduction.toLocaleString()}

        </h2>

      </Card>

    </div>

  );

};

export default PayrollStats;
