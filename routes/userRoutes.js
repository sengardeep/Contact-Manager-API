const express = require('express');
const { registerUser, loginUser, currentUser } = require('../controllers/userController.js');
const auth = require('../middleware/auth.js');
const userRouter=express.Router();

userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/current",auth,currentUser);

module.exports=userRouter;