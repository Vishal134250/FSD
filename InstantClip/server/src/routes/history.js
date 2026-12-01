import {Router} from 'express'; import {requireAuth} from '../middleware/auth.js'; import History from '../models/History.js';
const r=Router();r.get('/',requireAuth,async(req,res,next)=>{try{const history=await History.find({userId:req.user._id}).sort({createdAt:-1}).limit(100).populate('shareId','status expiresAt retrievalCount');res.json({history});}catch(e){next(e);}});export default r;
