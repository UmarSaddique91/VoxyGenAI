import jwt from "jsonwebtoken";


export const genToken= async(userId)=>{
try {
  const token= jwt.sign({userId},process.env.JWT_SECREAT_KEY,{expiresIn:"7d"})
  return token;
} catch (error) {
  console.log(`Token is not generated ${error}`)
}
}