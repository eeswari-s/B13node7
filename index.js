import express from "express";
import dotenv from "dotenv";
import connectDB from "./Config/db.js";
import AuthRoutes from "./Routes/AuthRoutes.js";


dotenv.config();

const app=express();
app.use(express.json());
connectDB();

app.use("/api/auth",AuthRoutes);
app.get("/",(req,res)=>{
    res.send("sever is running");
});

app.listen(process.env.PORT,()=>{
    console.log("server started",process.env.PORT);
});