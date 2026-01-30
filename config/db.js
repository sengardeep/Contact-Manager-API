const mongoose = require('mongoose');
require('dotenv').config();
const MONGO_URI = process.env.MONGO_URI;

const connectDb = async () => {
    try{
       const connect = await mongoose.connect(MONGO_URI);
       console.log("MongoDB connected successfully");
    }catch(e){
        console.log(e);
        process.exit(1);
    }
};

module.exports = connectDb;