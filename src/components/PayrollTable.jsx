import React from "react";
import Button from "./Button";
import "./PayrollTable.css";

const PayrollTable = ({
  payrollData,
  setPayrollData,
}) => {

  function updateField(id, field, value) {

    const updatedPayroll = payrollData.map((employee) => {

      if (employee.id === id) {

        const updatedEmployee = {

          ...employee,

          [field]: Number(value),

        };

        updatedEmployee.netSalary =
          Number(updatedEmployee.basicSalary) +
          Number(updatedEmployee.bonus) -
          Number(updatedEmployee.deduction);

        return updatedEmployee;

      }

      return employee;

    });

    setPayrollData(updatedPayroll);

  }

  function generatePayslip(employee) {

    alert(

`Payslip Generated

Employee : ${employee.name}

Department : ${employee.department}

Basic Salary : ₹${employee.basicSalary}

Bonus : ₹${employee.bonus}

Deduction : ₹${employee.deduction}

Net Salary : ₹${employee.netSalary}`

    );

  }

  return (

    <div className="payroll-table-container">

      <table className="payroll-table">

        <thead>

          <tr>

            <th>Name</th>

            <th>Department</th>

            <th>Basic Salary</th>

            <th>Bonus</th>

            <th>Deduction</th>

            <th>Net Salary</th>

            <th>Payslip</th>

          </tr>

        </thead>

        <tbody>

          {

            payrollData.map((employee) => (

              <tr key={employee.id}>

                <td>{employee.name}</td>

                <td>{employee.department}</td>

                <td>

                  ₹{employee.basicSalary}

                </td>

                <td>

                  <input

                    type="number"

                    value={employee.bonus}

                    onChange={(e)=>

                      updateField(

                        employee.id,

                        "bonus",

                        e.target.value

                      )

                    }

                  />

                </td>

                <td>

                  <input

                    type="number"

                    value={employee.deduction}

                    onChange={(e)=>

                      updateField(

                        employee.id,

                        "deduction",

                        e.target.value

                      )

                    }

                  />

                </td>

                <td>

                  ₹{employee.netSalary}

                </td>

                <td>

                  <Button

                    onClick={()=>

                      generatePayslip(employee)

                    }

                  >

                    Payslip

                  </Button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

};

export default PayrollTable;
