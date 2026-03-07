import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    profileImage:{
        type:String,
        default:""
    },
    clerkId:{
        type:String,
        required:true,
        unique:true,
    }
},{timestamps:true}) // this adds createdat or updatedat for the users
const user= mongoose.model("user", userSchema)

export default user;