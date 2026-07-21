import React from "react";
import "./ReportViewer.css";

const ReportViewer = ({
  open,
  title,
  data,
  onClose,
}) => {

  if (!open) return null;

  return (

    <div className="report-modal-overlay">

      <div className="report-modal">

        <div className="report-header">

          <h2>{title}</h2>

          <button onClick={onClose}>✖</button>

        </div>

        <div className="report-body">

          <pre>

            {JSON.stringify(data, null, 2)}

          </pre>

        </div>

      </div>

    </div>

  );

};

export default ReportViewer;