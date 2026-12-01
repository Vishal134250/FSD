import {Router} from 'express'; import {requireAuth,requireAdmin} from '../middleware/auth.js'; import User from '../models/User.js'; import Share from '../models/Share.js';
const r=Router();r.use(requireAuth,requireAdmin);
r.get('/dashboard',async(_q,res,next)=>{try{const[users,shares,activeShares]=await Promise.all([User.countDocuments(),Share.countDocuments(),Share.countDocuments({status:'active',expiresAt:{$gt:new Date()}})]);res.json({users,shares,activeShares});}catch(e){next(e);}});
r.get('/users',async(_q,res,next)=>{try{res.json({users:await User.find().select('-passwordHash').limit(200)});}catch(e){next(e);}});
r.get('/shares',async(_q,res,next)=>{try{res.json({shares:await Share.find().select('-codeHash').limit(200)});}catch(e){next(e);}});
export default r;
