"use client";

import Link from "next/link";
import {
  FaTachometerAlt,
  FaUsersCog,
  FaUsers,
  FaBuilding,
  FaCog,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";
import { LuLogs } from "react-icons/lu";
import { useState } from "react";
import Separator from "@/components/layout/Separator";
import clsx from "clsx";
import { usePathname } from "next/navigation";

function Sidebar(): React.JSX.Element {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  return (
    <aside
      className={clsx(
        "transition-all duration-300 ease-in-out min-h-screen bg-slate-50 dark:bg-gray-800 text-slate-900 dark:text-white p-4",
        collapsed ? "w-16" : "w-52",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        {!collapsed && <h1 className="text-2xl font-bold">HRMS</h1>}
        <div
          className={clsx("flex gap-2", collapsed && "justify-center w-full")}
        >
          <button
            onClick={toggleSidebar}
            className="cursor-pointer p-2 rounded hover:bg-gray-300 dark:hover:bg-gray-700"
          >
            <FaBars />
          </button>
        </div>
      </div>

      <Separator />

      {/* Nav */}
      <nav className="space-y-2 mt-4">
        <SidebarLink
          href="/hr/dashboard"
          icon={<FaTachometerAlt />}
          label="Dashboard"
          collapsed={collapsed}
        />
        <SidebarLink
          href="/hr/employees"
          icon={<FaUsers />}
          label="Employees"
          collapsed={collapsed}
        />
        <SidebarLink
          href="/hr/departments"
          icon={<FaBuilding />}
          label="Departments"
          collapsed={collapsed}
        />
        <SidebarLink
          href="/hr/users"
          icon={<FaUsersCog />}
          label="Users"
          collapsed={collapsed}
        />
        <SidebarLink
          href="/hr/logs"
          icon={<LuLogs />}
          label="Logs"
          collapsed={collapsed}
        />
        <SidebarLink
          href="/hr/settings"
          icon={<FaCog />}
          label="Settings"
          collapsed={collapsed}
        />

        <div className="mt-12">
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
  icon: React.ReactNode;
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
  const isActive = pathname === href; // checks if current path matches link
  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-3 p-2 rounded transition-all duration-200",
        collapsed && "justify-center",
        isActive
          ? "bg-gray-700 text-white" // active link styling
          : "hover:bg-gray-700 hover:text-white",
        className,
      )}
    >
      <span className="text-lg">{icon}</span>
      {!collapsed && <span>{label}</span>}
    </Link>
  );
}

export default Sidebar;
