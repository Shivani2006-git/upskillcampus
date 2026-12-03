import {Router} from 'express'; import Post from '../models/Post.js'; const r=Router();
const slug=s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')||'post';
r.get('/',async(req,res,next)=>{try{res.json(await Post.find(req.query.status==='published'?{status:'published'}:{}).sort({updatedAt:-1}));}catch(e){next(e)}});
r.post('/',async(req,res,next)=>{try{if(!req.body.title?.trim())return res.status(400).json({message:'Title is required'});let base=slug(req.body.title),s=base,n=1;while(await Post.exists({slug:s}))s=`${base}-${++n}`;res.status(201).json(await Post.create({...req.body,slug:s}));}catch(e){next(e)}});
r.put('/:id',async(req,res,next)=>{try{const p=await Post.findByIdAndUpdate(req.params.id,{...req.body,updatedAt:new Date()},{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Post not found'});res.json(p);}catch(e){next(e)}});
r.delete('/:id',async(req,res,next)=>{try{const p=await Post.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:'Post not found'});res.json({message:'Deleted'});}catch(e){next(e)}});
export default r;
