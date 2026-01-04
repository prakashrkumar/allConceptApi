const express=require("express")
const router=express.Router()


const User=require("../models/users.models")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

const dotenv=require("dotenv")
const Student = require("../models/students.model")
dotenv.config()


router.post("/register", async(req,res)=>{
    try{
        const search=req.query.search || ''
        const  page=parseInt(req.query.page) || 1
        const  limit=parseInt(req.query.limit) || 5
        const skip=(page-1)*limit

        


        const query={
           $or:[
             {first_name:{$regex:search,$options:'i'}},
              {last_name:{$regex:search,$options:'i'}}
           ]
        }
       const total=await Student.countDocuments(query)
        const students=await Student.find(query).skip(skip).limit(limit)
        res.json({
            total,
            page,
            limit,
            totalPage:Math.ceil(total/limit),
            students
        })

    }
    catch(err){
        res.status(500).send({message:err.message})

    }

})

router.post("/login", async(req,res)=>{
    try{
        const{username,password}=req.body
    const user=await User.findOne({username})
    if(!user){
        return res.status(404).send({message:"User not found"})
    }
    // password->user jo dala
    // user.password->database se find kar password
    const isMatch=await bcrypt.compare(password,user.password)
     if(!isMatch){
        return res.status(400).send({message:"Invalied credentials"})
    }
    //Token generate
   const token =jwt.sign({userId:user._id,username:user.username},
    process.env.JWT_SECRET,
    {expiresIn:"1h"}

   )
   res.json({token})
    } 
    catch(err){
        res.status(500).send({message:err.message})
    }
    
})

router.post("/logout", async(req,res)=>{
    res.json({message:"Logged out successfully"})

    
})
module.exports=router