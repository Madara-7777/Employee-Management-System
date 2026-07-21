import React from "react";
import "./EmployeeModal.css";
import Button from "./Button";

const EmployeeModal = ({ employee, onClose }) => {

  if (!employee) return null;

  return (

    <div className="modal-overlay">

      <div className="employee-modal">

        <div className="modal-header">

          <div className="avatar">

            {employee.name.charAt(0).toUpperCase()}

          </div>

          <div>

            <h2>{employee.name}</h2>

            <p>{employee.employeeId || `EMP00${employee.id}`}</p>

          </div>

        </div>

        <div className="modal-body">

          <div className="detail-row">

            <span>🏢 Department</span>

            <strong>{employee.department}</strong>

          </div>

          <div className="detail-row">

            <span>💰 Salary</span>

            <strong>₹ {employee.salary.toLocaleString()}</strong>

          </div>

          <div className="detail-row">

            <span>📧 Email</span>

            <strong>
              {employee.email || "Not Available"}
            </strong>

          </div>

          <div className="detail-row">

            <span>📞 Phone</span>

            <strong>
              {employee.phone || "Not Available"}
            </strong>

          </div>

          <div className="detail-row">

            <span>📅 Joined</span>

            <strong>
              {employee.joinDate || "Not Available"}
            </strong>

          </div>

          <div className="detail-row">

            <span>Status</span>

            <strong
              className={
                employee.status === "Inactive"
                  ? "status-inactive"
                  : "status-active"
              }
            >
              {employee.status || "Active"}
            </strong>

          </div>

        </div>

        <div className="modal-footer">

          <Button onClick={onClose}>
            Close
          </Button>

        </div>

      </div>

    </div>

  );

};

export default EmployeeModal;