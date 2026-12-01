import mongoose from 'mongoose';
const schema=new mongoose.Schema({
 name:{type:String,required:true,trim:true},username:{type:String,required:true,unique:true,lowercase:true},
 email:{type:String,required:true,unique:true,lowercase:true},passwordHash:{type:String,required:true,select:false},
 role:{type:String,enum:['client','admin'],default:'client'},status:{type:String,enum:['active','suspended'],default:'active'}
},{timestamps:true});
export default mongoose.model('User',schema);
