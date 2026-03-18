import React from "react";
import { DataTable } from "@/components/dataTables/EmployeesDataTable";

const EmployeesPage = () => {
  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <DataTable />
    </div>
  );
};

export default EmployeesPage;
