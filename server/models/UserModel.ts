import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email:{type:String, unique: true},
    password:String,
    isAdmin:{type: Boolean, default:false},
    profileImage:String,
},{timestamps:true});

export default mongoose.model("User", userSchema);