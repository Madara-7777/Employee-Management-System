import React, { useState } from "react";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeStats from "../components/EmployeeStats";
import EmployeeToolbar from "../components/EmployeeToolbar";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";
import DeleteModal from "../components/DeleteModal";

import Card from "../components/Card";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import { exportEmployeesToExcel } from "../utils/exportExcel";
import { exportEmployeesToPDF } from "../utils/exportPDF";
import Toast from "../components/Toast";


const Employees = ({ employees, setEmployees }) => {

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [searchEmployee, setSearchEmployee] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const [sortAscending, setSortAscending] = useState(true);
  const [salaryAscending, setSalaryAscending] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const employeesPerPage = 5;

  function addEmployee(newEmployee) {
    setEmployees([...employees, newEmployee]);
  }

  function updateEmployee(updatedEmployee) {
    setEmployees(
      employees.map((employee) =>
        employee.id === updatedEmployee.id
          ? updatedEmployee
          : employee
      )
    );

    setEditingEmployee(null);
  }

  function deleteEmployee(employee) {

  setEmployeeToDelete(employee);

  setDeleteModalOpen(true);

}

 function confirmDelete() {

  setEmployees(
    employees.filter(
      (employee) =>
        employee.id !== employeeToDelete.id
    )
  );

  setDeleteModalOpen(false);
  setEmployeeToDelete(null);

  setShowToast(true);

  setTimeout(() => {
    setShowToast(false);
  }, 2500);

}

  function sortEmployees() {

    const sortedEmployees = [...employees].sort((a, b) => {

      if (sortAscending) {
        return a.name.localeCompare(b.name);
      }

      return b.name.localeCompare(a.name);

    });

    setEmployees(sortedEmployees);
    setSortAscending(!sortAscending);

  }

  function sortSalary() {

    const sortedEmployees = [...employees].sort((a, b) => {

      if (salaryAscending) {
        return a.salary - b.salary;
      }

      return b.salary - a.salary;

    });

    setEmployees(sortedEmployees);
    setSalaryAscending(!salaryAscending);

  }

  const filteredEmployees = employees.filter((employee) => {

    const matchesSearch =
      employee.name
        .toLowerCase()
        .includes(searchEmployee.toLowerCase());

    const matchesDepartment =
      selectedDepartment === "All" ||
      employee.department === selectedDepartment;

    return matchesSearch && matchesDepartment;

  });

  const lastEmployee = currentPage * employeesPerPage;
  const firstEmployee = lastEmployee - employeesPerPage;

  const currentEmployees =
    filteredEmployees.slice(
      firstEmployee,
      lastEmployee
    );

  const totalPages =
    Math.ceil(filteredEmployees.length / employeesPerPage);

  return (

    <div className="page-container">

      <PageHeader
        title="Employees"
        subtitle="Manage all employee records"
      />

      <EmployeeStats employees={employees} />

      <Card title="Employee Management">

        <EmployeeToolbar

          sortEmployees={sortEmployees}
          sortAscending={sortAscending}

          sortSalary={sortSalary}
          salaryAscending={salaryAscending}

          editingEmployee={editingEmployee}
          setEditingEmployee={setEditingEmployee}

          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}

          searchEmployee={searchEmployee}
          setSearchEmployee={setSearchEmployee}

        />

<Button
  onClick={() =>
    exportEmployeesToExcel(filteredEmployees)
  }
>
  Export Excel
</Button>

<Button
  onClick={() =>
    exportEmployeesToPDF(filteredEmployees)
  }
>
  Export PDF
</Button>

        <EmployeeTable
  employees={currentEmployees}
  setEditingEmployee={setEditingEmployee}
  setSelectedEmployee={setSelectedEmployee}
  deleteEmployee={deleteEmployee}
  searchEmployee={searchEmployee}
  selectedDepartment={selectedDepartment}
/>

      </Card>

      <EmployeeForm

        addEmployee={addEmployee}

        updateEmployee={updateEmployee}

        editingEmployee={editingEmployee}

      />

      <EmployeeModal

        employee={selectedEmployee}

        onClose={() =>
          setSelectedEmployee(null)
        }

      />

      <DeleteModal

  isOpen={deleteModalOpen}

  employee={employeeToDelete}

  onCancel={() => {

    setDeleteModalOpen(false);

    setEmployeeToDelete(null);

  }}

  onConfirm={confirmDelete}

/>

      <div className="pagination">

        <Button

          onClick={() =>
            setCurrentPage(currentPage - 1)
          }

          disabled={currentPage === 1}

        >
          Previous
        </Button>

        <span>
          Page {currentPage} of {totalPages || 1}
        </span>

        <Button

          onClick={() =>
            setCurrentPage(currentPage + 1)
          }

          disabled={
            currentPage === totalPages ||
            totalPages === 0
          }

        >
          Next
        </Button>

      </div>

<Toast

  show={showToast}

  message="Employee deleted successfully"

/>
    </div>

  );

};

export default Employees;

