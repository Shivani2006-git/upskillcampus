import mongoose from 'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},slug:{type:String,unique:true},excerpt:String,content:String,coverImage:String,status:{type:String,enum:['draft','published'],default:'draft'},createdAt:{type:Date,default:Date.now},updatedAt:{type:Date,default:Date.now}});
export default mongoose.model('Post',schema);
