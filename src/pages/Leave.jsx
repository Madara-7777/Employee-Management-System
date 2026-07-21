import React, { useEffect, useState } from "react";

import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import LeaveForm from "../components/LeaveForm";
import LeaveToolbar from "../components/LeaveToolbar";
import LeaveTable from "../components/LeaveTable";
import LeaveStats from "../components/LeaveStats";

import "./Leave.css";
import LeaveBalance from "../components/LeaveBalance";
import LeaveCalendar from "../components/LeaveCalendar";
import DepartmentLeaveStats from "../components/DepartmentLeaveStats";
import LeaveAnalytics from "../components/LeaveAnalytics";

const Leave = ({ employees }) => {

  const [leaveRequests, setLeaveRequests] = useState(() => {

    const saved = localStorage.getItem("leaveRequests");

    if (saved) {

      return JSON.parse(saved);

    }

    return [];

  });

  const [searchEmployee, setSearchEmployee] = useState("");

  const [selectedStatus, setSelectedStatus] = useState("All");

  useEffect(() => {

    localStorage.setItem(

      "leaveRequests",

      JSON.stringify(leaveRequests)

    );

  }, [leaveRequests]);

  function addLeaveRequest(request) {

    setLeaveRequests([

      ...leaveRequests,

      request,

    ]);

  }

  function updateLeaveStatus(id, status) {

    setLeaveRequests(

      leaveRequests.map((request) =>

        request.id === id

          ? {

              ...request,

              status,

            }

          : request

      )

    );

  }

  const filteredRequests = leaveRequests.filter((request) => {

    const matchesSearch = request.employeeName

      .toLowerCase()

      .includes(searchEmployee.toLowerCase());

    const matchesStatus =

      selectedStatus === "All" ||

      request.status === selectedStatus;

    return matchesSearch && matchesStatus;

  });

  return (

    <div className="leave-page">

      <PageHeader

        title="Leave Management"

        subtitle="Apply and manage employee leave requests."

      />

      <LeaveStats leaveRequests={leaveRequests} />

      <Card title="Leave Requests">

        <LeaveToolbar
  leaveRequests={filteredRequests}
  searchEmployee={searchEmployee}
  setSearchEmployee={setSearchEmployee}
  selectedStatus={selectedStatus}
  setSelectedStatus={setSelectedStatus}
/>

        <LeaveTable

          leaveRequests={filteredRequests}

          updateLeaveStatus={updateLeaveStatus}

        />

      </Card>

    <LeaveBalance

  employees={employees}

  leaveRequests={leaveRequests}

/>

<LeaveCalendar

  leaveRequests={leaveRequests}

/>

<DepartmentLeaveStats

  employees={employees}

  leaveRequests={leaveRequests}

/>

<LeaveAnalytics

  leaveRequests={leaveRequests}

/>

<LeaveForm

  employees={employees}

  addLeaveRequest={addLeaveRequest}

/>


</div>

  );

};

export default Leave;