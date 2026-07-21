import React, { useState } from "react";
import Button from "./Button";
import Card from "./Card";

const LeaveForm = ({ employees, addLeaveRequest }) => {

  const [employeeId, setEmployeeId] = useState("");
  const [leaveType, setLeaveType] = useState("Casual");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    if (
      employeeId === "" ||
      fromDate === "" ||
      toDate === "" ||
      reason.trim() === ""
    ) {

      alert("Please fill all fields.");

      return;

    }

    const employee = employees.find(
      (emp) => emp.id === Number(employeeId)
    );

    const newLeave = {

      id: Date.now(),

      employeeId: employee.id,

      employeeName: employee.name,

      department: employee.department,

      leaveType,

      fromDate,

      toDate,

      reason,

      status: "Pending",

    };

    addLeaveRequest(newLeave);

    setEmployeeId("");
    setLeaveType("Casual");
    setFromDate("");
    setToDate("");
    setReason("");

    alert("Leave Request Submitted Successfully.");

  }

  return (

    <Card title="Apply Leave">

      <form
        className="leave-form"
        onSubmit={handleSubmit}
      >

        <label>

          Employee

          <select

            value={employeeId}

            onChange={(e) =>
              setEmployeeId(e.target.value)
            }

          >

            <option value="">
              Select Employee
            </option>

            {employees.map((employee) => (

              <option

                key={employee.id}

                value={employee.id}

              >

                {employee.name}

              </option>

            ))}

          </select>

        </label>

        <label>

          Leave Type

          <select

            value={leaveType}

            onChange={(e) =>
              setLeaveType(e.target.value)
            }

          >

            <option>Casual</option>

            <option>Sick</option>

            <option>Emergency</option>

            <option>Vacation</option>

          </select>

        </label>

        <label>

          From Date

          <input

            type="date"

            value={fromDate}

            onChange={(e) =>
              setFromDate(e.target.value)
            }

          />

        </label>

        <label>

          To Date

          <input

            type="date"

            value={toDate}

            onChange={(e) =>
              setToDate(e.target.value)
            }

          />

        </label>

        <label
          style={{ gridColumn: "1 / -1" }}
        >

          Reason

          <textarea

            value={reason}

            onChange={(e) =>
              setReason(e.target.value)
            }

            placeholder="Reason for leave..."

          />

        </label>

        <div className="leave-submit">

          <Button type="submit">

            Submit Leave Request

          </Button>

        </div>

      </form>

    </Card>

  );

};

export default LeaveForm;
