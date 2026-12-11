const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();


let app =express()
app.use(express.json())

let userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"name is required"],
        minlength:[3,"atleast 3 character needed in name"]
    },
    Age:{
        type:Number,
        required:[true,"age is required"],
        min:[16,"age should be atleast 16"]
    },
    email:{
        type:String,
        unique:[true,"email already registered"],
        required:[true,"please pass email"]
    },
    password:{
        type:String,
        required:[true,"password is required"],
        minlength:[8,"min 8 character required"]
    }
})
let userModel=mongoose.model("users",userSchema);

app.post("/register",(req,res)=>{
    let body=req.body;
    userModel.create(body)
    .then(()=>console.log("user registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("atlas db connected")
})
.catch((err)=>{
    console.log(err)
})
app.listen(process.env.port||3000,()=>{
    console.log("server is running on port 3000")
})
