import jwt from "jsonwebtoken"
export const verifyToken = (req,res,next)=> {

   try{
     const header = req.headers.authorization
    const token = header.split(" ")[1]

    if(!token) {
        return res.status(403).json({
            message : "Token not found"
        })
    }

    const decoded = jwt.verify(token,"mern")
    req.user = decoded
      next()
   }
   catch(err) {
    return res.json({
        message : "Error validating token"
    })
   }
    
  
}

