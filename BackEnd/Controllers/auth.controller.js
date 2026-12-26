import { genToken } from "../Configs/Token.js";
import User from "../Models/user.model.js";



export const goolgeAuth=async(req,res)=>{
try {
  const {name,email}= req.body;
  if(!name || !email){
    res.send.status(400).json({message:"Name and Email is Required"})
  }

  let user= await User.findOne(email);

  if(!user){
    user= await User.create({name,email});
  }

  const token= await genToken(User._id);

  res.cookie("token",token,{
    httpOnly:true,
    sameSite:restrict,
    secure:false,
    maxAge:7*24*60*60*1000
  })

  return res.status(200).json(user)
  
} catch (error) {
  return res.status(500).json({message:`Google Authentication Fail ${error}`})
}
} 



//Logout funcitons


export const logout= async(req,res)=>{
  try {
    await res.clearCookie("token",{
      httpOnly:true,
    sameSite:restrict,
    secure:false
    })

    return res.status(200).json({message:"Logout Successfull"})
  } catch (error) {
    return res.status(500).json({message:`Logout Error ${error}`})
  }
}