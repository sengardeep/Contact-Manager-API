const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const bcrypt = require('bcrypt')
const jwt=require('jsonwebtoken')

const registerUser=asyncHandler(async(req,res)=>{
    const {username, email, password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({
            message : "All fields are medatory"
        })
    }
    const existingUser = await User.findOne({email});
    if(existingUser){
        return res.status(400).json({
            message : "User already exist"
        })
    }

    const hash = await bcrypt.hash(password,10);
    const user = await User.create({
        username : username,
        email : email,
        password : hash
    });
    res.status(201).json({
        _id: user._id,
        email: user.email
    })
});

const loginUser=asyncHandler(async(req,res)=>{
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(400).json({
            message : "All feilds are required"
        })
    }
    const user= await User.findOne({email});
    if(user && (await bcrypt.compare(password,user.password))){
        const token = jwt.sign({
            user :{
                username : user.username,
                email : user.email,
                id : user.id
            },

        }, process.env.JWT_SECRET,{expiresIn : "1d"});
        res.status(200).json({
            message : "Login Successfully",
            token : token
        });
    }else{
        res.status(401);
        throw new Error("email or password is not valid");
    }
});

const currentUser=asyncHandler(async(req,res)=>{
     
});

module.exports={registerUser, loginUser, currentUser};