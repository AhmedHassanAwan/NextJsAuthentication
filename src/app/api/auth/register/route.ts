
import { NextResponse } from "next/server";
import { connectionDB } from "@/lib/mongodb";
import User from "@/models/Users";
import bcrypt from "bcryptjs";





// export async function GET() {
//     try {
//         await connectionDB();
//         return NextResponse.json({ message: "✅ MongoDB connected successfully!" });
//     }   
//     catch (error)
//     { console.error("❌ DB connection error:", error);
//         return NextResponse.json({ message: "DB connection failed" },
//         { status: 500 }
// );
// }
// }




//////  register user  //////

export async function POST(request: Request) {
    try {
        await connectionDB();
        const body = await request.json();
        const { email, name, password, age } = body;    
        if (!email || !name || !password || !age) {
            return NextResponse.json({ message: "All fields are required" }, { status: 400 });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 });
        } 
        const hashpassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, name, password: hashpassword, age });
        await newUser.save();
        return NextResponse.json({ message: "User created successfully", user: newUser });
    }
    catch (error) {
        console.error("Error creating user:", error);
        return NextResponse.json({ message: "Error creating user" }, { status: 500 });
    }
}



