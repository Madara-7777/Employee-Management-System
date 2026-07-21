import React, { useEffect } from "react";
import "./DeleteModal.css";

const DeleteModal = ({
  isOpen,
  title = "Delete Employee",
  employee,
  onConfirm,
  onCancel,
}) => {

  useEffect(() => {

    function handleEscape(e) {

      if (e.key === "Escape") {

        onCancel();

      }

    }

    if (isOpen) {

      document.addEventListener("keydown", handleEscape);

    }

    return () => {

      document.removeEventListener("keydown", handleEscape);

    };

  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (

    <div
      className="delete-overlay"
      onClick={onCancel}
    >

      <div
        className="delete-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="delete-icon">

          🗑️

        </div>

        <h2>{title}</h2>

        <p className="delete-text">

          Are you sure you want to permanently delete this employee?

        </p>

        {employee && (

          <div className="employee-preview">

            <div className="avatar">

              👤

            </div>

            <div>

              <h3>{employee.name}</h3>

              <p>Employee ID : {employee.id}</p>

              <p>{employee.department}</p>

            </div>

          </div>

        )}

        <div className="delete-warning">

          ⚠ This action cannot be undone.

        </div>

        <div className="delete-buttons">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >

            Cancel

          </button>

          <button
            className="delete-btn"
            onClick={onConfirm}
          >

            Delete Employee

          </button>

        </div>

      </div>

    </div>

  );

};

export default DeleteModal;