import mongoose from 'mongoose';
const schema=new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},effectiveDate:{type:Date,default:Date.now},goal:String,targetCalories:Number,proteinGrams:Number,carbohydrateGrams:Number,fatGrams:Number,calculationMethod:String,profileSnapshot:mongoose.Schema.Types.Mixed},{timestamps:true});schema.index({userId:1,effectiveDate:-1});
export default mongoose.model('NutritionTarget',schema);
