import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Profile = {
  name: string;
  email: string;
  role: string;
  phone: string;
  address: string;
  avatarUrl?: string;
};

const mockProfile: Profile = {
  name: "Romel Sedillo",
  email: "romel-example@example.com",
  role: "IT department",
  phone: "+63 912 345 6789",
  address: "Poblacion, Amlan City, Philippines",
  avatarUrl:
    "https://ui-avatars.com/api/?name=Juan+Dela+Cruz&background=0D8ABC&color=fff",
};

export default function ProfileCard() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow space-y-6">
      <div className="flex items-center gap-6">
        <Avatar className="border-4 border-blue-500 w-24 h-24">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            {mockProfile.name}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            {mockProfile.role}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            {mockProfile.email}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
          <p className="text-base text-gray-800 dark:text-gray-200">
            {mockProfile.phone}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Address</p>
          <p className="text-base text-gray-800 dark:text-gray-200">
            {mockProfile.address}
          </p>
        </div>
      </div>

      <div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
