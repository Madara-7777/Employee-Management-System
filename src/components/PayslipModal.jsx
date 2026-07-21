import React from "react";
import "./PayslipModal.css";

const PayslipModal = ({
  employee,
  onClose,
}) => {

  if (!employee) return null;

  return (

    <div className="modal-overlay">

      <div className="payslip-modal">

        <div className="modal-header">

          <h2>Employee Payslip</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✖
          </button>

        </div>

        <div className="payslip-body">

          <p><strong>Name :</strong> {employee.name}</p>

          <p><strong>Department :</strong> {employee.department}</p>

          <p><strong>Basic Salary :</strong> ₹{employee.basicSalary}</p>

          <p><strong>Bonus :</strong> ₹{employee.bonus}</p>

          <p><strong>Deduction :</strong> ₹{employee.deduction}</p>

          <hr />

          <h2>

            Net Salary : ₹{employee.netSalary}

          </h2>

        </div>

        <div className="modal-footer">

          <button
            onClick={() => window.print()}
          >
            Print Payslip
          </button>

        </div>

      </div>

    </div>

  );

};

export default PayslipModal;
