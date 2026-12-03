import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,default:'Home'},blocks:[{id:String,type:String,text:String,url:String}],updatedAt:{type:Date,default:Date.now}});
export default mongoose.model('Page',schema);
