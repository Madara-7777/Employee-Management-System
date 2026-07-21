import React from "react";
import Button from "./Button";
import "./LeaveToolbar.css";

import { exportEmployeesToExcel } from "../utils/exportExcel";
import { exportEmployeesToPDF } from "../utils/exportPDF";

const LeaveToolbar = ({
  leaveRequests,
  searchEmployee,
  setSearchEmployee,
  selectedStatus,
  setSelectedStatus,
}) => {

  function resetFilters() {

    setSearchEmployee("");

    setSelectedStatus("All");

  }

  return (

    <div className="leave-toolbar">

      <input

        type="text"

        placeholder="Search Employee..."

        value={searchEmployee}

        onChange={(e) =>
          setSearchEmployee(e.target.value)
        }

      />

      <select

        value={selectedStatus}

        onChange={(e) =>
          setSelectedStatus(e.target.value)
        }

      >

        <option value="All">All Status</option>

        <option value="Pending">Pending</option>

        <option value="Approved">Approved</option>

        <option value="Rejected">Rejected</option>

      </select>

      <Button

        onClick={() =>
          exportEmployeesToExcel(leaveRequests)
        }

      >

        Export Excel

      </Button>

      <Button

        onClick={() =>
          exportEmployeesToPDF(leaveRequests)
        }

      >

        Export PDF

      </Button>

      <Button onClick={resetFilters}>

        Reset

      </Button>

    </div>

  );

};

export default LeaveToolbar;
