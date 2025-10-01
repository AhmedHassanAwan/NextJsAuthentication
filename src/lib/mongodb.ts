
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;


if(!MONGODB_URI){
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}


let isconnected = false;

export async function connectionDB() {
    if(isconnected){
        console.log("already connected");
        return;
    }

    try {

        await mongoose.connect(MONGODB_URI);
        isconnected = true
        
    } catch (error) {
        console.log("error", error);
        
    }
    
};





