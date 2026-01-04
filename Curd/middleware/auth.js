const jwt=require("jsonwebtoken")
const User=require("../models/users.models")

const auth=async(req,res,next)=>{
   try{
    const bearerHeader=req.headers['authorization']
    if(typeof bearerHeader !="undefined"){
        /*
        const bearer=bearerHeader.split(' ')
        const token=bearer[1]
        */
       // upper wala two line ko ek line me
       const token =bearerHeader.split(' ')[1]
       const user=jwt.verify(token,process.env.JWT_SECRET)
       console.log(user)
  req.token=user
  next()

    }else{
       res.status(401).send({message:"No token provided"});
    }

   }
   catch(err) {
    res.status(403).send({message:"Invalid or expire token"});

   }
}
module.exports=auth;