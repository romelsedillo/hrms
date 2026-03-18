import React from "react";

const DashboardCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Employees Card */}
      <div className="bg-white shadow rounded-lg p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Total Employees</h2>
          <p className="text-3xl font-bold mt-2">120</p>
        </div>
        <div className="mt-3">
          <span className="text-green-500 text-sm font-medium">
            +5% since last month
          </span>
        </div>
      </div>

      {/* Departments Card */}
      <div className="bg-white shadow rounded-lg p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Departments</h2>
          <p className="text-3xl font-bold mt-2">8</p>
        </div>
        <div className="mt-3">
          <span className="text-blue-500 text-sm font-medium">Stable</span>
        </div>
      </div>

      {/* Today's Attendance Card */}
      <div className="bg-white shadow rounded-lg p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">
            Today&apos;s Attendance
          </h2>
          <p className="text-3xl font-bold mt-2">98</p>
        </div>
        <div className="mt-3">
          <span className="text-yellow-500 text-sm font-medium">2 absent</span>
        </div>
      </div>

      {/* Pending Leaves Card */}
      <div className="bg-white shadow rounded-lg p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-gray-500 text-sm font-medium">Pending Leaves</h2>
          <p className="text-3xl font-bold mt-2">5</p>
        </div>
        <div className="mt-3">
          <span className="text-red-500 text-sm font-medium">
            Needs Approval
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCards;
