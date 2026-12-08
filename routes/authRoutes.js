import express from "express"
import { createUser, getAllUsers, login } from "../controllers/authController.js";

const router = express.Router();


router.post("/signup",createUser)
router.post("/login",login)

router.get("/getAll",getAllUsers)




export default router