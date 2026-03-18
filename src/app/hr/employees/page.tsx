import React from "react";
import { DataTable } from "@/components/layout/DataTable";

const EmployeesPage = () => {
  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-2">Employees</h1>
      <DataTable />
    </div>
  );
};

export default EmployeesPage;
