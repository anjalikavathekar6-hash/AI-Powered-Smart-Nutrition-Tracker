import { env } from '../config/env.js';

export function notFound(req,res){res.status(404).json({success:false,error:{code:'NOT_FOUND',message:'That resource was not found.'}})}
export function errors(err,req,res,next){
 if(err?.code===11000)return res.status(409).json({success:false,error:{code:'CONFLICT',message:'An account with that email already exists. Try signing in instead.'}});
 if(err?.name==='ValidationError'||err?.name==='ZodError')return res.status(400).json({success:false,error:{code:'INVALID_INPUT',message:err.message}});
 if(err?.name==='MulterError')return res.status(err.code==='LIMIT_FILE_SIZE'?413:400).json({success:false,error:{code:err.code==='LIMIT_FILE_SIZE'?'FILE_TOO_LARGE':'INVALID_INPUT',message:'The uploaded image is invalid or too large.'}});
 const databaseDown=['MongoNetworkError','MongooseServerSelectionError','MongoServerSelectionError'].includes(err?.name)||(err?.name==='MongooseError'&&/buffering timed out/i.test(err?.message||''));
 const status=err.status||(databaseDown?503:500);
 const code=err.codeName||(databaseDown?'DATABASE_UNAVAILABLE':'INTERNAL_ERROR');
 const publicMessage=err.status?err.message:databaseDown?'The database connection was lost. Check that MongoDB is running and MONGODB_URI is correct.':'Something went wrong. Please try again.';
 console.error('Request failed:',{name:err?.name,code:err?.code,message:err?.message});
 res.status(status).json({success:false,error:{code,message:env.NODE_ENV==='development'&&!err.status&&!databaseDown?err.message:publicMessage}});
}
