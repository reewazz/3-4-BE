import User from "../model/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const createUser = async(req,res)=>{

    const {password} = req.body

    const existingEmail = await User.findOne({email:req.body.email})

    if(existingEmail) {
        return res.status(500).json({
            message : "Email already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const abc = await User.create({
        ...req.body,
        password :hashedPassword
    })
  
    res.json({
      message : "User created successfully",
      data : abc
    })
}


export const login = async(req,res)=> {

    const {email,password} = req.body
     const existingUser = await User.findOne({email:req.body.email})

    if(!existingUser) {
        return res.status(404).json({
            message : "User doesn't exist"
        })
    }

    const isMatch = await bcrypt.compare(password,existingUser.password)

    if(!isMatch) {
          return res.status(500).json({
            message : "Email or password doesn't match"
        })
    }
        
    const token = jwt.sign(
        {
        id : existingUser._id,
        email : existingUser.email,
        role : existingUser.role
    },
    "mern",
    {expiresIn : "30d"}
)

     const existingUserwithoutpassword = await User.findOne({email:req.body.email}).select("-password")

    return res.json({
        message : "Logged in successfully",
        token : token,
        user : existingUserwithoutpassword
    })

}

export const getAllUsers= async(req,res)=>{
  const users = await User.find()
  res.json({
     message : "Users fetched successfully",
      data : users
  })
}