import DashboardCards from "@/components/layout/DashboardCards";
import React from "react";

const DashboardPage = () => {
  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <DashboardCards />
    </div>
  );
};

export default DashboardPage;
