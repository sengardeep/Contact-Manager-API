const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');

const auth = asyncHandler(async (req,res,next)=>{
    const token = req.headers.authorization;
    if(!token){
        return res.status(404).json({
            message : "User not found"
        })
    }
    jwt.verify(token,process.env.JWT_SECRET, (err,decoded)=>{
        if(err){
            res.status(401);
            throw new Error("User is not authorized");
        }
        req.user=decoded.user;
        next();
    })
});

module.exports=auth;