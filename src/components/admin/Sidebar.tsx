"use client";

import Link from "next/link";
import {
  FaUsersCog,
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaChevronDown,
} from "react-icons/fa";
import { LuLogs } from "react-icons/lu";

import { useState, useEffect } from "react";
import clsx from "clsx";
import Separator from "@/components/layout/Separator";
import { usePathname } from "next/navigation";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

function Sidebar(): React.JSX.Element {
  const [collapsed, setCollapsed] = useState(false);
  const [employeesOpen, setEmployeesOpen] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  // close employees menu when sidebar collapses
  useEffect(() => {
    if (collapsed) {
      setEmployeesOpen(false);
    }
  }, [collapsed]);

  return (
    <aside
      className={clsx(
        "transition-all duration-300 ease-in-out min-h-screen rounded-md bg-slate-50 dark:bg-gray-800 text-slate-900 dark:text-white p-4",
        collapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        {!collapsed && <h1 className="text-2xl font-bold">HRMS</h1>}

        <button
          onClick={toggleSidebar}
          className="cursor-pointer p-2 rounded hover:bg-gray-300 dark:hover:bg-gray-700"
        >
          <FaBars />
        </button>
      </div>

      <Separator />

      <nav className="space-y-3 mt-6">
        <SidebarLink
          href="/admin/dashboard"
          icon={<FaTachometerAlt />}
          label="Dashboard"
          collapsed={collapsed}
        />

        {/* Employees Collapsible */}
        <Collapsible open={employeesOpen} onOpenChange={setEmployeesOpen}>
          <CollapsibleTrigger
            className={clsx(
              "flex items-center gap-3 p-2 rounded w-full hover:bg-gray-700 hover:text-white transition",
              collapsed && "justify-center",
            )}
          >
            <span className="text-lg">
              <FaUsers />
            </span>

            {!collapsed && (
              <span className="flex items-center justify-between w-full">
                Employees
                <FaChevronDown
                  className={clsx(
                    "transition-transform duration-300",
                    employeesOpen && "rotate-180",
                  )}
                />
              </span>
            )}
          </CollapsibleTrigger>

          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out ml-8 mt-1 space-y-1 text-xs">
            <SidebarLink
              href="/admin/employees/elected"
              label="Elected Officials"
              collapsed={false}
            />
            <SidebarLink
              href="/admin/employees/regular"
              label="Regular Employees"
              collapsed={false}
            />
            <SidebarLink
              href="/admin/employees/job-order"
              label="Job Order"
              collapsed={false}
            />
          </CollapsibleContent>
        </Collapsible>

        <SidebarLink
          href="/admin/departments"
          icon={<FaBuilding />}
          label="Departments"
          collapsed={collapsed}
        />

        <SidebarLink
          href="/admin/users"
          icon={<FaUsersCog />}
          label="Users"
          collapsed={collapsed}
        />

        <SidebarLink
          href="/admin/logs"
          icon={<LuLogs />}
          label="Logs"
          collapsed={collapsed}
        />

        <SidebarLink
          href="/admin/settings"
          icon={<FaCog />}
          label="Settings"
          collapsed={collapsed}
        />

        <Separator />

        <div className="mt-16">
          <SidebarLink
            href="/"
            icon={<FaSignOutAlt />}
            label="Logout"
            collapsed={collapsed}
            className="text-red-500 hover:bg-red-600 hover:text-white"
          />
        </div>
      </nav>
    </aside>
  );
}

type SidebarLinkProps = {
  href: string;
  icon?: React.ReactNode;
  label: string;
  collapsed: boolean;
  className?: string;
};

function SidebarLink({
  href,
  icon,
  label,
  collapsed,
  className,
}: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-3 p-2 rounded transition-all duration-200",
        collapsed && "justify-center",
        isActive
          ? "bg-gray-700 text-white"
          : "hover:bg-gray-700 hover:text-white",
        className,
      )}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}

export default Sidebar;
