"use client";
import Link from "next/link";


import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple demo login
    if (email === "admin@gmail.com" && password === "1234") {
      alert("Login successful!");
      router.push("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-pink-600">
          Нэвтрэх
        </h2>

        <form onSubmit={handleLogin} className="mt-6">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 border rounded-lg focus:outline-pink-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 border rounded-lg focus:outline-pink-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-pink-500 text-white p-3 rounded-lg hover:bg-pink-600"
          >
            Нэвтрэх
          </button>
          <div className="text-center mt-4">
                <p className="text-sm text-gray-500">
                    Таньд хаяг байхгүй юу?
                </p>

                <Link
                    href="/signup"
                    className="text-pink-600 font-semibold hover:underline"
                >
                    Бүртгүүлэх
                </Link>
            </div>
        </form>
      </div>
    </div>
  );
}