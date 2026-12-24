import mongoose from 'mongoose';
import { setTimeout as wait } from 'node:timers/promises';
import app from './app.js';
import { env } from './config/env.js';

mongoose.connection.on('connected',()=>console.log('MongoDB connected.'));
mongoose.connection.on('reconnected',()=>console.log('MongoDB connection restored.'));
mongoose.connection.on('disconnected',()=>console.warn('MongoDB disconnected. Waiting for the driver to reconnect.'));
mongoose.connection.on('error',error=>console.error('MongoDB connection error:',error.message));

async function connectWithRetry(){
  let attempt=0;
  while(mongoose.connection.readyState!==1){
    try{
      await mongoose.connect(env.MONGODB_URI,{serverSelectionTimeoutMS:10000});
      return;
    }catch(error){
      attempt+=1;
      const delayMs=Math.min(1000*2**Math.min(attempt-1,5),30000);
      console.error(`MongoDB is unavailable. Retrying in ${Math.round(delayMs/1000)} seconds:`,error.message);
      await wait(delayMs);
    }
  }
}

async function startServer(){
  await connectWithRetry();
  const server=app.listen(env.PORT,()=>console.log(`Nutrition API listening on port ${env.PORT}`));
  server.on('error',error=>{
    console.error('Could not start the nutrition API:',error.message);
    process.exitCode=1;
    void mongoose.disconnect();
  });
}

void startServer();
