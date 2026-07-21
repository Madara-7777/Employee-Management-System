import React from "react";
import Button from "./Button";
import "./EmployeeToolbar.css";

const EmployeeToolbar = ({
  sortEmployees,
  sortAscending,
  sortSalary,
  salaryAscending,
  editingEmployee,
  setEditingEmployee,
  selectedDepartment,
  setSelectedDepartment,
  searchEmployee,
  setSearchEmployee,
}) => {
  return (
    <div className="toolbar">

      <Button onClick={sortEmployees}>
        {sortAscending ? "A → Z" : "Z → A"}
      </Button>

      <Button onClick={sortSalary}>
        {salaryAscending ? "Salary ↑" : "Salary ↓"}
      </Button>

      {editingEmployee && (
        <Button onClick={() => setEditingEmployee(null)}>
          Cancel Edit
        </Button>
      )}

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
      </select>

      <input
        type="text"
        placeholder="Search employee..."
        value={searchEmployee}
        onChange={(e) =>
          setSearchEmployee(e.target.value)
        }
      />

    </div>
  );
};

export default EmployeeToolbar;