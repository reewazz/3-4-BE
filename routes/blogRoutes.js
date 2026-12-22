import express from "express"
import Blog from "../model/Blog.js";
import { createBlog, getAllBlogs } from "../controllers/blogControllers.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { upload } from "../config/file.js";

const router = express.Router();


router.post("/create",upload.single("image"),createBlog)

router.get("/getAll",verifyToken, getAllBlogs)

router.get("/get/:id",async(req,res)=>{
  const blogs = await Blog.findById(req.params.id)
  res.json({
     message : "Blog fetched successfully",
      data : blogs
  })
})

router.get("/byCategory/:id",async(req,res)=>{
  const blogs = await Blog.find({category:req.params.id})
  res.json({
   message : "Blog fetched successfully",
      data : blogs
  })
})

router.put("/update/:id",async(req,res)=>{
  const updatedBlog = await Blog.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Blog updated successfully",
      data : updatedBlog
  })
})

router.delete("/delete/:id",async(req,res)=>{
  const updatedBlog = await Blog.findByIdAndDelete(req.params.id)
  res.json({
      message : "Blog deleted successfully"
  })
})


export default router