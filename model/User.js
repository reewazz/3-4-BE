import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  fullName : String,
  status: {
    type : Boolean,
    default :true
  },
  email: {
    type : String,
    unique : true
  },
  password : String,
  avatar : String,
  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER"
  }
});

const User = mongoose.model("User", userSchema);

export default User;
