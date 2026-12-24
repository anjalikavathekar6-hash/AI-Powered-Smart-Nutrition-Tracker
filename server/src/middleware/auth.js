import { jwtVerify, SignJWT } from 'jose';
import { env } from '../config/env.js';
const key=new TextEncoder().encode(env.SESSION_SECRET);
export async function signSession(id){return new SignJWT({sub:String(id)}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(key)}
export async function auth(req,res,next){try{const token=req.cookies?.session;if(!token)throw new Error('missing');const {payload}=await jwtVerify(token,key);req.userId=payload.sub;next()}catch{res.status(401).json({success:false,error:{code:'UNAUTHENTICATED',message:'Please sign in to continue.'}})}}
