import mongoose from 'mongoose';
const schema=new mongoose.Schema({
 ownerId:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},
 codeHash:{type:String,required:true,unique:true,select:false},codeHint:{type:String,index:true},
 contentType:{type:String,enum:['text','image','audio','mixed'],required:true},
 textContent:{type:String,maxlength:100000},attachments:[{originalName:String,filename:String,mimetype:String,size:Number,url:String}],
 expiresAt:{type:Date,required:true,index:{expires:0}},retrievalCount:{type:Number,default:0},
 status:{type:String,enum:['active','revoked'],default:'active'},guest:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model('Share',schema);
