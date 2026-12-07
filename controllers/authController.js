import User from "../model/User.js"

export const createUser = async(req,res)=>{
    const abc = await User.create(req.body)
    console.log(abc)
    res.json({
      message : "User created successfully",
      data : abc
    })
}

export const getAllUsers= async(req,res)=>{
  const users = await User.find()
  res.json({
     message : "Users fetched successfully",
      data : users
  })
}