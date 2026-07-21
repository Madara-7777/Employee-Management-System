import React, { useState, useEffect } from "react";
import "./EmployeeForm.css";
import Button from "./Button";

const EmployeeForm = ({
  addEmployee,
  updateEmployee,
  editingEmployee,
}) => {

  const emptyForm = {
    id: "",
    employeeId: "",
    name: "",
    department: "IT",
    salary: "",
    email: "",
    phone: "",
    joinDate: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {

    if (editingEmployee) {

      setFormData(editingEmployee);

    } else {

      setFormData(emptyForm);

    }

  }, [editingEmployee]);

  function handleChange(e) {

    const { name, value } = e.target;

    setFormData({

      ...formData,

      [name]: value,

    });

  }

  function handleSubmit(e) {

    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.salary === "" ||
      formData.email.trim() === ""
    ) {

      alert("Please fill all required fields.");

      return;

    }

    if (editingEmployee) {

      updateEmployee(formData);

    } else {

      addEmployee({

        ...formData,

        id: Date.now(),

        employeeId:
          "EMP" +
          String(Date.now()).slice(-4),

      });

    }

    setFormData(emptyForm);

  }

  function resetForm() {

    setFormData(emptyForm);

  }

  return (

    <div className="employee-form-card">

      <h2>

        {editingEmployee
          ? "Update Employee"
          : "Add Employee"}

      </h2>

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          <div>

            <label>Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

          </div>

          <div>

            <label>Department</label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
            >

              <option>IT</option>

              <option>HR</option>

              <option>Admin</option>

            </select>

          </div>

          <div>

            <label>Salary</label>

            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
            />

          </div>

          <div>

            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

          </div>

          <div>

            <label>Phone</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />

          </div>

          <div>

            <label>Joining Date</label>

            <input
              type="date"
              name="joinDate"
              value={formData.joinDate}
              onChange={handleChange}
            />

          </div>

          <div>

            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >

              <option>Active</option>

              <option>Inactive</option>

            </select>

          </div>

        </div>

        <div className="form-buttons">

          <Button type="submit">

            {editingEmployee
              ? "Update Employee"
              : "Add Employee"}

          </Button>

          <Button
            type="button"
            onClick={resetForm}
          >
            Reset
          </Button>

        </div>

      </form>

    </div>

  );

};

export default EmployeeForm;