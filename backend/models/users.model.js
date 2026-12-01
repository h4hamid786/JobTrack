import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    //Forgot Password Field
    resetOtp : {
        type : String,
        dafault : null
    },
    resetOtpExpiry : {
        type : Date,
        default : null
    }
},
{timestamps : true}
);

const User = mongoose.model("User",userSchema);
export default User;