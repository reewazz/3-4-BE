import express from "express";
import mongoose from "mongoose";
import Blog from "./model/Blog.js";
import dotenv from "dotenv";
import cors from "cors"
import Category from "./model/Category.js";
import { createBlog, getAllBlogs } from "./controllers/blogControllers.js";
import blogRoutes from "./routes/blogRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import { verifyToken } from "./middlewares/authMiddleware.js";
import User from "./model/User.js";
import multer from "multer";
import { upload } from "./config/file.js";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt"
import { globalLimiter } from "./middlewares/ratelimiter.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const app = express();
app.use(express.json())
app.use(cors())

app.use("/uploads", express.static(path.join(__dirname, "uploads")));



dotenv.config()

app.use("/blog",blogRoutes)
app.use("/auth",authRoutes)
app.use("/", globalLimiter);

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

const seedAdmin = async () => {
  try {
   
    const adminEmail = "admin@example.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      return;
    }

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

  
    const admin = await User.create({
      fullName: "System Admin",
      email: adminEmail,
      password: hashedPassword,
      avatar: "",
      status: true,
      role: "ADMIN"
    });

    console.log("Admin account created successfully!");
    console.log("Email:", admin.email);

  } catch (error) {
    console.error("Seeder error:", error);
  } 
};

seedAdmin()



app.post('/profile', upload.single('avatar'), function (req, res, next) {
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
  console.log(req.file,"filee")
  console.log(req.body)

  res.send("image sent to uplaods")
})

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


app.get("/verify", verifyToken, async (req, res) => {
  try {
    const userDetails = await User.findById(req.user.id).select("-password");

    if (!userDetails) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (userDetails._id.toString() === req.user.id) {
      return res.json(userDetails);
    }

    return res.status(403).json({
      message: "User not verified"
    });

  } catch (err) {
    return res.status(403).json({
      message: "User not verified"
    });
  }
});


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
