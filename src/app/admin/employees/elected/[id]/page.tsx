"use client";

import { useParams, useRouter } from "next/navigation";
import { electedOfficials } from "@/data/mock-data"; // your mock data file
import { Button } from "@/components/ui/button";
import { IoMdArrowBack } from "react-icons/io";
import EmployeeDetailsCard from "@/components/layout/EmployeeDetailsCard";

export default function ElectedFullView() {
  const params = useParams();
  const router = useRouter();
  const employeeID = params.id;

  const employee = electedOfficials.find((e) => e.employeeID === employeeID);

  if (!employee) return <p>Employee not found</p>;

  return (
    <div className="px-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Employee Full Details</h1>
        <Button onClick={() => router.push("/admin/employees/elected")}>
          <IoMdArrowBack /> Back to Employees
        </Button>
      </div>

      <EmployeeDetailsCard employee={employee} />
    </div>
  );
}
