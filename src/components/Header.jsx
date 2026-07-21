import React from "react";

import "./Header.css";

const Header = () => {

  return (

    <header className="header">

      <div className="header-logo">

        <h2>Employee Management System</h2>

      </div>

      <div className="header-search">

        <input

          type="text"

          placeholder="Search..."

        />

      </div>

      <div className="header-right">

        <span className="icon">

          🔔

        </span>

        <span className="profile">

          👤 Mani

        </span>

      </div>

    </header>

  );

};

export default Header;