import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config()
const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Connected to the dataBase");
}).catch((err)=>{
    console.error(err);
})

app.listen(PORT,()=>{
    console.log(`Server is running on port : ${PORT}`)
})


