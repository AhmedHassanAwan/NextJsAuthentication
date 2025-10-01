


import { NextResponse } from "next/server";
import { connectionDB } from "@/lib/mongodb";
import User from "@/models/Users";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


//////  login user  //////

export async function POST(request: Request) {
    try {
        await connectionDB();
        const body = await request.json();
        const { email, password } = body;    
        if (!email || !password) {
            return NextResponse.json({ message: "All fields are required" }, { status: 400 });
        }   

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
        }   
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
        }


        const  token = jwt.sign(
            {useId:user._id},
            process.env.JWT_SECRET as string,
            {expiresIn:"1h"}
        )
        console.log("Generated JWT Token:", token);
        return NextResponse.json({ message: "Login successful", token });
    }
    catch (error) {
        console.error("Error logging in user:", error);
        return NextResponse.json({ message: "Error logging in user" }, { status: 500 });
    }   
}




