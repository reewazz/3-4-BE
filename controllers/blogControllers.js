import Blog from "../model/Blog.js"

export const createBlog = async(req,res)=>{
    const abc = await Blog.create(req.body)
    console.log(abc)
    res.json({
      message : "Blog created successfully",
      data : abc
    })
}

export const getAllBlogs = async(req,res)=>{
  const blogs = await Blog.find().populate('category','title')
  res.json({
     message : "Blog fetched successfully",
      data : blogs
  })
}