

"use client";

import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";


const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password,
        age,
      });

      console.log(res.data);
      alert("✅ Registration successful!");

      // ✅ direct login page pe bhejna
      router.push("/components/login");
    } catch (err) {
      console.log(err);
      alert("❌ Registration failed!");
    }

    setName("");
    setEmail("");
    setPassword("");
    setAge("");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Create an Account</h1>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            value={name}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> <br />

          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            value={email}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> <br />

          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            value={password}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> <br />

          <input
            onChange={(e) => setAge(e.target.value)}
            type="number"
            placeholder="Age"
            value={age}
            className="w-full px-4 bg-black py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          /> <br />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4 cursor-pointer">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/components/login")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
