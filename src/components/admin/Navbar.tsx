import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const Navbar = () => {
  return (
    <div className="w-full py-2 px-6 bg-white mb-4 flex justify-between items-center rounded-md dark:bg-slate-800">
      <h2 className="font-semibold text-lg">Welcome Admin!</h2>
      <div className="ml-4 flex gap-2">
        <Avatar className="border-2 border-violet-400 w-10 h-10">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <h2 className="text-sm text-slate-900 font-semibold dark:text-slate-100">
            Romel Sedillo
          </h2>
          <p className="text-xs text-slate-900 dark:text-slate-100">
            techdepartment@mail.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
