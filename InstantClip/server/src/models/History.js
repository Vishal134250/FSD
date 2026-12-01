import mongoose from 'mongoose';
const schema=new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},shareId:{type:mongoose.Schema.Types.ObjectId,ref:'Share'},action:String,contentType:String,codeHint:String},{timestamps:true});
export default mongoose.model('History',schema);
