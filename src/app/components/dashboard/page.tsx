


"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import React from "react";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/components/login"); // ✅ Correct path
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/components/login"); // ✅ Correct path
  };

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold text-red-500">Dashboard page !</h1>
        <p className="text-2xl ">Welcome to the protected dashboard </p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
};

export default Page;
