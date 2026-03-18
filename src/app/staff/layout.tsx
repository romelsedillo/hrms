import Sidebar from "@/components/staff/Sidebar";
import Navbar from "@/components/staff/Navbar";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100 p-1">
      <Sidebar />
      <main className="flex flex-col w-full px-1">
        <Navbar />
        {children}
      </main>
    </div>
  );
}
