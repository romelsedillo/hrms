"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddEmployeeDialog } from "../dialogs/AddEmployeeDialog";

const data: Payment[] = [
  {
    id: "1",
    employeeID: "hr12ab45",
    employeeName: "Ken Rodriguez",
    department: "HR Department",
    position: "HR Officer",
    salary: 800,
    status: "Active",
  },
  {
    id: "2",
    employeeID: "mh34cd67",
    employeeName: "Abraham Miller",
    department: "MHO",
    position: "Medical Officer",
    salary: 950,
    status: "Active",
  },
  {
    id: "3",
    employeeID: "sb56ef89",
    employeeName: "Charlene S. Corpin",
    department: "SB Secretary",
    position: "Secretary",
    salary: 720,
    status: "Active",
  },
  {
    id: "4",
    employeeID: "mp78gh12",
    employeeName: "Silas Thompson",
    department: "MPDC",
    position: "Planning Officer",
    salary: 880,
    status: "Active",
  },
  {
    id: "5",
    employeeID: "me90ij34",
    employeeName: "Carmella Santos",
    department: "MEO",
    position: "Engineer",
    salary: 910,
    status: "Active",
  },
  {
    id: "6",
    employeeID: "mb12kl56",
    employeeName: "John Doe",
    department: "MBO",
    position: "Budget Officer",
    salary: 870,
    status: "Inactive",
    separationType: "Resigned",
  },
  {
    id: "7",
    employeeID: "ld34mn78",
    employeeName: "Emily Smith",
    department: "LDRRM",
    position: "Disaster Risk Officer",
    salary: 840,
    status: "Active",
  },
  {
    id: "8",
    employeeID: "mp56op90",
    employeeName: "Daniel James",
    department: "MPDC",
    position: "Planning Staff",
    salary: 650,
    status: "Inactive",
    separationType: "Retired",
  },
  {
    id: "9",
    employeeID: "ma78qr12",
    employeeName: "Alice Lee",
    department: "Municipal Assessor",
    position: "Assessor",
    salary: 920,
    status: "Active",
  },
  {
    id: "10",
    employeeID: "aw90st34",
    employeeName: "Marco Reed",
    department: "AWAS",
    position: "Administrative Staff",
    salary: 600,
    status: "Active",
  },
  {
    id: "11",
    employeeID: "ma11uv45",
    employeeName: "Natalie Cho",
    department: "MAO",
    position: "Agriculture Officer",
    salary: 780,
    status: "Active",
  },
  {
    id: "12",
    employeeID: "mt22wx67",
    employeeName: "Brian Hall",
    department: "MTO",
    position: "Treasury Officer",
    salary: 890,
    status: "Active",
  },
  {
    id: "13",
    employeeID: "mb33yz89",
    employeeName: "Olivia Martin",
    department: "MBO",
    position: "Budget Analyst",
    salary: 760,
    status: "Active",
  },
  {
    id: "14",
    employeeID: "ma44aa12",
    employeeName: "Liam Khan",
    department: "MAO",
    position: "Agriculture Staff",
    salary: 640,
    status: "Inactive",
    separationType: "Resigned",
  },
  {
    id: "15",
    employeeID: "to55bb34",
    employeeName: "Sophia Tan",
    department: "TOURISM",
    position: "Tourism Officer",
    salary: 870,
    status: "Active",
  },
  {
    id: "16",
    employeeID: "sb66cc56",
    employeeName: "Chris Jordan",
    department: "SB Secretary",
    position: "Clerk",
    salary: 620,
    status: "Inactive",
    separationType: "Terminated",
  },
  {
    id: "17",
    employeeID: "mn77dd78",
    employeeName: "Chris Ian",
    department: "MENRO",
    position: "Environmental Officer",
    salary: 800,
    status: "Active",
  },
  {
    id: "18",
    employeeID: "it88ee90",
    employeeName: "Romel Sedillo",
    department: "IT Department",
    position: "IT Officer",
    salary: 950,
    status: "Active",
  },
  {
    id: "19",
    employeeID: "me99ff21",
    employeeName: "Pedro Santos",
    department: "MEO",
    position: "Senior Engineer",
    salary: 1200,
    status: "Inactive",
    separationType: "Retired",
  },
  {
    id: "20",
    employeeID: "mh00gg43",
    employeeName: "Angela Cruz",
    department: "MHO",
    position: "Nurse",
    salary: 740,
    status: "Active",
  },
  {
    id: "20",
    employeeID: "xy89pq22",
    employeeName: "Pedro Santos",
    department: "MEO",
    position: "Senior Engineer",
    salary: 1200,
    status: "Inactive",
    separationType: "Retired",
  },
  {
    id: "21",
    employeeID: "ab34kd91",
    employeeName: "Maria Lopez",
    department: "HR Department",
    position: "HR Assistant",
    salary: 750,
    status: "Active",
  },
  {
    id: "22",
    employeeID: "qz88pl72",
    employeeName: "Jose Ramirez",
    department: "MTO",
    position: "Cashier",
    salary: 680,
    status: "Inactive",
    separationType: "Terminated",
  },
  {
    id: "23",
    employeeID: "tt91mn55",
    employeeName: "Angela Cruz",
    department: "TOURISM",
    position: "Tourism Staff",
    salary: 720,
    status: "Active",
  },
  {
    id: "24",
    employeeID: "lm67qw12",
    employeeName: "Carlos Mendoza",
    department: "MENRO",
    position: "Environmental Staff",
    salary: 690,
    status: "Inactive",
    separationType: "Resigned",
  },
  {
    id: "25",
    employeeID: "rt55ab21",
    employeeName: "Daniel Flores",
    department: "MPDC",
    position: "Planning Assistant",
    salary: 710,
    status: "Active",
  },
  {
    id: "26",
    employeeID: "pl88nm42",
    employeeName: "Grace Villanueva",
    department: "MAO",
    position: "Agriculture Technician",
    salary: 695,
    status: "Active",
  },
  {
    id: "27",
    employeeID: "kd12zx77",
    employeeName: "Robert Garcia",
    department: "MBO",
    position: "Budget Staff",
    salary: 730,
    status: "Inactive",
    separationType: "Resigned",
  },
  {
    id: "28",
    employeeID: "we90ty33",
    employeeName: "Liza Fernandez",
    department: "MHO",
    position: "Nurse",
    salary: 820,
    status: "Active",
  },
  {
    id: "29",
    employeeID: "op44gh56",
    employeeName: "Henry Bautista",
    department: "LDRRM",
    position: "Emergency Responder",
    salary: 760,
    status: "Inactive",
    separationType: "Retired",
  },
];

export type Payment = {
  id: string;
  employeeID: string;
  employeeName: string; // full name of the employer – new
  department: string;
  position: string; // position of the employee – new
  salary: number; // monthly salary of the employee – new
  status: string; // employment status (e.g., Active, On Leave, Suspended) – new
  separationType?: string; // type of separation (e.g., Resigned, Terminated, Retired) – new
};

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="border-slate-500"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="border-slate-500"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: "ID #",
    cell: ({ row }) => <div className="font-mono">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "employeeID",
    header: "Employee ID",
    cell: ({ row }) => (
      <div className="font-mono">{row.getValue("employeeID")}</div>
    ),
  },
  {
    accessorKey: "employeeName",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Name
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("employeeName")}</div>
    ),
  },
  {
    accessorKey: "department",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Department
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("department")}</div>
    ),
  },
  // {
  //   accessorKey: "customerName",
  //   header: "Name",
  //   cell: ({ row }) => (
  //     <div className="capitalize">{row.getValue("customerName")}</div>
  //   ),
  // },

  {
    accessorKey: "position",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Position
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("position")}</div>
    ),
  },
  {
    accessorKey: "salary",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Salary
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => {
      const salary = row.getValue("salary") as number;

      const formatted = new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
      }).format(salary);

      return <div className="font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Status
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="lowercase">{row.getValue("status")}</div>
    ),
  },
  {
    accessorKey: "separationType",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="cursor-pointer font-semibold"
        >
          Status
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => {
      const separation = row.getValue<string>("separationType");

      if (!separation) return <span className="text-gray-400">—</span>;

      const colors: Record<string, string> = {
        Resigned: "bg-yellow-100 text-yellow-800",
        Retired: "bg-blue-100 text-blue-800",
        Terminated: "bg-red-100 text-red-800",
      };

      const colorClass = colors[separation] || "bg-gray-100 text-gray-800";

      return (
        <span className={`px-2 py-1 rounded-md text-xs ${colorClass}`}>
          {separation}
        </span>
      );
    },
  },
  // {
  //   accessorKey: "salary",
  //   header: ({ column }) => {
  //     return (
  //       <Button
  //         variant="ghost"
  //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
  //         className="cursor-pointer font-semibold text-left"
  //       >
  //         Status
  //         <ArrowUpDown />
  //       </Button>
  //     );
  //   },
  //   cell: ({ row }) => {
  //     const salary = parseFloat(row.getValue("salary"));

  //     // Format the salary as a dollar salary
  //     const formatted = new Intl.NumberFormat("en-US", {
  //       style: "currency",
  //       currency: "PHP",
  //     }).format(salary);

  //     return <div className="font-medium">{formatted}</div>;
  //   },
  // },

  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const salary = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Options</DropdownMenuLabel>
            {/* <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              Copy payment ID
            </DropdownMenuItem> */}
            <DropdownMenuSeparator />
            <DropdownMenuItem>Full View</DropdownMenuItem>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              className="text-red-500 hover:bg-red-500 hover:text-white cursor-pointer"
            >
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export function DataTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center justify-between py-4">
        <div className="flex items-center w-full">
          <Input
            placeholder="Employee ID #"
            value={
              (table.getColumn("employeeID")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("employeeID")?.setFilterValue(event.target.value)
            }
            className="max-w-30 mr-4 bg-slate-50 border-slate-500 dark:bg-slate-800"
          />
          <Input
            placeholder="Search names..."
            value={
              (table.getColumn("employeeName")?.getFilterValue() as string) ??
              ""
            }
            onChange={(event) =>
              table
                .getColumn("employeeName")
                ?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-slate-50 border-slate-500 dark:bg-slate-800"
          />
        </div>
        <div className="flex gap-4">
          <AddEmployeeDialog />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="ml-auto">
                Columns <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border-slate-500 border dark:border-slate-500">
        <Table className="bg-white dark:bg-slate-800">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-slate-500">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className=" border-slate-500 hover:bg-slate-400/50 data-[state=selected]:bg-slate-400/50"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
