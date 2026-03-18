import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";

export default function AdminLayout({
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
