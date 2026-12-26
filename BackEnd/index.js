import express from "express";
import dotnev from "dotenv";
import connectDb from "./Configs/ConnectDb.js";
import authRoute from "./Routes/auth.route.js";

dotnev.config();

const app= express();

app.use(express.json());
app.use(cookieParser());


app.get("/",(req,res)=>{
  res.send("My  name is Muhammad Ali");
})


// Middleware 

app.use("/api/auth", authRoute)
const PORT=process.env.PORT;

app.listen(PORT,()=>{
  console.log(`Example app listening on Port${PORT}`);
  connectDb();
})