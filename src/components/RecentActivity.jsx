import React from "react";
import "./RecentActivity.css";

const RecentActivity = ({
  employees,
  leaveRequests,
  attendance,
}) => {

  const today = new Date().toISOString().split("T")[0];

  const activities = [];

  // Today's Attendance
  employees.forEach((employee) => {

    const status =
      attendance?.[`${today}-${employee.id}`];

    if (status === "Present") {

      activities.push({
        icon: "✅",
        text: `${employee.name} marked Present`,
      });

    }

    if (status === "Absent") {

      activities.push({
        icon: "❌",
        text: `${employee.name} marked Absent`,
      });

    }

    if (status === "Late") {

      activities.push({
        icon: "⏰",
        text: `${employee.name} marked Late`,
      });

    }

  });

  // Leave Requests
  leaveRequests.forEach((leave) => {

    if (leave.status === "Pending") {

      activities.push({
        icon: "📝",
        text: `${leave.employeeName} applied for ${leave.leaveType} Leave`,
      });

    }

    if (leave.status === "Approved") {

      activities.push({
        icon: "✔",
        text: `${leave.employeeName}'s Leave Approved`,
      });

    }

    if (leave.status === "Rejected") {

      activities.push({
        icon: "✖",
        text: `${leave.employeeName}'s Leave Rejected`,
      });

    }

  });

  const latestActivities = activities.slice(-8).reverse();

  return (

    <div className="recent-activity">

      <h3>Recent Activity</h3>

      {

        latestActivities.length === 0 ? (

          <div className="activity-empty">

            No Activity Available

          </div>

        ) : (

          latestActivities.map((activity, index) => (

            <div
              className="activity-item"
              key={index}
            >

              <span className="activity-icon">

                {activity.icon}

              </span>

              <span className="activity-text">

                {activity.text}

              </span>

            </div>

          ))

        )

      }

    </div>

  );

};

export default RecentActivity;
