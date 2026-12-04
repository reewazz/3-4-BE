import express from "express";
import mongoose from "mongoose";
import Blog from "./model/Blog.js";
import dotenv from "dotenv";
import cors from "cors"
import Category from "./model/Category.js";

const app = express();
app.use(express.json())
app.use(cors())


dotenv.config()


const dburl = process.env.DB_URL

const connectDB = async()=> {
 try{
   console.log("connecting to database ......")
const res = await mongoose.connect(dburl);
console.log('database connected successfully')
 }
 catch(err) {
  console.log("Database connection failed",err)
 }
}

connectDB()

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 850,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Smartphone",
    price: 600,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Headphones",
    price: 120,
    category: "Accessories",
    inStock: false,
  },
  {
    id: 4,
    name: "Keyboard",
    price: 75,
    category: "Accessories",
    inStock: true,
  },
  {
    id: 5,
    name: "Smartwatch",
    price: 300,
    category: "Wearables",
    inStock: true,
  },
];



app.post("/blog/create",async(req,res)=>{
    const abc = await Blog.create(req.body)
    console.log(abc)
    res.json({
      message : "Blog created successfully",
      data : abc
    })
})

app.get("/blog/getAll",async(req,res)=>{
  const blogs = await Blog.find().populate('category','title')
  res.json({
     message : "Blog fetched successfully",
      data : blogs
  })
})
app.get("/blog/get/:id",async(req,res)=>{
  const blogs = await Blog.findById(req.params.id)
  res.json({
     message : "Blog fetched successfully",
      data : blogs
  })
})

app.put("/blog/update/:id",async(req,res)=>{
  const updatedBlog = await Blog.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Blog updated successfully",
      data : updatedBlog
  })
})

app.put("/blog/delete/:id",async(req,res)=>{
  const updatedBlog = await Blog.findByIdAndDelete(req.params.id)
  res.json({
      message : "Blog deleted successfully"
  })
})

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/product", (req, res) => {
  console.log("Consoling in backend terminal");
  console.log(req.query);
  if (req.query.category) {
    const filteredProduct = products.filter(
      (item) =>
        item.category.toLowerCase() === req.query.category.toLowerCase(),
    );
    return res.json(filteredProduct);
  }

  res.json({
    status: "ok",
    message: "Product data retrieved successfully",
    products: products,
  });
});

app.get("/product/:id", (req, res) => {
  console.log(req.params.id);

  const filteredProduct = products.filter(
    (item) => item.id === Number(req.params.id),
  );

  res.json(filteredProduct);
});

app.get("/json", (req, res) => {
  const user = {
    name: "riwaj",
    address: "lagankhel",
  };
  res.json(products);
});

app.post("/create", (req,res) => {
  console.log(req.body)
  res.json({
    message: "data created successfully",
  });
});


app.post("/category/create", async(req,res)=>{
    console.log(req.body)
    const abc =await Category.create(req.body)
    console.log(abc)
    res.json({
        message:"category created successfully",
        data:abc
    })


})


//get operation (fetching all the data from the database and sending it to the client/frontend).(category)
 app.get("/category/find", async(req,res)=>{
    const abc = await Category.find()
    res.json({  
      message:"all categories fetched successfully",
      data:abc
    })
 }  )


 
//put operation (updating the data in the database and sending it to the client/frontend).(category)
  app.put("/category/update/:id",async(req,res)=>{
  const updatedCategory = await Category.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Category updated successfully",
      data : updatedCategory
  })
})


//delete operation (deleting a category from the database and sending a confirmation to the client/frontend).(category)
app.delete("/category/delete/:id",async(req,res)=>{
    const deletedCategory = await Category.findByIdAndDelete(req.params.id)
    res.json({
        message : "Category deleted successfully",
    })
})


app.listen(8000, () => {
  console.log("Server is running on http://localhost:8000");
});
