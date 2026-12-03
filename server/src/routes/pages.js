import {Router} from 'express'; import Page from '../models/Page.js'; const r=Router();
r.get('/home',async(req,res,next)=>{try{let p=await Page.findOne({name:'Home'});if(!p)p=await Page.create({name:'Home',blocks:[]});res.json(p);}catch(e){next(e)}});
r.put('/home',async(req,res,next)=>{try{res.json(await Page.findOneAndUpdate({name:'Home'},{blocks:req.body.blocks||[],updatedAt:new Date()},{new:true,upsert:true}));}catch(e){next(e)}});
export default r;
