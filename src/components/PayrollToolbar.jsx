import React from "react";
import Button from "./Button";
import "./PayrollToolbar.css";

import { exportEmployeesToExcel } from "../utils/exportExcel";
import { exportEmployeesToPDF } from "../utils/exportPDF";

const PayrollToolbar = ({
  searchEmployee,
  setSearchEmployee,
  payrollData,
}) => {

  function resetSearch() {

    setSearchEmployee("");

  }

  return (

    <div className="payroll-toolbar">

      <input

        type="text"

        placeholder="Search Employee..."

        value={searchEmployee}

        onChange={(e) =>
          setSearchEmployee(e.target.value)
        }

      />

      <Button
        onClick={() =>
          exportEmployeesToExcel(payrollData)
        }
      >
        Export Excel
      </Button>

      <Button
        onClick={() =>
          exportEmployeesToPDF(payrollData)
        }
      >
        Export PDF
      </Button>

      <Button onClick={resetSearch}>

        Reset

      </Button>

    </div>

  );

};

export default PayrollToolbar;