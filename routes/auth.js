
const r=require('express').Router();const U=require('../models/User');const b=require('bcryptjs');const j=require('jsonwebtoken');
r.post('/register',async(req,res)=>{const h=await b.hash(req.body.password,10);res.json(await U.create({...req.body,password:h}))});
r.post('/login',async(req,res)=>{const u=await U.findOne({email:req.body.email});if(!u)return res.status(404).json({msg:'no user'});const ok=await b.compare(req.body.password,u.password);if(!ok)return res.status(400).json({msg:'wrong'});res.json({token:j.sign({id:u._id,role:u.role},process.env.JWT_SECRET)})});
module.exports=r;
