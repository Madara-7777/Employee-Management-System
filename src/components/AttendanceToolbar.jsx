import React from "react";
import "./AttendanceToolbar.css";

const AttendanceToolbar = ({
  searchEmployee,
  setSearchEmployee,
  selectedDepartment,
  setSelectedDepartment,
  selectedDate,
  setSelectedDate,
}) => {

  return (

    <div className="attendance-toolbar">

      <input
        type="text"
        placeholder="Search Employee..."
        value={searchEmployee}
        onChange={(e) =>
          setSearchEmployee(e.target.value)
        }
      />

      <select
        value={selectedDepartment}
        onChange={(e) =>
          setSelectedDepartment(e.target.value)
        }
      >

        <option value="All">All Departments</option>

        <option value="IT">IT</option>

        <option value="HR">HR</option>

        <option value="Admin">Admin</option>

        <option value="Finance">Finance</option>

      </select>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) =>
          setSelectedDate(e.target.value)
        }
      />

    </div>

  );

};

export default AttendanceToolbar;