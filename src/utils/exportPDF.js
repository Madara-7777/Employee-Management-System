import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function exportEmployeesToPDF(employees) {

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Employee Report", 14, 15);

  autoTable(doc, {
    startY: 25,
    head: [["ID", "Name", "Department", "Salary"]],
    body: employees.map(employee => [
      employee.id,
      employee.name,
      employee.department,
      employee.salary
    ]),
  });

  doc.save("Employee_Report.pdf");

}

