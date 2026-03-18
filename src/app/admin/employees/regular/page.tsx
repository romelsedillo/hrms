import React from "react";
import { DataTable } from "@/components/dataTables/RegularDataTable";

const RegularPage = () => {
  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl font-semibold">Regular Employees</h2>
      <DataTable />
    </div>
  );
};

export default RegularPage;
