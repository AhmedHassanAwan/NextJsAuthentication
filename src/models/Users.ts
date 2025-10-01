

import  mongoose ,  { Schema  , models , Document} from "mongoose";

export interface IUser extends Document {
    name :"string";
    email : "string";
    password : "string";
    age : number;
}


const UserSchema = new Schema<IUser>({
    name :  {type : String , required : true},
    email : {type : String , required : true , unique : true},
    password : {type : String , required : true},
    age : {type : Number , required : true},
})





const User = models.User ||  mongoose.model<IUser>("User" , UserSchema);

export default User;