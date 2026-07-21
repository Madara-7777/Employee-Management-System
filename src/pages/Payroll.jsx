import React, { useState, useEffect } from "react";

import PageHeader from "../components/PageHeader";
import PayrollToolbar from "../components/PayrollToolbar";
import PayrollStats from "../components/PayrollStats";
import PayrollTable from "../components/PayrollTable";

import "./Payroll.css";

const Payroll = ({ employees }) => {

  const [payrollData, setPayrollData] = useState([]);

  const [searchEmployee, setSearchEmployee] = useState("");

  useEffect(() => {

    const savedPayroll = localStorage.getItem("payroll");

    if (savedPayroll) {

      setPayrollData(JSON.parse(savedPayroll));

    } else {

      const defaultPayroll = employees.map((employee) => ({

        id: employee.id,

        name: employee.name,

        department: employee.department,

        basicSalary: employee.salary,

        bonus: 0,

        deduction: 0,

        netSalary: employee.salary,

      }));

      setPayrollData(defaultPayroll);

    }

  }, [employees]);

  useEffect(() => {

    localStorage.setItem(

      "payroll",

      JSON.stringify(payrollData)

    );

  }, [payrollData]);

  const filteredPayroll = payrollData.filter((employee) =>

    employee.name

      .toLowerCase()

      .includes(searchEmployee.toLowerCase())

  );

  return (

    <div className="payroll-page">

      <PageHeader

        title="Payroll"

        subtitle="Manage employee salaries and payroll."

      />

      <PayrollToolbar

        searchEmployee={searchEmployee}

        setSearchEmployee={setSearchEmployee}

        payrollData={filteredPayroll}

      />

      <PayrollStats

        payrollData={filteredPayroll}

      />

      <PayrollTable

        payrollData={filteredPayroll}

        setPayrollData={setPayrollData}

      />

    </div>

  );

};

export default Payroll;