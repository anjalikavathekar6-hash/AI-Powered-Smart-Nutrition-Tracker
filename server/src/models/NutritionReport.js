import mongoose from 'mongoose';
const schema=new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},periodType:{type:String,enum:['daily','weekly'],required:true},periodStart:Date,periodEnd:Date,computedTotals:mongoose.Schema.Types.Mixed,summaryText:String,recommendations:[mongoose.Schema.Types.Mixed]},{timestamps:true});schema.index({userId:1,periodType:1,periodStart:-1});
export default mongoose.model('NutritionReport',schema);
