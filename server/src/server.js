import express from 'express'; import mongoose from 'mongoose'; import cors from 'cors'; import dotenv from 'dotenv';
import posts from './routes/posts.js'; import pages from './routes/pages.js';
dotenv.config(); const app=express();
app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'})); app.use(express.json({limit:'2mb'}));
app.get('/api/health',(_,res)=>res.json({status:'ok'})); app.use('/api/posts',posts); app.use('/api/pages',pages);
app.use((err,req,res,next)=>res.status(500).json({message:err.message||'Server error'}));
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/blogcraft')
.then(()=>app.listen(process.env.PORT||5000,()=>console.log('API running on port '+(process.env.PORT||5000))))
.catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1);});
