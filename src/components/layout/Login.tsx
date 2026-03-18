"use client";
import React, { useState, useEffect } from "react";
import { Loader2, Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { Toaster, toast } from "sonner";
function Login(): React.JSX.Element {
  const route = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Temporary hardcoded login
    if (email === "admin" && password === "admin") {
      toast.success("Login successful! admin");
      route.push("/admin/dashboard");
    } else if (email === "hr" && password === "hr") {
      toast.success("Login successful! hr");
      route.push("/hr/dashboard");
    } else if (email === "staff" && password === "staff") {
      toast.success("Login successful! staff");
      route.push("/staff/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <>
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded shadow">
        <Toaster richColors position="top-right" />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-700">
            Login to Your Account
          </h2>
        </div>
        <form action="" onSubmit={handleLogin} className="space-y-4">
          {/* Email Field */}
          <div className="flex items-center border-slate-200 border rounded px-3 py-2 focus-within:border-pink-500">
            {/* <Mail className="h-4 w-4 text-pink-500 mr-2" /> */}
            {/* <input
              type="email"
              className="w-full outline-none text-slate-800 placeholder:text-slate-400"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            /> */}
            <User className="h-4 w-4 text-pink-500 mr-2" />
            <input
              type="text"
              className="w-full outline-none text-slate-800 placeholder:text-slate-400"
              placeholder="Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {/* Password Field */}
          <div className="relative flex items-center border-slate-200 border rounded px-3 py-2 focus-within:border-pink-500">
            <Lock className="h-4 w-4 text-pink-500 mr-2" />
            <input
              type={showPassword ? "text" : "password"}
              className="w-full outline-none text-slate-800 placeholder:text-slate-400 pr-4"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 text-slate-500"
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
          {/* Login Button */}
          <button
            type="submit"
            className={`w-full py-2 px-4 rounded font-medium flex items-center justify-center transition-all duration-200 cursor-pointer ${
              !email || !password
                ? "bg-pink-300 text-white cursor-not-allowed hover:bg-pink-300"
                : "bg-pink-500 hover:bg-pink-600 text-white active:scale-[0.98] shadow-md"
            }`}
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Login"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;
