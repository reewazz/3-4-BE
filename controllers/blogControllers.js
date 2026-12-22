import Blog from "../model/Blog.js"

export const createBlog = async(req,res)=>{

  console.log(req.file,"blogggggg")
    const abc = await Blog.create({
      ...req.body,
      image : req.file.path
    })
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