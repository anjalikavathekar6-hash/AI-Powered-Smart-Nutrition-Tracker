import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import api from './routes/api.js';
import { errors, notFound } from './middleware/errors.js';
import { env } from './config/env.js';
const app=express();
app.disable('x-powered-by');app.use(helmet());
function isAllowedOrigin(origin){if(!origin||origin===env.CLIENT_ORIGIN||origin==='https://localhost'||origin==='capacitor://localhost')return true;if(env.NODE_ENV!=='development')return false;try{const url=new URL(origin);const localHost=['localhost','127.0.0.1','[::1]'].includes(url.hostname);const port=Number(url.port);return url.protocol==='http:'&&localHost&&port>=5173&&port<=5199}catch{return false}}
app.use(cors({origin:(origin,callback)=>callback(null,isAllowedOrigin(origin)),credentials:true}));
app.use(express.json({limit:'1mb'}));app.use(cookieParser());app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false}));app.use('/api/meals/analyze',rateLimit({windowMs:60*1000,limit:10,standardHeaders:true,legacyHeaders:false}));app.use('/api',api);app.use(notFound);app.use(errors);export default app;
