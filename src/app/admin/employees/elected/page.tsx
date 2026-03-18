import React from "react";
import { DataTable } from "@/components/dataTables/ElectedDataTable";

const ElectedPage = () => {
  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <h2 className="text-xl font-semibold">Elected Officials</h2>
      <DataTable />
    </div>
  );
};

export default ElectedPage;
