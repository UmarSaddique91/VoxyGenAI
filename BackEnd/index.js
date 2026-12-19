import express from "express";
import dotnev from "dotenv";
import connectDb from "./Configs/ConnectDb.js";

dotnev.config();

const app= express();

const PORT=process.env.PORT;

app.get("/",(req,res)=>{
  res.send("My  name is Muhammad Ali");
})

app.listen(PORT,()=>{
  console.log(`Example app listening on Port${PORT}`);
  connectDb();
})