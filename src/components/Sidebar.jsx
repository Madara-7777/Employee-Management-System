import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {

  const menuItems = [

    {
      name: "Dashboard",
      path: "/",
      icon: "🏠",
    },

    {
      name: "Employees",
      path: "/employees",
      icon: "👥",
    },

    {
      name: "Attendance",
      path: "/attendance",
      icon: "📅",
    },

    {
      name: "Leave",
      path: "/leave",
      icon: "📝",
    },

    {
      name: "Payroll",
      path: "/payroll",
      icon: "💰",
    },

    {
      name: "Reports",
      path: "/reports",
      icon: "📊",
    },

  ];

  return (

    <aside className="sidebar">

      <div className="sidebar-logo">

        <h2>EMS</h2>

        <p>Employee Management</p>

      </div>

      <nav>

        {

          menuItems.map((item) => (

            <NavLink

              key={item.name}

              to={item.path}

              className={({ isActive }) =>

                isActive

                  ? "sidebar-link active"

                  : "sidebar-link"

              }

            >

              <span className="sidebar-icon">

                {item.icon}

              </span>

              <span>

                {item.name}

              </span>

            </NavLink>

          ))

        }

      </nav>

    </aside>

  );

};

export default Sidebar;