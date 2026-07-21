import React from "react";
import Button from "./Button";

const LeaveTable = ({
  leaveRequests,
  updateLeaveStatus,
}) => {

  return (

    <table className="leave-table">

      <thead>

        <tr>

          <th>ID</th>

          <th>Employee</th>

          <th>Department</th>

          <th>Leave Type</th>

          <th>From</th>

          <th>To</th>

          <th>Reason</th>

          <th>Status</th>

          <th>Action</th>

        </tr>

      </thead>

      <tbody>

        {

          leaveRequests.length === 0 ? (

            <tr>

              <td
                colSpan="9"
                style={{
                  textAlign: "center",
                  padding: "25px",
                }}
              >

                No Leave Requests Found

              </td>

            </tr>

          ) : (

            leaveRequests.map((request) => (

              <tr key={request.id}>

                <td>{request.id}</td>

                <td>{request.employeeName}</td>

                <td>{request.department}</td>

                <td>{request.leaveType}</td>

                <td>{request.fromDate}</td>

                <td>{request.toDate}</td>

                <td>{request.reason}</td>

                <td>

                  <span

                    className={`leave-status ${request.status.toLowerCase()}`}

                  >

                    {request.status}

                  </span>

                </td>

                <td>

                  {

                    request.status === "Pending" ? (

                      <div className="leave-buttons">

                        <Button

                          onClick={() =>

                            updateLeaveStatus(

                              request.id,

                              "Approved"

                            )

                          }

                        >

                          Approve

                        </Button>

                        <Button

                          onClick={() =>

                            updateLeaveStatus(

                              request.id,

                              "Rejected"

                            )

                          }

                        >

                          Reject

                        </Button>

                      </div>

                    ) : (

                      <span>

                        —

                      </span>

                    )

                  }

                </td>

              </tr>

            ))

          )

        }

      </tbody>

    </table>

  );

};

export default LeaveTable;
