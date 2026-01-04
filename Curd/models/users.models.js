const mongoose=require("mongoose")

const userSchenma=new mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true,
       
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }

})
const User=mongoose.model("User",userSchenma)
module.exports=User