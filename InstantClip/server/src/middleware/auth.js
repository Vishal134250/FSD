import jwt from 'jsonwebtoken'; import User from '../models/User.js';
export async function optionalAuth(req,_res,next){try{const token=req.cookies.token||req.headers.authorization?.replace('Bearer ','');if(token){const p=jwt.verify(token,process.env.JWT_SECRET);req.user=await User.findById(p.id);}}catch{} next();}
export async function requireAuth(req,res,next){await optionalAuth(req,res,()=>{});if(!req.user||req.user.status!=='active')return res.status(401).json({message:'Please log in.'});next();}
export function requireAdmin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({message:'Admin access required.'});next();}
