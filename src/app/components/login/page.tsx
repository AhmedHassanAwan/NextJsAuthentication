"use client";

import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const page = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const router = useRouter();

  const handlelogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      console.log(res.data);
      alert("Login successful!");

      router.push("./dashboard");
    } catch (err) {
      console.log(err);
      alert("Login failed!");
    }
    setemail("");
    setpassword("");
  };

  return (
    <>
      <h1>Login page !</h1>

      <form onSubmit={handlelogin}>
        <input
          onChange={(e) => setemail(e.target.value)}
          type="Email"
          placeholder="Email"
          value={email}
        />{" "}
        <br />
        <input
          onChange={(e) => setpassword(e.target.value)}
          type="Password"
          placeholder="Password"
          value={password}
        />{" "}
        <br />
        <button type="submit">login</button>
        <p>
          Don't have an account?{" "}
          <span onClick={() => router.push("/components/register")}>
            sign up{" "}
          </span>{" "}
        </p>
      </form>
    </>
  );
};

export default page;
