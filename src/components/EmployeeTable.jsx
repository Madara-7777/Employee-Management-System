import React from "react";
import "./EmployeeTable.css";

import Button from "./Button";

const EmployeeTable = ({
  employees,
  setEditingEmployee,
  setSelectedEmployee,
  deleteEmployee,
}) => {
  return (
    <div className="employee-table-wrapper">

      <table className="employee-table">

        <thead>

          <tr>

            <th>Employee</th>

            <th>ID</th>

            <th>Department</th>

            <th>Email</th>

            <th>Phone</th>

            <th>Salary</th>

            <th>Status</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {employees.length === 0 ? (

            <tr>

              <td colSpan="8" className="empty-row">

                No Employees Found

              </td>

            </tr>

          ) : (

            employees.map((employee) => (

              <tr key={employee.id}>

                <td>

                  <div className="employee-info">

                    <div className="avatar">

                      {employee.name.charAt(0)}

                    </div>

                    <div>

                      <h4>{employee.name}</h4>

                      <small>{employee.joinDate}</small>

                    </div>

                  </div>

                </td>

                <td>{employee.employeeId}</td>

                <td>{employee.department}</td>

                <td>{employee.email}</td>

                <td>{employee.phone}</td>

                <td>

                  ₹{Number(employee.salary).toLocaleString()}

                </td>

                <td>

                  <span
                    className={
                      employee.status === "Active"
                        ? "badge active"
                        : "badge inactive"
                    }
                  >
                    {employee.status}
                  </span>

                </td>

                <td>

                  <div className="action-buttons">

                    <Button
                      onClick={() =>
                        setSelectedEmployee(employee)
                      }
                    >
                      View
                    </Button>

                    <Button
                      onClick={() =>
                        setEditingEmployee(employee)
                      }
                    >
                      Edit
                    </Button>

        <Button
  className="danger"
  onClick={() => deleteEmployee(employee)}
>
  Delete
</Button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeTable;