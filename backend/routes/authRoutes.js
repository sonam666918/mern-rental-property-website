const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "mysecretkey";

router.post("/register", async(req,res)=>{

const hash = await bcrypt.hash(req.body.password,10);

const user = new User({
name:req.body.name,
email:req.body.email,
password:hash
});

await user.save();

res.json({message:"User registered"});
});

router.post("/login", async(req,res)=>{

const user = await User.findOne({email:req.body.email});

if(!user) return res.json({message:"User not found"});

const match = await bcrypt.compare(req.body.password,user.password);

if(!match) return res.json({message:"Wrong password"});

const token = jwt.sign({id:user._id},SECRET);

res.json({token});
});

module.exports = router;