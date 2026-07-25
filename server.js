const express = require("express");
const dotenv = require("dotenv"); 
const mongoose = require("mongoose");
const { error } = require("node:console");
const app = express();
dotenv.config();

// predefine middle ware
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL;

const connectDb = async () => {
    try{
        await mongoose.connect(MONGO_URL);
        console.log("Mongo db connected");
    }catch(err){
        console.log("error:",error.message);
    }
}
connectDb();

const userSchema = new mongoose.Schema(
    {
        name:String,
        email:String,
        age:Number,
    }
);

const User = mongoose.model("User",userSchema)


// Post create user
app.post("/users",async(req,res)=>{
    try{
        const user = new User({
            name: req.body.name,
            age: req.body.age,
        });
         await user.save();

         res.status(201).json({
            message: "user created",
         });
    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }
})

// Get User
app.get("/users",async(req,res)=>{
    try{
        const users = await User.find();

         res.status(201).json({
            totalUser: users.length,
            data: users,
         });
    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }
   
})

// Delete User
app.delete("/users/:id",async(req,res)=>{
    try{
        await User.findByIdAndDelete(req.params.id);

         res.status(201).json({
            message:"user deleted"
         });
    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }
   
})


// Update User
app.put("/users/:id",async(req,res)=>{
    try{
         const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body,
         {
            new: true,
         }
        );
         res.status(201).json({
            message: "user updated",
            data: "updtaedUser"
         });
    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }
})


// Custom middleware
const logger = (req, res, next) => {
    console.log("Custom middleWare");
    next();
}

// Using  custom middleware 
app.use(logger);


// Try catch block
const name = "bhavy";
try{
   console.log(name);
}catch(err){
    console.log(err.message);
}


// Function
 async function arr(){
    let array = ["apple", "banana", "mango"]
    console.log(array[0]);
    console.log(array[1]);
    console.log(array[2]);
}

arr();


// async function
const fruits = async() =>{

}


// Home route
app.get("/",(req,res)=>{
    res.send("Hii man");
})


const PORT = process.env.PORT;




// Port
app.listen(PORT,()=>{
    console.log("server is running");
})